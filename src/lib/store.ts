import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  deleteDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { db, storage, handleFirestoreError, OperationType } from './firebase.ts';
import {
  ORIGINAL_STORE_PHOTOS,
  type BookingStatus,
  type EventType,
  type GalleryPhoto,
  type OutfitCategory,
  type TimeSlot,
} from './constants.ts';
import { buildSlotKey, generateBookingId, isSafeImageUrl } from './validation.ts';

export interface AppointmentRecord {
  id: string;
  booking_id: string;
  customer_name: string;
  phone_number: string;
  appointment_date: string;
  time_slot: TimeSlot;
  event_type: EventType;
  outfit_category: OutfitCategory;
  additional_notes: string;
  booking_status: BookingStatus;
  slot_key: string;
  created_at?: Timestamp | null;
  updated_at?: Timestamp | null;
}

export interface CreateAppointmentInput {
  customer_name: string;
  phone_number: string;
  appointment_date: string;
  time_slot: TimeSlot;
  event_type: EventType;
  outfit_category: OutfitCategory;
  additional_notes: string;
}

export interface GalleryFetchResult {
  photos: GalleryPhoto[];
  usingLocalDefaults: boolean;
  missingOriginals: GalleryPhoto[];
  syncedIds: string[];
}

export async function fetchGalleryPhotos(): Promise<GalleryFetchResult> {
  try {
    const q = query(
      collection(db, 'gallery'),
      orderBy('sort_order', 'asc'),
      limit(120)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return {
        photos: ORIGINAL_STORE_PHOTOS,
        usingLocalDefaults: true,
        missingOriginals: ORIGINAL_STORE_PHOTOS,
        syncedIds: [],
      };
    }
    const items: GalleryPhoto[] = snap.docs.map((d) => {
      const data = d.data() as Omit<GalleryPhoto, 'id'>;
      return {
        id: d.id,
        image_url: data.image_url,
        storage_path: data.storage_path || '',
        category: data.category,
        image_title: data.image_title,
        description: data.description || '',
        is_featured: Boolean(data.is_featured),
        sort_order: typeof data.sort_order === 'number' ? data.sort_order : 99,
        is_original_upload: Boolean(data.is_original_upload),
        created_at: data.created_at,
        updated_at: data.updated_at,
      };
    });

    const syncedIdSet = new Set(items.map((p) => p.id));
    const syncedUrlSet = new Set(items.map((p) => p.image_url));
    const missingOriginals = ORIGINAL_STORE_PHOTOS.filter(
      (orig) => !syncedIdSet.has(orig.id) && !syncedUrlSet.has(orig.image_url)
    );

    const merged = [...items, ...missingOriginals].sort(
      (a, b) => (a.sort_order ?? 99) - (b.sort_order ?? 99)
    );

    return {
      photos: merged,
      usingLocalDefaults: false,
      missingOriginals,
      syncedIds: items.map((p) => p.id),
    };
  } catch (error) {
    console.warn('Falling back to original local store photos:', error);
    return {
      photos: ORIGINAL_STORE_PHOTOS,
      usingLocalDefaults: true,
      missingOriginals: ORIGINAL_STORE_PHOTOS,
      syncedIds: [],
    };
  }
}

export async function fetchBookedSlotsForDate(
  dateStr: string
): Promise<TimeSlot[]> {
  try {
    const q = query(
      collection(db, 'booked_slots'),
      where('is_booked', '==', true),
      limit(200)
    );
    const snap = await getDocs(q);
    const taken: TimeSlot[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as {
        appointment_date?: string;
        time_slot?: TimeSlot;
      };
      if (data.appointment_date === dateStr && data.time_slot) {
        taken.push(data.time_slot);
      }
    });
    return taken;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'booked_slots');
  }
}

export async function createAppointmentBooking(
  input: CreateAppointmentInput
): Promise<{
  id: string;
  booking_id: string;
  appointment_date: string;
  time_slot: TimeSlot;
  event_type: EventType;
  outfit_category: OutfitCategory;
  customer_name: string;
  phone_number: string;
  additional_notes: string;
}> {
  const slotKey = buildSlotKey(input.appointment_date, input.time_slot);
  const bookingId = generateBookingId(input.appointment_date);
  const appointmentRef = doc(collection(db, 'appointments'));
  const slotRef = doc(db, 'booked_slots', slotKey);

  const notes = input.additional_notes.trim().slice(0, 600);
  const customerName = input.customer_name.trim().slice(0, 120);
  const phoneNumber = input.phone_number.trim().slice(0, 16);

  const batch = writeBatch(db);
  batch.set(appointmentRef, {
    booking_id: bookingId,
    customer_name: customerName,
    phone_number: phoneNumber,
    appointment_date: input.appointment_date,
    time_slot: input.time_slot,
    event_type: input.event_type,
    outfit_category: input.outfit_category,
    additional_notes: notes,
    booking_status: 'pending',
    slot_key: slotKey,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  });
  batch.set(slotRef, {
    appointment_date: input.appointment_date,
    time_slot: input.time_slot,
    is_booked: true,
    booking_ref: appointmentRef.id,
    created_at: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    if (msg.includes('permission') || msg.includes('already exists')) {
      throw new Error(
        'This time slot has just been reserved. Please choose another available time slot.'
      );
    }
    handleFirestoreError(error, OperationType.WRITE, 'appointments');
  }

  return {
    id: appointmentRef.id,
    booking_id: bookingId,
    customer_name: customerName,
    phone_number: phoneNumber,
    appointment_date: input.appointment_date,
    time_slot: input.time_slot,
    event_type: input.event_type,
    outfit_category: input.outfit_category,
    additional_notes: notes,
  };
}

export async function fetchAppointmentsAdmin(): Promise<AppointmentRecord[]> {
  try {
    const q = query(
      collection(db, 'appointments'),
      orderBy('created_at', 'desc'),
      limit(200)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Omit<AppointmentRecord, 'id'>;
      return {
        ...data,
        id: d.id,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'appointments');
  }
}

export async function updateAppointmentStatusAdmin(
  appointment: AppointmentRecord,
  nextStatus: BookingStatus,
  notes?: string
): Promise<void> {
  const appointmentRef = doc(db, 'appointments', appointment.id);
  const shouldReleaseSlot = nextStatus === 'rejected' || nextStatus === 'cancelled';

  const batch = writeBatch(db);
  const updates: Record<string, unknown> = {
    booking_status: nextStatus,
    updated_at: serverTimestamp(),
  };
  if (typeof notes === 'string') {
    updates.additional_notes = notes.trim().slice(0, 600);
  }
  batch.update(appointmentRef, updates);

  if (shouldReleaseSlot && appointment.slot_key) {
    const slotRef = doc(db, 'booked_slots', appointment.slot_key);
    batch.delete(slotRef);
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `appointments/${appointment.id}`);
  }
}

export async function deleteAppointmentAdmin(
  appointment: AppointmentRecord
): Promise<void> {
  const batch = writeBatch(db);
  batch.delete(doc(db, 'appointments', appointment.id));
  if (appointment.slot_key) {
    batch.delete(doc(db, 'booked_slots', appointment.slot_key));
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `appointments/${appointment.id}`);
  }
}

export async function uploadPhotoToStorage(
  file: File,
  category: OutfitCategory
): Promise<{ url: string; storagePath: string }> {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Please select a JPG, PNG, or WebP photograph.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Photograph size must be 10 MB or smaller.');
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 60);
  const storagePath = `gallery/${category.toLowerCase()}/${Date.now()}-${safeName}`;
  const storageRef = ref(storage, storagePath);
  const snapshot = await uploadBytes(storageRef, file, {
    contentType: file.type,
  });
  const url = await getDownloadURL(snapshot.ref);
  return { url, storagePath };
}

export interface UpsertGalleryInput {
  image_url: string;
  storage_path: string;
  category: OutfitCategory;
  image_title: string;
  description: string;
  is_featured: boolean;
  sort_order: number;
  is_original_upload: boolean;
}

export async function createGalleryPhotoAdmin(
  input: UpsertGalleryInput
): Promise<string> {
  if (!isSafeImageUrl(input.image_url)) {
    throw new Error('Please provide a valid HTTPS image URL or uploaded store photo.');
  }
  const refDoc = doc(collection(db, 'gallery'));
  try {
    await setDoc(refDoc, {
      image_url: input.image_url.trim(),
      storage_path: input.storage_path.trim().slice(0, 300),
      category: input.category,
      image_title: input.image_title.trim().slice(0, 120),
      description: input.description.trim().slice(0, 400),
      is_featured: Boolean(input.is_featured),
      sort_order: Math.max(0, Math.min(10000, Number(input.sort_order) || 10)),
      is_original_upload: Boolean(input.is_original_upload),
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    });
    return refDoc.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'gallery');
  }
}

export async function updateGalleryPhotoAdmin(
  id: string,
  input: UpsertGalleryInput,
  previousStoragePath?: string
): Promise<void> {
  if (!isSafeImageUrl(input.image_url)) {
    throw new Error('Please provide a valid HTTPS image URL or uploaded store photo.');
  }
  try {
    await updateDoc(doc(db, 'gallery', id), {
      image_url: input.image_url.trim(),
      storage_path: input.storage_path.trim().slice(0, 300),
      category: input.category,
      image_title: input.image_title.trim().slice(0, 120),
      description: input.description.trim().slice(0, 400),
      is_featured: Boolean(input.is_featured),
      sort_order: Math.max(0, Math.min(10000, Number(input.sort_order) || 10)),
      is_original_upload: Boolean(input.is_original_upload),
      updated_at: serverTimestamp(),
    });
    if (
      previousStoragePath &&
      previousStoragePath !== input.storage_path &&
      previousStoragePath.startsWith('gallery/')
    ) {
      deleteObject(ref(storage, previousStoragePath)).catch(() => {
        // Storage cleanup is best effort
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `gallery/${id}`);
  }
}

export async function deleteGalleryPhotoAdmin(photo: GalleryPhoto): Promise<void> {
  try {
    await deleteDoc(doc(db, 'gallery', photo.id));
    if (photo.storage_path && photo.storage_path.startsWith('gallery/')) {
      deleteObject(ref(storage, photo.storage_path)).catch(() => {
        // Best-effort storage cleanup
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `gallery/${photo.id}`);
  }
}

export async function importOriginalPhotosAdmin(
  targets: GalleryPhoto[] = ORIGINAL_STORE_PHOTOS
): Promise<void> {
  if (targets.length === 0) return;
  const batch = writeBatch(db);
  for (const photo of targets) {
    const docRef = doc(db, 'gallery', photo.id);
    batch.set(docRef, {
      image_url: photo.image_url,
      storage_path: '',
      category: photo.category,
      image_title: photo.image_title,
      description: photo.description,
      is_featured: photo.is_featured,
      sort_order: photo.sort_order,
      is_original_upload: true,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    });
  }
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'gallery');
  }
}

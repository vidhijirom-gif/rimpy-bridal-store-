import { useState, useEffect, useCallback, type FormEvent } from 'react';
import {
  Search,
  LogOut,
  Phone,
  MessageCircle,
  Upload,
  Trash2,
  Edit3,
  Check,
  X,
  Plus,
  Loader2,
  Lock,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { useGallery } from '../context/GalleryContext.tsx';
import {
  ORIGINAL_STORE_PHOTOS,
  OUTFIT_CATEGORIES,
  type BookingStatus,
  type GalleryPhoto,
  type OutfitCategory,
} from '../lib/constants.ts';
import {
  createGalleryPhotoAdmin,
  deleteAppointmentAdmin,
  deleteGalleryPhotoAdmin,
  fetchAppointmentsAdmin,
  importOriginalPhotosAdmin,
  updateAppointmentStatusAdmin,
  updateGalleryPhotoAdmin,
  uploadPhotoToStorage,
  type AppointmentRecord,
} from '../lib/store.ts';
import { formatReadableDate, isSafeImageUrl } from '../lib/validation.ts';
import { extractErrorMessage } from '../lib/firebase.ts';

type AdminTab = 'appointments' | 'gallery';

const STATUS_STYLES: Record<BookingStatus, { label: string; className: string }> = {
  pending: {
    label: 'Pending',
    className: 'text-[#F0CA7F]',
  },
  accepted: {
    label: 'Accepted',
    className: 'text-[#8FD1A6]',
  },
  completed: {
    label: 'Completed',
    className: 'text-[#FAF4E8]',
  },
  rejected: {
    label: 'Rejected',
    className: 'text-[#F29B96]',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'text-[#BFA98E]',
  },
};

export function AdminDashboardPage() {
  const {
    user,
    authReady,
    isAdmin,
    checkingRole,
    signInAdmin,
    signOutAdmin,
    authError,
  } = useAuth();
  const {
    photos,
    usingLocalDefaults,
    missingOriginals,
    syncedIds,
    refreshGallery,
  } = useGallery();

  const [tab, setTab] = useState<AdminTab>('appointments');

  // Appointments state
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [loadingAppts, setLoadingAppts] = useState(false);
  const [apptError, setApptError] = useState<string | null>(null);
  const [apptSuccess, setApptSuccess] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteApptId, setConfirmDeleteApptId] = useState<string | null>(null);

  // Gallery state
  const [galleryFilter, setGalleryFilter] = useState<'All' | OutfitCategory>('All');
  const [galleryMessage, setGalleryMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [importingOriginals, setImportingOriginals] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhoto | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Editor fields
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCategory, setPhotoCategory] = useState<OutfitCategory>('Lehenga');
  const [photoDescription, setPhotoDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoStoragePath, setPhotoStoragePath] = useState('');
  const [photoFeatured, setPhotoFeatured] = useState(false);
  const [photoSortOrder, setPhotoSortOrder] = useState(10);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [savingPhoto, setSavingPhoto] = useState(false);
  const [editorError, setEditorError] = useState<string | null>(null);

  const loadAppointments = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingAppts(true);
    setApptError(null);
    try {
      const list = await fetchAppointmentsAdmin();
      setAppointments(list);
    } catch (err) {
      setApptError(
        extractErrorMessage(err, 'Unable to load appointments right now.')
      );
    } finally {
      setLoadingAppts(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAppointments();
    }
  }, [authReady, isAdmin, loadAppointments]);

  const handleStatusChange = async (
    appt: AppointmentRecord,
    nextStatus: BookingStatus
  ) => {
    setUpdatingId(appt.id);
    setApptError(null);
    setApptSuccess(null);
    try {
      await updateAppointmentStatusAdmin(appt, nextStatus);
      setAppointments((prev) =>
        prev.map((row) =>
          row.id === appt.id ? { ...row, booking_status: nextStatus } : row
        )
      );
    } catch (err) {
      setApptError(
        extractErrorMessage(err, 'Could not update booking status.')
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteAppointment = async (appt: AppointmentRecord) => {
    setUpdatingId(appt.id);
    setApptError(null);
    setApptSuccess(null);
    try {
      await deleteAppointmentAdmin(appt);
      setAppointments((prev) => prev.filter((row) => row.id !== appt.id));
      setConfirmDeleteApptId(null);
      setApptSuccess(
        `Permanently deleted booking ${appt.booking_id} (${appt.customer_name}).`
      );
    } catch (err) {
      setApptError(
        extractErrorMessage(err, 'Could not delete this booking.')
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const openNewPhotoModal = () => {
    setEditingPhoto(null);
    setPhotoTitle('');
    setPhotoCategory('Lehenga');
    setPhotoDescription('');
    setPhotoUrl('');
    setPhotoStoragePath('');
    setPhotoFeatured(false);
    setPhotoSortOrder(photos.length + 1);
    setSelectedFile(null);
    setEditorError(null);
    setEditorOpen(true);
  };

  const openEditPhotoModal = (photo: GalleryPhoto) => {
    setEditingPhoto(photo);
    setPhotoTitle(photo.image_title);
    setPhotoCategory(photo.category);
    setPhotoDescription(photo.description);
    setPhotoUrl(photo.image_url);
    setPhotoStoragePath(photo.storage_path || '');
    setPhotoFeatured(photo.is_featured);
    setPhotoSortOrder(photo.sort_order);
    setSelectedFile(null);
    setEditorError(null);
    setEditorOpen(true);
  };

  const handleImportOriginals = async () => {
    setImportingOriginals(true);
    setGalleryMessage(null);
    try {
      const toSync = usingLocalDefaults
        ? ORIGINAL_STORE_PHOTOS
        : missingOriginals;
      await importOriginalPhotosAdmin(toSync);
      await refreshGallery();
      setGalleryMessage({
        type: 'success',
        text: usingLocalDefaults
          ? `All ${ORIGINAL_STORE_PHOTOS.length} original store photographs have been synced to the live gallery database. You can now edit, reorder, replace, or delete any item.`
          : `Synced ${toSync.length} new store ${
              toSync.length === 1 ? 'photograph' : 'photographs'
            } to the live gallery database.`,
      });
    } catch (err) {
      setGalleryMessage({
        type: 'error',
        text: extractErrorMessage(err, 'Could not import original photos.'),
      });
    } finally {
      setImportingOriginals(false);
    }
  };

  const handleSavePhoto = async (e: FormEvent) => {
    e.preventDefault();
    setEditorError(null);

    if (photoTitle.trim().length < 2) {
      setEditorError('Please enter a photograph title.');
      return;
    }

    setSavingPhoto(true);
    try {
      let finalUrl = photoUrl.trim();
      let finalStoragePath = photoStoragePath;
      let isOriginalUpload = editingPhoto ? editingPhoto.is_original_upload : true;

      if (selectedFile) {
        try {
          const uploaded = await uploadPhotoToStorage(
            selectedFile,
            photoCategory
          );
          finalUrl = uploaded.url;
          finalStoragePath = uploaded.storagePath;
          isOriginalUpload = true;
        } catch (storageErr) {
          const msg =
            storageErr instanceof Error
              ? storageErr.message
              : 'File upload failed.';
          setEditorError(
            `${msg} If cloud file storage is not enabled in your Firebase project yet, you can paste a direct HTTPS photo URL below instead.`
          );
          setSavingPhoto(false);
          return;
        }
      }

      if (!isSafeImageUrl(finalUrl)) {
        setEditorError(
          'Please upload a photograph or enter a valid HTTPS image URL.'
        );
        setSavingPhoto(false);
        return;
      }

      if (editingPhoto) {
        await updateGalleryPhotoAdmin(
          editingPhoto.id,
          {
            image_url: finalUrl,
            storage_path: finalStoragePath,
            category: photoCategory,
            image_title: photoTitle,
            description: photoDescription,
            is_featured: photoFeatured,
            sort_order: photoSortOrder,
            is_original_upload: isOriginalUpload,
          },
          editingPhoto.storage_path
        );
        setGalleryMessage({
          type: 'success',
          text: `Updated "${photoTitle.trim()}" successfully.`,
        });
      } else {
        await createGalleryPhotoAdmin({
          image_url: finalUrl,
          storage_path: finalStoragePath,
          category: photoCategory,
          image_title: photoTitle,
          description: photoDescription,
          is_featured: photoFeatured,
          sort_order: photoSortOrder,
          is_original_upload: isOriginalUpload,
        });
        setGalleryMessage({
          type: 'success',
          text: `Added "${photoTitle.trim()}" to the ${photoCategory} gallery.`,
        });
      }

      await refreshGallery();
      setEditorOpen(false);
    } catch (err) {
      setEditorError(
        extractErrorMessage(err, 'Could not save this photograph.')
      );
    } finally {
      setSavingPhoto(false);
    }
  };

  const handleDeletePhoto = async (photo: GalleryPhoto) => {
    setGalleryMessage(null);
    try {
      await deleteGalleryPhotoAdmin(photo);
      await refreshGallery();
      setConfirmDeleteId(null);
      setGalleryMessage({
        type: 'success',
        text: `Removed "${photo.image_title}" from the gallery.`,
      });
    } catch (err) {
      setGalleryMessage({
        type: 'error',
        text: extractErrorMessage(err, 'Could not delete photograph.'),
      });
    }
  };

  // Loading auth gate
  if (!authReady || checkingRole) {
    return (
      <div className="min-h-[60vh] bg-[#26070D] flex items-center justify-center px-6">
        <div className="flex items-center gap-3 text-sm text-[#DFD0B8]">
          <Loader2 className="w-4 h-4 animate-spin text-[#DFBC7E]" />
          <span>Verifying owner access...</span>
        </div>
      </div>
    );
  }

  // Signed-out gate
  if (!user) {
    return (
      <div className="min-h-[70vh] bg-[#26070D] royal-jaali-bg flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-md bg-[#360B14] border border-[#DFBC7E]/40 p-8 sm:p-10 text-center space-y-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1F050A] border border-[#DFBC7E]/70 text-[#DFBC7E]">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <p className="text-xs tracking-[0.16em] uppercase text-[#DFBC7E]">
              Owner Portal
            </p>
            <h1 className="font-serif text-3xl font-medium text-[#FAF4E8]">
              Rimpy Bridal Store Admin
            </h1>
            <p className="text-sm text-[#DFD0B8] leading-relaxed">
              Sign in with the authorized store owner Google account to manage
              customer appointments and gallery photographs.
            </p>
          </div>

          {authError && (
            <div className="p-3 bg-[#1F050A] border border-[#F29B96]/70 text-xs text-[#F8C4C0]">
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={() => void signInAdmin()}
            className="w-full py-3.5 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
          >
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  // Signed in but unauthorized account
  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] bg-[#26070D] royal-jaali-bg flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-md bg-[#360B14] border border-[#DFBC7E]/40 p-8 sm:p-10 text-center space-y-5">
          <AlertCircle className="w-8 h-8 text-[#F29B96] mx-auto" />
          <h1 className="font-serif text-3xl font-medium text-[#FAF4E8]">
            Access Restricted
          </h1>
          <p className="text-sm text-[#DFD0B8] leading-relaxed">
            The account <span className="font-medium text-[#FAF4E8]">{user.email}</span>{' '}
            does not have owner permissions for Rimpy Bridal Store. Please sign
            in with the store owner email address.
          </p>
          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="w-full py-3 text-sm font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer"
          >
            Sign Out & Switch Account
          </button>
        </div>
      </div>
    );
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredAppointments = appointments.filter((a) => {
    const matchesStatus =
      statusFilter === 'all' || a.booking_status === statusFilter;
    const matchesQuery =
      !normalizedQuery ||
      a.customer_name.toLowerCase().includes(normalizedQuery) ||
      a.phone_number.toLowerCase().includes(normalizedQuery) ||
      a.booking_id.toLowerCase().includes(normalizedQuery);
    return matchesStatus && matchesQuery;
  });

  const filteredPhotos =
    galleryFilter === 'All'
      ? photos
      : photos.filter((p) => p.category === galleryFilter);

  const counts = {
    total: appointments.length,
    pending: appointments.filter((a) => a.booking_status === 'pending').length,
    accepted: appointments.filter((a) => a.booking_status === 'accepted').length,
    completed: appointments.filter((a) => a.booking_status === 'completed').length,
  };

  return (
    <div className="bg-[#26070D] text-[#FAF4E8] royal-jaali-bg min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 lg:py-14 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DFBC7E]/25">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.16em] uppercase text-[#DFBC7E]">
              Store Owner Dashboard · {user.email}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#FAF4E8]">
              Rimpy Bridal Management
            </h1>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#360B14] border border-[#DFBC7E]/35 text-[#FAF4E8] hover:border-[#DFBC7E] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-[#DFBC7E]" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {[
            { label: 'Total Bookings', value: counts.total },
            { label: 'Pending Review', value: counts.pending },
            { label: 'Accepted', value: counts.accepted },
            { label: 'Completed', value: counts.completed },
            { label: 'Gallery Photos', value: photos.length },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-[#360B14]/90 border border-[#DFBC7E]/25 p-5"
            >
              <p className="text-xs text-[#DFD0B8]">{item.label}</p>
              <p className="mt-1.5 font-serif text-3xl text-[#DFBC7E] tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Primary Tabs */}
        <div className="flex items-center gap-1 border-b border-[#DFBC7E]/25">
          <button
            type="button"
            onClick={() => setTab('appointments')}
            className={`px-6 py-3.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
              tab === 'appointments'
                ? 'border-[#DFBC7E] text-[#DFBC7E]'
                : 'border-transparent text-[#BFA98E] hover:text-[#FAF4E8]'
            }`}
          >
            Appointments ({appointments.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('gallery')}
            className={`px-6 py-3.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
              tab === 'gallery'
                ? 'border-[#DFBC7E] text-[#DFBC7E]'
                : 'border-transparent text-[#BFA98E] hover:text-[#FAF4E8]'
            }`}
          >
            Gallery & Photos ({photos.length})
          </button>
        </div>

        {/* Appointments Tab */}
        {tab === 'appointments' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative w-full md:max-w-sm">
                <Search className="w-4 h-4 text-[#DFBC7E]/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, phone, or booking ID"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] placeholder:text-[#9D856C] focus:border-[#DFBC7E] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {(
                  [
                    'all',
                    'pending',
                    'accepted',
                    'completed',
                    'rejected',
                    'cancelled',
                  ] as const
                ).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-2 text-xs font-medium capitalize whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      statusFilter === st
                        ? 'bg-[#C9A25B] text-[#1A0408] font-semibold'
                        : 'bg-[#360B14] text-[#DFD0B8] border border-[#DFBC7E]/25 hover:border-[#DFBC7E] hover:text-[#FAF4E8]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => void loadAppointments()}
                  aria-label="Refresh appointments"
                  className="p-2 bg-[#360B14] border border-[#DFBC7E]/30 text-[#DFBC7E] hover:border-[#DFBC7E] cursor-pointer shrink-0"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {apptError && (
              <div className="p-4 bg-[#1F050A] border border-[#F29B96]/70 text-sm text-[#F8C4C0] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{apptError}</span>
              </div>
            )}

            {apptSuccess && (
              <div className="p-4 bg-[#360B14] border border-[#DFBC7E]/60 text-sm text-[#FAF4E8] flex items-center justify-between gap-3">
                <span>{apptSuccess}</span>
                <button
                  type="button"
                  onClick={() => setApptSuccess(null)}
                  aria-label="Dismiss message"
                  className="text-[#DFBC7E] hover:text-[#FAF4E8] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {loadingAppts ? (
              <div className="py-16 flex items-center justify-center gap-2 text-sm text-[#DFD0B8]">
                <Loader2 className="w-4 h-4 animate-spin text-[#DFBC7E]" />
                <span>Loading appointments...</span>
              </div>
            ) : filteredAppointments.length === 0 ? (
              <div className="bg-[#360B14]/85 border border-[#DFBC7E]/25 p-12 text-center space-y-2">
                <h2 className="font-serif text-2xl text-[#FAF4E8]">
                  No appointments found
                </h2>
                <p className="text-sm text-[#DFD0B8]">
                  {appointments.length === 0
                    ? 'Customer appointment requests will appear here automatically.'
                    : 'Try clearing your search or selecting another status filter.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAppointments.map((appt) => {
                  const statusMeta =
                    STATUS_STYLES[appt.booking_status] || STATUS_STYLES.pending;
                  const isBusy = updatingId === appt.id;
                  const cleanDigits = appt.phone_number.replace(/\D/g, '');
                  const waHref = `https://wa.me/${
                    cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits
                  }?text=${encodeURIComponent(
                    `Namaste ${appt.customer_name}! Regarding your Rimpy Bridal Store appointment (${appt.booking_id}) on ${formatReadableDate(
                      appt.appointment_date
                    )} at ${appt.time_slot}.`
                  )}`;

                  return (
                    <div
                      key={appt.id}
                      className="bg-[#360B14]/90 border border-[#DFBC7E]/28 p-6 space-y-4"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#BFA98E] tabular-nums">
                            <span className="font-medium text-[#DFBC7E]">
                              {appt.booking_id}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className={`font-medium ${statusMeta.className}`}>
                              {statusMeta.label}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{appt.event_type}</span>
                            <span aria-hidden="true">·</span>
                            <span>{appt.outfit_category}</span>
                          </div>
                          <h3 className="font-serif text-2xl font-medium text-[#FAF4E8]">
                            {appt.customer_name}
                          </h3>
                          <p className="text-sm text-[#DFD0B8] tabular-nums">
                            {formatReadableDate(appt.appointment_date)} at{' '}
                            <span className="font-medium text-[#FAF4E8]">
                              {appt.time_slot}
                            </span>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={`tel:${appt.phone_number}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] hover:border-[#DFBC7E] tabular-nums"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#DFBC7E]" />
                            <span>{appt.phone_number}</span>
                          </a>
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] hover:border-[#DFBC7E]"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-[#DFBC7E]" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>

                      {appt.additional_notes && (
                        <p className="text-sm text-[#DFD0B8] bg-[#1F050A]/75 px-4 py-3 border border-[#DFBC7E]/15">
                          {appt.additional_notes}
                        </p>
                      )}

                      <div className="pt-3 border-t border-[#DFBC7E]/15 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          {appt.booking_status !== 'accepted' &&
                            appt.booking_status !== 'completed' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleStatusChange(appt, 'accepted')}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#2E6B47] text-[#FAF4E8] hover:bg-[#387F55] disabled:opacity-60 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Accept</span>
                              </button>
                            )}
                          {appt.booking_status !== 'completed' &&
                            appt.booking_status !== 'rejected' &&
                            appt.booking_status !== 'cancelled' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  void handleStatusChange(appt, 'completed')
                                }
                                className="px-3.5 py-2 text-xs font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] disabled:opacity-60 cursor-pointer"
                              >
                                Mark Completed
                              </button>
                            )}
                          {appt.booking_status === 'pending' && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleStatusChange(appt, 'rejected')}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1F050A] border border-[#F29B96]/60 text-[#F29B96] hover:bg-[#4B0F1B] disabled:opacity-60 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Reject & Free Slot</span>
                            </button>
                          )}
                          {appt.booking_status !== 'cancelled' &&
                            appt.booking_status !== 'rejected' &&
                            appt.booking_status !== 'completed' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  void handleStatusChange(appt, 'cancelled')
                                }
                                className="px-3.5 py-2 text-xs font-medium bg-[#1F050A] border border-[#DFBC7E]/25 text-[#DFD0B8] hover:border-[#DFBC7E] hover:text-[#FAF4E8] disabled:opacity-60 cursor-pointer"
                              >
                                Cancel Booking
                              </button>
                            )}
                        </div>

                        {/* Separate permanent Delete Booking action with confirmation */}
                        {confirmDeleteApptId === appt.id ? (
                          <div className="flex flex-wrap items-center gap-2 bg-[#1F050A] border border-[#F29B96]/60 px-3 py-1.5">
                            <span className="text-xs text-[#F8C4C0]">
                              Permanently delete this booking?
                            </span>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleDeleteAppointment(appt)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#8A2622] text-[#FAF4E8] hover:bg-[#A62F2A] disabled:opacity-60 cursor-pointer"
                            >
                              {isBusy && (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              )}
                              <span>Confirm Delete</span>
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteApptId(null)}
                              className="px-3 py-1.5 text-xs font-medium bg-[#360B14] border border-[#DFBC7E]/30 text-[#FAF4E8] hover:border-[#DFBC7E] cursor-pointer"
                            >
                              Keep Booking
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteApptId(appt.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1F050A] border border-[#8A2622]/70 text-[#F29B96] hover:bg-[#8A2622] hover:text-[#FAF4E8] disabled:opacity-60 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete Booking</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Gallery Management Tab */}
        {tab === 'gallery' && (
          <div className="space-y-6">
            {(usingLocalDefaults || missingOriginals.length > 0) && (
              <div className="bg-[#360B14] border border-[#DFBC7E]/50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-serif text-xl font-medium text-[#FAF4E8]">
                    {usingLocalDefaults
                      ? `Your ${ORIGINAL_STORE_PHOTOS.length} original photos are currently showing from local store assets`
                      : `${missingOriginals.length} new store ${
                          missingOriginals.length === 1 ? 'photo is' : 'photos are'
                        } visible on your site and ready to sync`}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#DFD0B8]">
                    Click to sync {usingLocalDefaults ? 'them' : 'the new additions'}{' '}
                    into your live gallery database so you can rename,
                    recategorize, reorder, replace, or delete them.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={importingOriginals}
                  onClick={() => void handleImportOriginals()}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {importingOriginals
                    ? 'Syncing...'
                    : usingLocalDefaults
                    ? `Sync ${ORIGINAL_STORE_PHOTOS.length} Original Photos`
                    : `Sync ${missingOriginals.length} New ${
                        missingOriginals.length === 1 ? 'Photo' : 'Photos'
                      }`}
                </button>
              </div>
            )}

            {galleryMessage && (
              <div
                className={`p-4 border text-sm ${
                  galleryMessage.type === 'success'
                    ? 'bg-[#360B14] border-[#DFBC7E]/60 text-[#FAF4E8]'
                    : 'bg-[#1F050A] border-[#F29B96]/70 text-[#F8C4C0]'
                }`}
              >
                {galleryMessage.text}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {(['All', ...OUTFIT_CATEGORIES] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      galleryFilter === cat
                        ? 'bg-[#C9A25B] text-[#1A0408] font-semibold'
                        : 'bg-[#360B14] text-[#DFD0B8] border border-[#DFBC7E]/25 hover:border-[#DFBC7E] hover:text-[#FAF4E8]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={openNewPhotoModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Photo</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-[#360B14]/90 border border-[#DFBC7E]/25 flex flex-col"
                >
                  <div className="aspect-[3/4] bg-[#1F050A] overflow-hidden">
                    <img
                      src={photo.image_url}
                      alt={photo.image_title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-[#DFBC7E]/90 tabular-nums">
                        {photo.category} · Order {photo.sort_order}
                        {photo.is_featured ? ' · Featured' : ''}
                      </p>
                      <h3 className="font-serif text-xl font-medium text-[#FAF4E8]">
                        {photo.image_title}
                      </h3>
                    </div>

                    {!syncedIds.includes(photo.id) ? (
                      <p className="text-xs text-[#BFA98E]">
                        Sync above to edit or remove this entry.
                      </p>
                    ) : confirmDeleteId === photo.id ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleDeletePhoto(photo)}
                          className="flex-1 py-2 text-xs font-semibold bg-[#8A2622] text-[#FAF4E8] cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-3 py-2 text-xs bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditPhotoModal(photo)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium bg-[#1F050A] border border-[#DFBC7E]/35 text-[#FAF4E8] hover:border-[#DFBC7E] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-[#DFBC7E]" />
                          <span>Edit / Replace</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(photo.id)}
                          aria-label={`Delete ${photo.image_title}`}
                          className="px-3 py-2 text-xs bg-[#1F050A] border border-[#DFBC7E]/25 text-[#F29B96] hover:border-[#F29B96] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Photo Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#120205]/80 backdrop-blur-[3px] flex items-center justify-center p-4"
          onClick={() => setEditorOpen(false)}
        >
          <form
            onSubmit={handleSavePhoto}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#2E0810] border border-[#DFBC7E]/45 p-6 sm:p-8 space-y-5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center justify-between border-b border-[#DFBC7E]/20 pb-4">
              <h2 className="font-serif text-2xl font-medium text-[#FAF4E8]">
                {editingPhoto ? 'Edit or Replace Photo' : 'Add Gallery Photo'}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label="Close modal"
                className="p-2 text-[#DFD0B8] hover:text-[#DFBC7E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {editorError && (
              <div className="p-3 bg-[#1F050A] border border-[#F29B96]/70 text-xs text-[#F8C4C0]">
                {editorError}
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-xs font-medium text-[#DFBC7E]">
                Upload Photograph File (JPG, PNG, WebP · max 10 MB)
              </label>
              <label className="flex items-center justify-center gap-2 px-4 py-5 bg-[#1F050A] border border-dashed border-[#DFBC7E]/55 text-xs text-[#FAF4E8] hover:bg-[#3A0C16] transition-colors cursor-pointer">
                <Upload className="w-4 h-4 text-[#DFBC7E]" />
                <span>
                  {selectedFile
                    ? selectedFile.name
                    : 'Choose image file to upload securely'}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setSelectedFile(file);
                  }}
                />
              </label>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="photo-url"
                className="block text-xs font-medium text-[#DFBC7E]"
              >
                Or Direct Image URL (HTTPS)
              </label>
              <input
                id="photo-url"
                type="text"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://... or /assets/aistudio/..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] focus:border-[#DFBC7E] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="photo-title"
                  className="block text-xs font-medium text-[#DFBC7E]"
                >
                  Photograph Title *
                </label>
                <input
                  id="photo-title"
                  type="text"
                  required
                  maxLength={120}
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  placeholder="e.g. Royal Red Bridal Lehenga"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] focus:border-[#DFBC7E] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="photo-category"
                  className="block text-xs font-medium text-[#DFBC7E]"
                >
                  Category *
                </label>
                <select
                  id="photo-category"
                  value={photoCategory}
                  onChange={(e) =>
                    setPhotoCategory(e.target.value as OutfitCategory)
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] focus:border-[#DFBC7E] focus:outline-none"
                >
                  {OUTFIT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#1F050A]">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="photo-desc"
                className="block text-xs font-medium text-[#DFBC7E]"
              >
                Caption / Embroidery Notes
              </label>
              <textarea
                id="photo-desc"
                rows={3}
                maxLength={400}
                value={photoDescription}
                onChange={(e) => setPhotoDescription(e.target.value)}
                placeholder="Describe fabric, colour, or occasion details..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] focus:border-[#DFBC7E] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 items-center">
              <div className="space-y-1">
                <label
                  htmlFor="photo-order"
                  className="block text-xs font-medium text-[#DFBC7E]"
                >
                  Display Order
                </label>
                <input
                  id="photo-order"
                  type="number"
                  min={0}
                  max={10000}
                  value={photoSortOrder}
                  onChange={(e) => setPhotoSortOrder(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-sm bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] tabular-nums"
                />
              </div>

              <label className="flex items-center gap-2.5 pt-5 text-sm text-[#FAF4E8] cursor-pointer">
                <input
                  type="checkbox"
                  checked={photoFeatured}
                  onChange={(e) => setPhotoFeatured(e.target.checked)}
                  className="w-4 h-4 accent-[#C9A25B]"
                />
                <span>Mark as Signature Piece</span>
              </label>
            </div>

            <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#DFBC7E]/20">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="px-4 py-2.5 text-xs font-medium bg-[#1F050A] border border-[#DFBC7E]/30 text-[#FAF4E8] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingPhoto}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C9A25B] text-[#1A0408] hover:bg-[#E7C98E] disabled:opacity-60 cursor-pointer"
              >
                {savingPhoto && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{editingPhoto ? 'Save Changes' : 'Add to Gallery'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

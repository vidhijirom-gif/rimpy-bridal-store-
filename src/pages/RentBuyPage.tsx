import { RentBuySection } from '../components/RentBuySection.tsx';
import { useRouter } from '../context/RouterContext.tsx';
import type { TradeMode } from '../lib/commerce.ts';

interface RentBuyPageProps {
  mode: TradeMode;
}

export function RentBuyPage({ mode }: RentBuyPageProps) {
  const { navigate } = useRouter();

  return (
    <div className="min-h-[75vh] bg-[#26070D]">
      <RentBuySection
        mode={mode}
        onModeChange={(next) => navigate(next === 'rent' ? '/rent' : '/buy')}
        headingLevel="h1"
        sectionId="rent-buy-page"
      />
    </div>
  );
}

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { EQUIPMENT_CATALOG, IMAGES, formatINR } from '../data/catalog';

type RentalDuration = '1w' | '1m' | '3m';

const DURATION_OPTIONS: { id: RentalDuration; label: string; months: number }[] = [
  { id: '1w', label: '1 Week', months: 0.25 },
  { id: '1m', label: '1 Month', months: 1 },
  { id: '3m', label: '3 Months', months: 3 },
];

export function MedicalEquipmentScreen() {
  const { goBack, addBooking, navigate, showToast } = useApp();

  const [selectedId, setSelectedId] = useState(EQUIPMENT_CATALOG[0].id);
  const [mode, setMode] = useState<'rent' | 'buy'>('rent');
  const [duration, setDuration] = useState<RentalDuration>('1m');

  const product = EQUIPMENT_CATALOG.find((e) => e.id === selectedId) ?? EQUIPMENT_CATALOG[0];
  const companion = EQUIPMENT_CATALOG.find((e) => e.id !== product.id) ?? EQUIPMENT_CATALOG[1];
  const durationObj = DURATION_OPTIONS.find((d) => d.id === duration) ?? DURATION_OPTIONS[1];

  const rentalFee =
    duration === '1w'
      ? product.rentWeekly
      : duration === '1m'
        ? product.rentMonthly
        : Math.round(product.rentMonthly * 3 * 0.9);

  const totalDue = mode === 'rent' ? rentalFee + product.deposit : product.buyPrice;

  const handleBook = () => {
    addBooking({
      type: 'Equipment',
      title: `${product.name} (${mode === 'rent' ? `Rent • ${durationObj.label}` : 'Purchase'})`,
      subtitle: 'Free home installation & technician demo',
      amount: totalDue,
      status: 'Dispatch Scheduled',
    });
    showToast(`${product.name} booked for delivery & demo`, 'green');
    navigate('profile');
  };

  return (
    <AppShell showBottomNav={false}>
      <div className="flex flex-col pb-32 lg:pb-12">
        {/* Contextual Header */}
        <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md px-gutter-md lg:px-8 py-3.5 border-b border-outline flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={goBack}
              aria-label="Back to Home"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container border border-outline text-on-surface hover:border-primary shrink-0"
            >
              <Icon name="arrow_back" className="text-[20px]" />
            </button>
            <SafeImage
              src={IMAGES.logo}
              alt="ArogyaPulse Logo"
              fallbackIcon="stethoscope"
              className="w-8 h-8 rounded-full object-cover border border-primary shrink-0 lg:hidden"
            />
            <h1 className="font-headline text-headline-md text-on-surface truncate">
              Medical Equipment
            </h1>
          </div>
          <span className="font-label text-label-sm text-primary shrink-0">Rent or Buy</span>
        </header>

        <main className="px-gutter-md lg:px-8 pt-gutter-md lg:pt-6 flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:items-start">
          {/* Left Column: Main Product Card */}
          <div className="flex flex-col gap-gutter-md lg:col-span-7">
            <article className="bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col gap-3">
              <div className="relative rounded-md overflow-hidden border border-outline bg-surface">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackIcon="accessible"
                  className="w-full h-44 lg:h-64 object-cover"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container border border-primary text-on-primary-container font-label text-label-sm">
                  <Icon name="build" className="text-primary text-[14px]" />
                  <span>{product.badgeText}</span>
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-lg text-on-surface">{product.name}</h2>
                <p className="font-body text-body-md text-on-surface-variant">{product.specs}</p>
              </div>

              {/* Prominent Rent vs Buy Glowing Toggle Pill */}
              <div className="grid grid-cols-2 gap-1.5 bg-surface-container-low border border-outline rounded-full p-1">
                <button
                  type="button"
                  onClick={() => setMode('rent')}
                  className={`py-2 px-3 rounded-full font-label text-label-lg text-center tabular-nums transition-colors ${
                    mode === 'rent'
                      ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Rent {formatINR(product.rentMonthly)}/mo
                </button>
                <button
                  type="button"
                  onClick={() => setMode('buy')}
                  className={`py-2 px-3 rounded-full font-label text-label-lg text-center tabular-nums transition-colors ${
                    mode === 'buy'
                      ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Buy {formatINR(product.buyPrice)}
                </button>
              </div>
            </article>

            {/* Companion Recovery Equipment */}
            <section className="flex flex-col gap-2.5">
              <h3 className="font-title text-title-md text-on-surface">
                Also Available for Home Care
              </h3>
              <button
                type="button"
                onClick={() => setSelectedId(companion.id)}
                className="text-left bg-surface-container border border-outline hover:border-primary rounded-lg p-3.5 flex items-center gap-3.5 transition-colors"
              >
                <SafeImage
                  src={companion.image}
                  alt={companion.imageAlt}
                  fallbackIcon="air"
                  className="w-24 h-20 rounded-md object-cover border border-outline shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <h4 className="font-title text-title-md text-on-surface truncate">
                    {companion.name}
                  </h4>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {companion.shortSpec}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="font-label text-label-lg text-primary tabular-nums">
                      Rent {formatINR(companion.rentMonthly)}/mo
                    </span>
                    <span className="font-label text-label-sm text-secondary">In Stock</span>
                  </div>
                </div>
              </button>
            </section>
          </div>

          {/* Right Column: Duration & Cost Breakdown */}
          <div className="flex flex-col gap-gutter-md lg:col-span-5 lg:sticky lg:top-20">
            {/* Rental Duration Chips */}
            {mode === 'rent' && (
              <section className="flex flex-col gap-2.5">
                <h3 className="font-title text-title-md text-on-surface">Rental Duration</h3>
                <div className="grid grid-cols-3 gap-2">
                  {DURATION_OPTIONS.map((opt) => {
                    const active = opt.id === duration;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDuration(opt.id)}
                        className={`py-2 px-3 rounded-full font-label text-label-lg text-center transition-colors ${
                          active
                            ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                            : 'bg-surface-container border border-outline-variant text-on-surface hover:border-primary'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Transparent Dark-Card Cost Breakdown */}
            <section className="bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col gap-2.5">
              <h3 className="font-title text-title-md text-on-surface">Cost Breakdown</h3>

              {mode === 'rent' ? (
                <>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-md text-on-surface-variant">
                      Rental Plan ({durationObj.label})
                      {duration === '3m' && ' • 10% off'}
                    </span>
                    <span className="font-body text-body-md text-on-surface tabular-nums">
                      {formatINR(rentalFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-md text-on-surface-variant">
                      Refundable Security Deposit
                    </span>
                    <span className="font-body text-body-md text-on-surface tabular-nums">
                      {formatINR(product.deposit)}
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface-variant">
                    Equipment Purchase Price (incl. GST)
                  </span>
                  <span className="font-body text-body-md text-on-surface tabular-nums">
                    {formatINR(product.buyPrice)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">
                  Setup &amp; Technician Demo Fee
                </span>
                <span className="font-body text-body-md text-secondary">FREE</span>
              </div>

              <div className="pt-2.5 border-t border-outline flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">Total Due Now</span>
                <span className="font-headline text-headline-md text-primary tabular-nums">
                  {formatINR(totalDue)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleBook}
                className="hidden lg:inline-flex mt-2 w-full items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)] hover:brightness-105 transition"
              >
                Book Equipment
              </button>
            </section>
          </div>
        </main>

        {/* Mobile Sticky Bottom Bar */}
        <div className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-surface-container/95 backdrop-blur-md border-t border-outline-variant px-gutter-md py-3.5 flex items-center justify-between gap-4">
          <div>
            <span className="block font-label text-label-sm text-on-surface-variant">
              {mode === 'rent' ? 'Deposit Refundable' : 'One-Time Buy'}
            </span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              {formatINR(totalDue)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleBook}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)] whitespace-nowrap"
          >
            Book Equipment
          </button>
        </div>
      </div>
    </AppShell>
  );
}

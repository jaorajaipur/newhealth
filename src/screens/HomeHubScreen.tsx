import { useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import {
  DELIVERY_LOCATIONS,
  DIAGNOSTIC_PACKAGES,
  EQUIPMENT_CATALOG,
  IMAGES,
  QUICK_ADD_CATALOG,
  formatINR,
} from '../data/catalog';
import type { ScreenId } from '../types';

export function HomeHubScreen() {
  const {
    navigate,
    location,
    setLocation,
    cartCount,
    unreadCount,
    notifications,
    markAllNotificationsRead,
    setSelectedPackageId,
    addToCart,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const items: { id: string; title: string; subtitle: string; icon: string; action: () => void }[] = [
      ...QUICK_ADD_CATALOG.map((med) => ({
        id: med.id,
        title: med.name,
        subtitle: `Medicine • ${formatINR(med.price)}`,
        icon: 'medication',
        action: () => {
          addToCart(med);
          navigate('pharmacy');
        },
      })),
      ...DIAGNOSTIC_PACKAGES.map((pkg) => ({
        id: pkg.id,
        title: pkg.shortTitle,
        subtitle: `Lab Package • ${pkg.testCount} tests • ${formatINR(pkg.price)}`,
        icon: 'biotech',
        action: () => {
          setSelectedPackageId(pkg.id);
          navigate('diagnostics');
        },
      })),
      ...EQUIPMENT_CATALOG.map((eq) => ({
        id: eq.id,
        title: eq.name,
        subtitle: `Equipment • Rent ${formatINR(eq.rentMonthly)}/mo`,
        icon: 'accessible',
        action: () => navigate('equipment'),
      })),
      {
        id: 'nurse-priya',
        title: 'Priya Sharma — Home Nursing',
        subtitle: 'Certified GNM Nurse • ₹499/visit',
        icon: 'medical_services',
        action: () => navigate('nursing'),
      },
      {
        id: 'doc-arjun',
        title: 'Dr. Arjun Mehta, MD',
        subtitle: 'General Physician • Online Video Consult',
        icon: 'video_call',
        action: () => navigate('symptom-checker'),
      },
    ];
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    );
  }, [addToCart, navigate, searchQuery, setSelectedPackageId]);

  const coreServices: {
    title: string;
    subtitle: string;
    icon: string;
    containerClass: string;
    iconColor: string;
    hoverBorder: string;
    screen: ScreenId;
  }[] = [
    {
      title: 'Order Medicines',
      subtitle: '2-hr express',
      icon: 'medication',
      containerClass: 'bg-primary-container',
      iconColor: 'text-primary',
      hoverBorder: 'hover:border-primary',
      screen: 'pharmacy',
    },
    {
      title: 'Lab Tests',
      subtitle: 'Home collection',
      icon: 'biotech',
      containerClass: 'bg-secondary-container',
      iconColor: 'text-secondary',
      hoverBorder: 'hover:border-secondary',
      screen: 'diagnostics',
    },
    {
      title: 'Doctor Consult',
      subtitle: 'Video & clinic',
      icon: 'video_call',
      containerClass: 'bg-primary-container',
      iconColor: 'text-primary',
      hoverBorder: 'hover:border-primary',
      screen: 'symptom-checker',
    },
    {
      title: 'Home Nursing',
      subtitle: 'Pre/Post-op & day care',
      icon: 'medical_services',
      containerClass: 'bg-secondary-container',
      iconColor: 'text-secondary',
      hoverBorder: 'hover:border-secondary',
      screen: 'nursing',
    },
    {
      title: 'Medical Equipment',
      subtitle: 'Rent/Buy beds, wheelchairs',
      icon: 'accessible',
      containerClass: 'bg-primary-container',
      iconColor: 'text-primary',
      hoverBorder: 'hover:border-primary',
      screen: 'equipment',
    },
    {
      title: 'Insurance & Claims',
      subtitle: 'Policies & OPD cover',
      icon: 'shield_with_heart',
      containerClass: 'bg-tertiary-container',
      iconColor: 'text-tertiary',
      hoverBorder: 'hover:border-tertiary',
      screen: 'insurance',
    },
  ];

  return (
    <AppShell>
      <div className="flex flex-col pb-28 lg:pb-12">
        {/* Compact Top Header */}
        <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md px-gutter-md lg:px-8 pt-gutter-md pb-gutter-12 border-b border-outline flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <SafeImage
              src={IMAGES.logo}
              alt="ArogyaPulse Logo"
              fallbackIcon="stethoscope"
              className="w-8 h-8 rounded-full object-cover border border-primary shrink-0 lg:hidden"
            />
            <button
              type="button"
              onClick={() => setShowLocationPicker((v) => !v)}
              className="flex items-center gap-2 text-left min-w-0"
            >
              <span className="w-8 h-8 rounded-full bg-surface-container border border-primary flex items-center justify-center shrink-0">
                <Icon name="location_on" className="text-primary text-[18px]" />
              </span>
              <div className="min-w-0">
                <span className="block font-label text-label-sm text-on-surface-variant">
                  Delivering to
                </span>
                <span className="flex items-center gap-1 font-label text-label-lg text-on-surface truncate">
                  {location}
                  <Icon name="expand_more" className="text-primary text-[16px]" />
                </span>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowNotifications(true);
                markAllNotificationsRead();
              }}
              aria-label="Notifications"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline text-on-surface hover:border-primary transition-colors duration-120"
            >
              <Icon name="notifications" className="text-[20px]" />
              {unreadCount > 0 && (
                <span
                  role="status"
                  aria-label="Unread alerts"
                  className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('pharmacy')}
              aria-label={`Pharmacy Cart with ${cartCount} items`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline text-on-surface hover:border-primary transition-colors duration-120"
            >
              <Icon name="shopping_cart" className="text-[20px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-gutter-md lg:px-8 pt-gutter-md lg:pt-6 flex flex-col gap-gutter-md lg:gap-6">
          {/* Search Bar with Glowing Cyan Border */}
          <div className="relative">
            <div className="bg-surface-container/90 backdrop-blur-md border border-primary rounded-lg px-3.5 py-2.5 flex items-center gap-2.5 shadow-[0_0_16px_rgba(0,245,212,0.16)]">
              <Icon name="search" className="text-primary text-[20px] shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicines, tests, nurses, or equipment..."
                aria-label="Search medicines, tests, nurses, or equipment"
                className="w-full bg-transparent border-0 p-0 text-body-md font-body text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="text-on-surface-variant hover:text-primary shrink-0"
                >
                  <Icon name="close" className="text-[20px]" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => navigate('pharmacy')}
                    aria-label="Scan prescription with camera"
                    className="text-on-surface-variant hover:text-primary shrink-0"
                  >
                    <Icon name="photo_camera" className="text-[20px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast('Voice search ready — try typing a symptom or medicine', 'cyan')}
                    aria-label="Voice search"
                    className="text-on-surface-variant hover:text-primary shrink-0"
                  >
                    <Icon name="mic" className="text-[20px]" />
                  </button>
                </>
              )}
            </div>

            {searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 rounded-xl bg-surface-container border border-outline-variant shadow-[0_12px_32px_rgba(0,0,0,0.45)] overflow-hidden">
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-outline">
                    {searchResults.map((result) => (
                      <li key={result.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            result.action();
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-surface-container-high transition-colors"
                        >
                          <Icon name={result.icon} className="text-primary text-[20px] shrink-0" />
                          <div className="min-w-0 flex-1">
                            <span className="block font-title text-title-md text-on-surface truncate">
                              {result.title}
                            </span>
                            <span className="block font-body text-body-md text-on-surface-variant truncate">
                              {result.subtitle}
                            </span>
                          </div>
                          <Icon name="chevron_right" className="text-on-surface-variant text-[20px]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 text-center font-body text-body-md text-on-surface-variant">
                    No matching care services found for “{searchQuery}”.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Slim Neon Violet AI Symptom Checker Pill Banner */}
          <button
            type="button"
            onClick={() => navigate('symptom-checker')}
            className="w-full bg-tertiary-container/50 border border-tertiary rounded-full px-4 py-2.5 flex items-center justify-between gap-2.5 shadow-[0_0_16px_rgba(168,85,247,0.28)] hover:bg-tertiary-container/80 transition-colors duration-120 text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-7 h-7 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center shrink-0">
                <Icon name="auto_awesome" className="text-[16px]" />
              </span>
              <span className="font-body text-body-md text-on-surface truncate">
                Feeling unwell? Check symptoms &amp; get care guidance
              </span>
            </div>
            <Icon name="chevron_right" className="text-tertiary text-[20px] shrink-0" />
          </button>

          {/* Quick-Action Banner: Order with a Prescription */}
          <section className="bg-surface-container border border-primary rounded-lg p-gutter-md flex items-center justify-between gap-3 shadow-[0_0_14px_rgba(0,245,212,0.14)]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-md bg-primary-container border border-primary/40 flex items-center justify-center shrink-0">
                <Icon name="prescriptions" className="text-primary text-[22px]" />
              </div>
              <div className="min-w-0">
                <h2 className="font-title text-title-md text-on-surface">
                  Order with a Prescription
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Instant pharmacist verification
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('pharmacy')}
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_14px_rgba(0,245,212,0.3)] hover:brightness-105 transition shrink-0 whitespace-nowrap"
            >
              Upload
            </button>
          </section>

          {/* 2x3 Core Services Grid (3x2 on Desktop) */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">Core Care Services</h2>
              <span className="font-label text-label-sm text-primary">24/7 Clinical</span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 items-stretch">
              {coreServices.map((service) => (
                <button
                  key={service.title}
                  type="button"
                  onClick={() => navigate(service.screen)}
                  className={`h-full text-left bg-surface-container border border-outline ${service.hoverBorder} rounded-lg p-3.5 flex flex-col gap-2 transition-colors duration-120`}
                >
                  <span
                    className={`w-9 h-9 rounded-md ${service.containerClass} flex items-center justify-center`}
                  >
                    <Icon name={service.icon} className={`${service.iconColor} text-[20px]`} />
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">{service.title}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {service.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Popular Diagnostic Packages Carousel (2-col grid on Desktop) */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">
                Popular Diagnostic Packages
              </h2>
              <button
                type="button"
                onClick={() => navigate('diagnostics')}
                className="font-label text-label-lg text-primary hover:underline whitespace-nowrap"
              >
                View all
              </button>
            </div>

            <div className="flex lg:grid lg:grid-cols-2 gap-3 overflow-x-auto lg:overflow-visible pb-1 -mx-gutter-md px-gutter-md lg:mx-0 lg:px-0 snap-x no-scrollbar">
              {DIAGNOSTIC_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className="snap-start shrink-0 w-[264px] lg:w-auto bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-2">
                    <SafeImage
                      src={pkg.image}
                      alt={pkg.imageAlt}
                      fallbackIcon="biotech"
                      className="w-full h-24 lg:h-32 rounded-md object-cover border border-outline"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-label text-label-sm ${
                          pkg.fastingTone === 'warning'
                            ? 'bg-warning-container border-warning text-on-warning-container'
                            : 'bg-error-container border-error text-on-error-container'
                        }`}
                      >
                        {pkg.fastingLabel}
                      </span>
                      <span className="font-label text-label-sm text-secondary">
                        {pkg.reportTime}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {pkg.shortTitle}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">{pkg.summary}</p>
                  </div>
                  <footer className="pt-2.5 border-t border-outline flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="font-headline text-title-lg text-primary tabular-nums">
                        {formatINR(pkg.price)}
                      </span>
                      <span className="font-body text-body-md text-on-surface-variant line-through tabular-nums">
                        {formatINR(pkg.mrp)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPackageId(pkg.id);
                        navigate('diagnostics');
                      }}
                      className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_12px_rgba(0,245,212,0.25)] hover:brightness-105 transition whitespace-nowrap"
                    >
                      Book
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </section>

          {/* Instant Doctor Consultation Banner */}
          <section className="bg-surface-container border border-outline rounded-lg p-gutter-md flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <SafeImage
                src={IMAGES.doctorArjun}
                alt="Dr. Arjun Mehta"
                fallbackIcon="person"
                className="w-12 h-12 rounded-full object-cover border-2 border-primary shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-title text-title-md text-on-surface truncate">
                  Dr. Arjun Mehta, MD
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Online Video Consult • 8 mins
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('symptom-checker')}
              className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_12px_rgba(0,245,212,0.25)] hover:brightness-105 transition shrink-0 whitespace-nowrap"
            >
              Consult
            </button>
          </section>

          {/* Care Journey Quick-Picks */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">
              Care Journey Quick-Picks
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const postOp = QUICK_ADD_CATALOG.find((m) => m.id === 'med-postop-kit');
                  if (postOp) addToCart(postOp);
                  navigate('pharmacy');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container border border-outline-variant hover:border-primary text-on-surface font-label text-label-lg transition-colors"
              >
                <Icon name="healing" className="text-primary text-[16px]" />
                <span>Post-Surgery Kit</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('nursing')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container border border-outline-variant hover:border-secondary text-on-surface font-label text-label-lg transition-colors"
              >
                <Icon name="elderly" className="text-secondary text-[16px]" />
                <span>Elderly Day Care</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('equipment')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container border border-outline-variant hover:border-primary text-on-surface font-label text-label-lg transition-colors"
              >
                <Icon name="accessible_forward" className="text-primary text-[16px]" />
                <span>Wheelchair Rental</span>
              </button>
            </div>
          </section>
        </main>
      </div>

      {/* Location Picker Sheet */}
      {showLocationPicker && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end lg:items-center justify-center p-0 lg:p-4"
          onClick={() => setShowLocationPicker(false)}
        >
          <div
            className="w-full max-w-[430px] bg-surface-container border border-outline-variant rounded-t-3xl lg:rounded-2xl p-5 flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-lg text-on-surface">
                Select Delivery Location
              </h3>
              <button
                type="button"
                onClick={() => setShowLocationPicker(false)}
                aria-label="Close location picker"
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {DELIVERY_LOCATIONS.map((loc) => {
                const selected = loc === location;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => {
                      setLocation(loc);
                      setShowLocationPicker(false);
                    }}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-colors ${
                      selected
                        ? 'bg-primary-container/50 border-primary text-on-surface'
                        : 'bg-surface-container-low border-outline text-on-surface-variant hover:border-primary/60 hover:text-on-surface'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-label text-label-lg">
                      <Icon
                        name="location_on"
                        className={`text-[18px] ${selected ? 'text-primary' : 'text-on-surface-variant'}`}
                      />
                      {loc}
                    </span>
                    {selected && <Icon name="check_circle" className="text-primary text-[20px]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Notifications Drawer */}
      {showNotifications && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end lg:items-center justify-center p-0 lg:p-4"
          onClick={() => setShowNotifications(false)}
        >
          <div
            className="w-full max-w-[430px] bg-surface-container border border-outline-variant rounded-t-3xl lg:rounded-2xl p-5 flex flex-col gap-3 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-title-lg text-on-surface">Care Alerts</h3>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                aria-label="Close notifications"
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>
            <div className="flex flex-col gap-2.5">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setShowNotifications(false);
                    navigate(n.screen);
                  }}
                  className="text-left rounded-xl bg-surface-container-low border border-outline hover:border-primary p-3.5 flex flex-col gap-1 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-title-md text-on-surface">{n.title}</span>
                    <span className="font-label text-label-sm text-primary shrink-0">{n.time}</span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">{n.body}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}

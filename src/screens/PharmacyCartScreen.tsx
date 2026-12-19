import { useRef, useState, type ChangeEvent } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { IMAGES, QUICK_ADD_CATALOG, formatINR } from '../data/catalog';

export function PharmacyCartScreen() {
  const {
    goBack,
    location,
    cart,
    cartCount,
    cartTotal,
    attachedRxName,
    setAttachedRxName,
    updateQuantity,
    toggleGenericSubstitute,
    addToCart,
    completePharmacyOrder,
    navigate,
    showToast,
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const rxRequiredInCart = cart.some((item) => item.rxRequired);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedRxName(file.name);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast('Your cart is empty — add medicines first', 'amber');
      return;
    }
    if (rxRequiredInCart && !attachedRxName) {
      setAttachedRxName('Rx_Dr_Mehta_Cardiology.pdf');
    }
    completePharmacyOrder(`Arriving today by 05:45 PM • ${location}`);
    setOrderPlaced(true);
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
            <div className="min-w-0">
              <h1 className="font-headline text-headline-md text-on-surface truncate">
                Pharmacy Cart
              </h1>
              <span className="font-label text-label-sm text-primary">
                {cartCount} item{cartCount === 1 ? '' : 's'} • {location}
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container border border-primary text-on-primary-container font-label text-label-sm shrink-0">
            <Icon name="bolt" className="text-primary text-[14px]" />
            <span>2-hr Express</span>
          </span>
        </header>

        <main className="px-gutter-md lg:px-8 pt-gutter-md lg:pt-6 flex flex-col gap-gutter-md lg:grid lg:grid-cols-12 lg:items-start">
          {/* Left Column: Cart Items */}
          <div className="flex flex-col gap-gutter-md lg:col-span-7">
            {cart.length === 0 ? (
              <section className="bg-surface-container border border-outline rounded-lg p-6 text-center flex flex-col items-center gap-3">
                <Icon name="shopping_cart" className="text-primary text-[36px]" />
                <h2 className="font-headline text-title-lg text-on-surface">Your cart is empty</h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Add quick OTC essentials below or browse medicines from Home.
                </p>
              </section>
            ) : (
              cart.map((item) => (
                <article
                  key={item.id}
                  className="bg-surface-container border border-outline rounded-lg p-gutter-md flex flex-col gap-3"
                >
                  {item.image && (
                    <SafeImage
                      src={item.image}
                      alt="Verified Pharmacy Medicines Pack"
                      fallbackIcon="medication"
                      className="w-full h-28 lg:h-36 rounded-md object-cover border border-outline"
                    />
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        {item.rxRequired && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-error-container border border-error text-on-error-container font-label text-label-sm">
                            Rx Required
                          </span>
                        )}
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {item.packSize}
                        </span>
                      </div>
                      <h2 className="font-headline text-title-lg text-on-surface mt-1">
                        {item.name}
                      </h2>
                      <p className="font-mono text-mono-md text-primary">{item.composition}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <div className="flex items-baseline gap-2">
                      <span className="font-headline text-title-lg text-on-surface tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                      {item.mrp > item.price && (
                        <span className="font-body text-body-md text-on-surface-variant line-through tabular-nums">
                          {formatINR(item.mrp * item.quantity)}
                        </span>
                      )}
                    </div>

                    {/* Neon-Bordered Quantity Stepper */}
                    <div className="inline-flex items-center rounded-full border border-primary bg-surface-container-low p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-primary-container"
                      >
                        <Icon name="remove" className="text-[18px]" />
                      </button>
                      <span className="px-3 font-label text-label-lg text-on-surface tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-primary-container"
                      >
                        <Icon name="add" className="text-[18px]" />
                      </button>
                    </div>
                  </div>

                  {/* Glowing Bio-Green Generic Substitute Comparison Card */}
                  {item.genericOption && item.originalOption && (
                    <div className="bg-secondary-container/40 border border-secondary rounded-md p-3 flex items-center justify-between gap-3 shadow-[0_0_12px_rgba(57,255,20,0.12)]">
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <Icon name="verified" className="text-secondary text-[16px] shrink-0" />
                          <span className="font-label text-label-sm text-secondary">
                            {item.isGenericActive
                              ? 'Generic Substitute Applied'
                              : 'Cheaper Generic Substitute Available'}
                          </span>
                        </div>
                        <p className="font-body text-body-md text-on-surface">
                          {item.isGenericActive
                            ? `Saved ${formatINR(item.originalOption.price - item.genericOption.price)} per strip vs ${item.originalOption.name}`
                            : `${item.genericOption.name} • Same Salt • ${formatINR(item.genericOption.price)} `}
                          {!item.isGenericActive && (
                            <span className="text-secondary font-label">
                              (Save {item.genericOption.savingsPercent}%)
                            </span>
                          )}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleGenericSubstitute(item.id)}
                        className={`px-3 py-1.5 rounded-full font-label text-label-sm shrink-0 transition-colors ${
                          item.isGenericActive
                            ? 'border border-secondary text-secondary bg-surface-container-low hover:bg-secondary-container'
                            : 'bg-secondary text-on-secondary hover:brightness-105'
                        }`}
                      >
                        {item.isGenericActive ? 'Undo' : 'Switch'}
                      </button>
                    </div>
                  )}
                </article>
              ))
            )}

            {/* Quick-Add OTC Essentials */}
            <section className="flex flex-col gap-2.5">
              <h3 className="font-title text-title-md text-on-surface">Quick-Add Essentials</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {QUICK_ADD_CATALOG.map((med) => (
                  <div
                    key={med.id}
                    className="bg-surface-container border border-outline rounded-lg p-3 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <h4 className="font-title text-body-md font-semibold text-on-surface truncate">
                        {med.name}
                      </h4>
                      <p className="font-label text-label-sm text-on-surface-variant truncate">
                        {med.composition}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-label text-label-lg text-primary tabular-nums">
                        {formatINR(med.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => addToCart(med)}
                        className="px-3 py-1 rounded-full border border-primary text-primary font-label text-label-sm hover:bg-primary-container transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Prescription Upload, Delivery ETA & Desktop Summary */}
          <div className="flex flex-col gap-gutter-md lg:col-span-5 lg:sticky lg:top-20">
            {/* Toggleable Upload / Attach Prescription Strip */}
            <section className="bg-surface-container border border-primary/60 rounded-lg p-gutter-md flex items-center justify-between gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-md bg-primary-container flex items-center justify-center shrink-0">
                  <Icon
                    name={attachedRxName ? 'task' : 'upload_file'}
                    className="text-primary text-[22px]"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-on-surface">
                    {attachedRxName ? 'Prescription Attached' : 'Upload / Attach Prescription'}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant truncate">
                    {attachedRxName ??
                      (rxRequiredInCart
                        ? 'Required for Rx medicines in cart'
                        : 'Optional for OTC items')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3.5 py-2 rounded-full border border-primary text-primary font-label text-label-lg shrink-0 hover:bg-primary-container transition-colors whitespace-nowrap"
              >
                {attachedRxName ? 'Change' : 'Attach Rx'}
              </button>
            </section>

            {/* Delivery ETA Chip */}
            <div className="flex items-center justify-between bg-surface-container-low border border-outline rounded-lg px-4 py-3">
              <div className="flex items-center gap-2">
                <Icon name="local_shipping" className="text-secondary text-[20px]" />
                <span className="font-body text-body-md text-on-surface">
                  Arriving today by <strong className="text-primary">05:45 PM</strong>
                </span>
              </div>
              <span className="font-label text-label-sm text-secondary whitespace-nowrap">
                Free Delivery
              </span>
            </div>

            {/* Desktop Checkout Card */}
            <section className="hidden lg:flex flex-col gap-3 bg-surface-container border border-outline-variant rounded-lg p-gutter-md">
              <h3 className="font-title text-title-md text-on-surface">Order Summary</h3>
              <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
                <span>Items Total ({cartCount})</span>
                <span className="text-on-surface tabular-nums">{formatINR(cartTotal)}</span>
              </div>
              <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
                <span>2-hr Express Delivery</span>
                <span className="text-secondary">FREE</span>
              </div>
              <div className="pt-2.5 border-t border-outline flex items-center justify-between">
                <span className="font-title text-title-md text-on-surface">Total Payable</span>
                <span className="font-headline text-headline-md text-primary tabular-nums">
                  {formatINR(cartTotal)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCheckout}
                className="w-full mt-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)] hover:brightness-105 transition"
              >
                <span>Proceed to Checkout</span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </button>
            </section>
          </div>
        </main>

        {/* Mobile Sticky Bottom Checkout Bar */}
        <div className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-surface-container/95 backdrop-blur-md border-t border-outline-variant px-gutter-md py-3.5 flex items-center justify-between gap-4">
          <div>
            <span className="block font-label text-label-sm text-on-surface-variant">
              Total Payable
            </span>
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              {formatINR(cartTotal)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCheckout}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-[0_0_18px_rgba(0,245,212,0.32)] whitespace-nowrap"
          >
            <span>Proceed to Checkout</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </button>
        </div>
      </div>

      {/* Checkout Success Modal */}
      {orderPlaced && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-[390px] bg-surface-container border border-secondary rounded-2xl p-6 text-center flex flex-col items-center gap-3 shadow-[0_0_28px_rgba(57,255,20,0.2)]">
            <span className="w-14 h-14 rounded-full bg-secondary-container border border-secondary flex items-center justify-center">
              <Icon name="check_circle" className="text-secondary text-[32px]" />
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Express Order Confirmed
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Pharmacist verification is complete. Delivering to{' '}
              <strong className="text-on-surface">{location}</strong> by 05:45 PM today.
            </p>
            <p className="font-headline text-title-lg text-primary tabular-nums">
              Total Paid: {formatINR(cartTotal)}
            </p>
            <div className="grid grid-cols-2 gap-2.5 w-full pt-2">
              <button
                type="button"
                onClick={() => {
                  setOrderPlaced(false);
                  navigate('records');
                }}
                className="py-2.5 px-3 rounded-full border border-primary text-primary font-label text-label-lg"
              >
                View Invoice
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrderPlaced(false);
                  navigate('home');
                }}
                className="py-2.5 px-3 rounded-full bg-primary text-on-primary font-label text-label-lg"
              >
                Back Home
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}

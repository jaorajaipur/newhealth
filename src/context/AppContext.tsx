import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DELIVERY_LOCATIONS,
  INITIAL_CART,
  INITIAL_CLAIMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RECORDS,
} from '../data/catalog';
import type {
  AppNotification,
  BookingRecord,
  HealthRecord,
  InsuranceClaim,
  MedicineItem,
  RecordCategory,
  RecordMember,
  ScreenId,
} from '../types';

interface PersistedState {
  location: string;
  cart: MedicineItem[];
  attachedRxName: string | null;
  selectedPackageId: string;
  records: HealthRecord[];
  claims: InsuranceClaim[];
  bookings: BookingRecord[];
  notifications: AppNotification[];
  abhaId: string | null;
  opdWalletBalance: number;
}

const STORAGE_KEY = 'arogyapulse_state_v1';

const defaultPersistedState: PersistedState = {
  location: DELIVERY_LOCATIONS[0],
  cart: INITIAL_CART,
  attachedRxName: null,
  selectedPackageId: 'pkg-full-body',
  records: INITIAL_RECORDS,
  claims: INITIAL_CLAIMS,
  bookings: [
    {
      id: 'bk-1',
      type: 'Lab Test',
      title: 'Full Body Checkup - 75 Tests',
      subtitle: 'Home collection • 11 Dec 2026',
      amount: 1299,
      date: '11 Dec 2026',
      status: 'Report Ready',
    },
  ],
  notifications: INITIAL_NOTIFICATIONS,
  abhaId: null,
  opdWalletBalance: 11550,
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPersistedState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...defaultPersistedState,
      ...parsed,
      cart: Array.isArray(parsed.cart) && parsed.cart.length > 0 ? parsed.cart : INITIAL_CART,
      records: Array.isArray(parsed.records) ? parsed.records : INITIAL_RECORDS,
      claims: Array.isArray(parsed.claims) ? parsed.claims : INITIAL_CLAIMS,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : defaultPersistedState.bookings,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : INITIAL_NOTIFICATIONS,
    };
  } catch {
    return defaultPersistedState;
  }
}

interface ToastMessage {
  id: number;
  text: string;
  tone: 'cyan' | 'green' | 'amber' | 'violet';
}

interface AppContextValue {
  screen: ScreenId;
  navigate: (next: ScreenId) => void;
  goBack: () => void;
  location: string;
  setLocation: (loc: string) => void;
  cart: MedicineItem[];
  cartCount: number;
  cartTotal: number;
  attachedRxName: string | null;
  setAttachedRxName: (name: string | null) => void;
  updateQuantity: (id: string, delta: number) => void;
  toggleGenericSubstitute: (id: string) => void;
  addToCart: (item: MedicineItem) => void;
  completePharmacyOrder: (deliveryNote: string) => void;
  selectedPackageId: string;
  setSelectedPackageId: (id: string) => void;
  records: HealthRecord[];
  addRecord: (input: {
    title: string;
    category: RecordCategory;
    member: RecordMember;
    issuer?: string;
    size?: string;
    fileName?: string;
  }) => void;
  claims: InsuranceClaim[];
  fileClaim: (title: string, amount: number) => void;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'date'>) => void;
  notifications: AppNotification[];
  unreadCount: number;
  markAllNotificationsRead: () => void;
  abhaId: string | null;
  linkAbhaId: (id: string) => void;
  opdWalletBalance: number;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  clearToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);
  const [history, setHistory] = useState<ScreenId[]>(['home']);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const screen = history[history.length - 1] ?? 'home';

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'cyan') => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((next: ScreenId) => {
    setHistory((prev) => {
      if (prev[prev.length - 1] === next) return prev;
      return [...prev.slice(-10), next];
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : ['home']));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setLocation = useCallback(
    (loc: string) => {
      setState((prev) => ({ ...prev, location: loc }));
      showToast(`Delivery location set to ${loc}`, 'cyan');
    },
    [showToast]
  );

  const setAttachedRxName = useCallback(
    (name: string | null) => {
      setState((prev) => ({ ...prev, attachedRxName: name }));
      if (name) {
        showToast(`Prescription "${name}" attached`, 'green');
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0),
    }));
  }, []);

  const toggleGenericSubstitute = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        cart: prev.cart.map((item) => {
          if (item.id !== id || !item.genericOption || !item.originalOption) return item;
          const switchingToGeneric = !item.isGenericActive;
          if (switchingToGeneric) {
            showToast(
              `Switched to ${item.genericOption.name} — saved ${item.genericOption.savingsPercent}%`,
              'green'
            );
            return {
              ...item,
              isGenericActive: true,
              name: item.genericOption.name,
              composition: item.genericOption.composition,
              price: item.genericOption.price,
            };
          } else {
            showToast(`Reverted to ${item.originalOption.name}`, 'cyan');
            return {
              ...item,
              isGenericActive: false,
              name: item.originalOption.name,
              composition: item.originalOption.composition,
              price: item.originalOption.price,
              mrp: item.originalOption.mrp,
            };
          }
        }),
      }));
    },
    [showToast]
  );

  const addToCart = useCallback(
    (newItem: MedicineItem) => {
      setState((prev) => {
        const existing = prev.cart.find((item) => item.id === newItem.id);
        if (existing) {
          return {
            ...prev,
            cart: prev.cart.map((item) =>
              item.id === newItem.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          };
        }
        return { ...prev, cart: [...prev.cart, { ...newItem, quantity: 1 }] };
      });
      showToast(`${newItem.name} added to cart`, 'green');
    },
    [showToast]
  );

  const setSelectedPackageId = useCallback((id: string) => {
    setState((prev) => ({ ...prev, selectedPackageId: id }));
  }, []);

  const addRecord = useCallback(
    (input: {
      title: string;
      category: RecordCategory;
      member: RecordMember;
      issuer?: string;
      size?: string;
      fileName?: string;
    }) => {
      const today = new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const accentMap: Record<RecordCategory, HealthRecord['accent']> = {
        Prescriptions: 'primary',
        'Lab Reports': 'secondary',
        Invoices: 'tertiary',
      };
      const record: HealthRecord = {
        id: `rec-${Date.now()}`,
        title: input.title,
        category: input.category,
        member: input.member,
        date: today,
        size: input.size ?? '640 KB',
        accent: accentMap[input.category],
        issuer: input.issuer ?? 'Uploaded to ABDM Vault',
        fileName: input.fileName,
      };
      setState((prev) => ({ ...prev, records: [record, ...prev.records] }));
      showToast(`Saved "${input.title}" to Health Vault`, 'green');
    },
    [showToast]
  );

  const addBooking = useCallback(
    (booking: Omit<BookingRecord, 'id' | 'date'>) => {
      const today = new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const created: BookingRecord = {
        ...booking,
        id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
        date: today,
      };
      const invoice: HealthRecord = {
        id: `rec-inv-${Date.now()}`,
        title: `${booking.type}: ${booking.title}`,
        category: 'Invoices',
        member: 'Self',
        date: today,
        size: '280 KB',
        accent: 'tertiary',
        issuer: 'ArogyaPulse Care Billing',
      };
      const notification: AppNotification = {
        id: `notif-${Date.now()}`,
        title: `${booking.type} Confirmed`,
        body: `${booking.title} • ${booking.subtitle}`,
        time: 'Just now',
        unread: true,
        screen: 'profile',
      };
      setState((prev) => ({
        ...prev,
        bookings: [created, ...prev.bookings],
        records: [invoice, ...prev.records],
        notifications: [notification, ...prev.notifications],
      }));
    },
    []
  );

  const completePharmacyOrder = useCallback(
    (deliveryNote: string) => {
      const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
      addBooking({
        type: 'Pharmacy',
        title: `${count} Medicine${count === 1 ? '' : 's'} Express Order`,
        subtitle: deliveryNote,
        amount: total,
        status: 'Out for Delivery',
      });
      showToast(`Order placed! Arriving at ${state.location}`, 'green');
    },
    [addBooking, showToast, state.cart, state.location]
  );

  const fileClaim = useCallback(
    (title: string, amount: number) => {
      const today = new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const claim: InsuranceClaim = {
        id: `CLM-${Math.floor(4100 + Math.random() * 899)}`,
        title,
        amount,
        date: today,
        step: 1,
        statusLabel: 'Submitted',
      };
      setState((prev) => ({
        ...prev,
        claims: [claim, ...prev.claims],
        opdWalletBalance: Math.max(0, prev.opdWalletBalance - Math.min(amount, 1500)),
        notifications: [
          {
            id: `notif-clm-${Date.now()}`,
            title: `Claim #${claim.id} Submitted`,
            body: `${title} for ₹${amount.toLocaleString('en-IN')} is queued for cashless review.`,
            time: 'Just now',
            unread: true,
            screen: 'insurance',
          },
          ...prev.notifications,
        ],
      }));
      showToast(`Claim #${claim.id} submitted successfully`, 'green');
    },
    [showToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  }, []);

  const linkAbhaId = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, abhaId: id }));
      showToast(`ABHA Health ID ${id} linked`, 'green');
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );
  const cartTotal = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.cart]
  );
  const unreadCount = useMemo(
    () => state.notifications.filter((n) => n.unread).length,
    [state.notifications]
  );

  const value: AppContextValue = {
    screen,
    navigate,
    goBack,
    location: state.location,
    setLocation,
    cart: state.cart,
    cartCount,
    cartTotal,
    attachedRxName: state.attachedRxName,
    setAttachedRxName,
    updateQuantity,
    toggleGenericSubstitute,
    addToCart,
    completePharmacyOrder,
    selectedPackageId: state.selectedPackageId,
    setSelectedPackageId,
    records: state.records,
    addRecord,
    claims: state.claims,
    fileClaim,
    bookings: state.bookings,
    addBooking,
    notifications: state.notifications,
    unreadCount,
    markAllNotificationsRead,
    abhaId: state.abhaId,
    linkAbhaId,
    opdWalletBalance: state.opdWalletBalance,
    toast,
    showToast,
    clearToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

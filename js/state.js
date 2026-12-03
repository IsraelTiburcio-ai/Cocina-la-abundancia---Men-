import { MENU_DATA } from '../menu-data.js?v=20261202-1';

export const STORAGE_KEY = 'cla_order_state_v3';
export const STORAGE_VERSION = 3;
export const STORAGE_TTL_MS = 24 * 60 * 60 * 1000;
const PRICING_REVISION = '2026-12-01';

export const DEFAULT_ORDER_META = {
  orderType: 'local',
};

export const state = {
  activeCategory: null,
  cartItems: [],
  customer: {
    name: '',
    address: '',
    betweenStreets: '',
    references: '',
    pickupTime: '',
    notes: '',
    location: null,
  },
  orderMeta: { ...DEFAULT_ORDER_META },
  ui: {
    sheetOpen: false,
    panel: 'menu',
  },
  config: {
    product: null,
    qty: 1,
  },
};

export function createItemId(productId) {
  if (window.crypto?.randomUUID) return `${productId}-${window.crypto.randomUUID()}`;
  return `${productId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function findProductById(productId) {
  return MENU_DATA.products.find((product) => product.id === productId) || null;
}

export function getProductPackagingAmount(productOrId) {
  const product = typeof productOrId === 'string' ? findProductById(productOrId) : productOrId;
  const packaging = MENU_DATA.pricing?.packaging || {};

  if (!product) return Number(packaging.amount || 0);
  if (Number.isFinite(Number(product.packagingAmount))) return Number(product.packagingAmount);

  const productAmount = packaging.productAmounts?.[product.id];
  if (Number.isFinite(Number(productAmount))) return Number(productAmount);

  const categoryAmount = packaging.categoryAmounts?.[product.categoryId];
  if (Number.isFinite(Number(categoryAmount))) return Number(categoryAmount);

  return Number(packaging.amount || 0);
}

export function normalizeCartItems() {
  state.cartItems = state.cartItems
    .map((item) => {
      const qty = Number(item.qty) || 1;
      const unitBase = Number(item.unitBase) || 0;
      const packagingAmount = Number.isFinite(Number(item.packagingAmount))
        ? Number(item.packagingAmount)
        : getProductPackagingAmount(item.productId);

      return {
        ...item,
        id: item.id || createItemId(item.productId || 'item'),
        qty,
        unitBase,
        packagingAmount,
        selectedModifiers: Array.isArray(item.selectedModifiers) ? item.selectedModifiers : [],
        lineSubtotal: unitBase * qty,
      };
    })
    .filter((item) => Number.isFinite(item.lineSubtotal));
}

export function persistState() {
  try {
    const payload = {
      version: STORAGE_VERSION,
      pricingRevision: PRICING_REVISION,
      expiresAt: Date.now() + STORAGE_TTL_MS,
      data: {
        cartItems: state.cartItems,
        customer: state.customer,
        orderMeta: state.orderMeta,
      },
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // localStorage may be full or unavailable; silently drop persistence
  }
}

export function restoreState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    const parsed = JSON.parse(raw);
    if (!parsed?.expiresAt || parsed.expiresAt < Date.now()) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    if (parsed.version !== STORAGE_VERSION) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    if (parsed.pricingRevision === PRICING_REVISION && Array.isArray(parsed.data?.cartItems)) {
      state.cartItems = parsed.data.cartItems;
    }
    if (parsed.data?.customer) state.customer = { ...state.customer, ...parsed.data.customer };
    if (parsed.data?.orderMeta) {
      state.orderMeta = {
        ...DEFAULT_ORDER_META,
        ...parsed.data.orderMeta,
      };
    }

    normalizeCartItems();
  } catch {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}

// Shared domain types for the storefront. When the WordPress plugin API is
// wired in, map its responses onto these shapes so components stay unchanged.

export interface ProductVariant {
  id: string;
  label: string;
  price: number | null;
  compareAt?: number | null;
  inStock?: boolean;
  stock?: number | null;
  image?: string;
  images?: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category?: string;
  description?: string;
  image?: string;
  badge?: string | null;
  active?: boolean;
  variants: ProductVariant[];
  defaultVariant?: number;
}

/** One group of vials added at the same unit price (pack discounts differ). */
export interface CartBatch {
  count: number;
  unitPrice: number;
}

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  name: string;
  slug: string;
  image?: string;
  variantLabel: string;
  unitPrice: number;
  maxStock: number | null;
  batches: CartBatch[];
  quantity: number;
  lineTotal: number;
  price: number;
  packSize: number;
  discountPercent: number;
}

export interface AddToCartOptions {
  packSize?: number;
}

export interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  hydrated: boolean;
  addItem: (
    product: Product,
    variant: ProductVariant,
    quantity?: number,
    options?: AddToCartOptions,
  ) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  subtotal: number;
  itemCount: number;
  remaining: number;
  freeShippingProgress: number;
  qualifiesForFreeShipping: boolean;
}

export interface PackOption {
  quantity: number;
  label: string;
  discountPercent: number;
}

export interface CoaResult {
  name: string;
  value: string;
  status: string;
}

export interface CoaRecord {
  demo: boolean;
  purity: number;
  lot: string;
  testDate: string;
  accession: string;
  laboratory: string;
  pdfUrl: string | null;
  results: CoaResult[];
}

/** Attributes of the Lordicon `<lord-icon>` web component. */
export interface LordIconAttributes {
  src?: string;
  trigger?: "hover" | "click" | "loop" | "loop-on-hover" | "morph" | "boomerang" | "in";
  delay?: string | number;
  colors?: string;
  state?: string;
  stroke?: string | number;
  target?: string;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "lord-icon": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> &
        LordIconAttributes;
    }
  }
}

// ---------------------------------------------------------------------------
// Accounts (src/lib/account-service.ts, AccountClient). Mirrors what the WordPress plugin will return.
// ---------------------------------------------------------------------------

export interface AccountUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
}

export interface AccountAddress {
  id: string;
  user_id: string;
  label: string;
  full_name: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

/** Line item stored as JSON in the `orders.items` column. */
export interface AccountOrderItem {
  name: string;
  slug?: string;
  productSlug?: string;
  variantId?: string;
  variant_id?: string;
  [key: string]: unknown;
}

export interface AccountOrder {
  id: string;
  user_id: string;
  order_number: string;
  status: string;
  total: number;
  items: AccountOrderItem[];
  created_at: string;
}

/** Everything the account page shows for the signed-in visitor. */
export interface AccountData {
  user: AccountUser | null;
  orders: AccountOrder[];
  addresses: AccountAddress[];
}

// Frontend-only account service.
//
// The storefront has no account backend yet: WordPress (through our headless
// plugin) will own users, sessions, orders and addresses. Until that is
// connected, this module keeps a demo account in the visitor's browser so the
// account pages can be shown and clicked through without anything crashing.
//
// To connect WordPress later, replace the bodies of `getAccount` and
// `accountRequest` with calls to the plugin's API. Keep the same signatures and
// the account UI will not need to change.

import type { AccountAddress, AccountData, AccountUser } from "@/types";

export type AccountAction =
  | "login"
  | "register"
  | "forgot"
  | "reset"
  | "logout"
  | "details"
  | "password"
  | "address-save"
  | "address-delete";

export interface AccountResponse {
  message?: string;
  user?: AccountUser;
}

const STORAGE_KEY = "ascend-demo-account-v1";

interface DemoStore {
  user: AccountUser | null;
  addresses: AccountAddress[];
}

const emptyStore = (): DemoStore => ({ user: null, addresses: [] });

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const text = (value: unknown, max = 250): string =>
  String(value ?? "").trim().slice(0, max);

function toUser(raw: Record<string, unknown>): AccountUser | null {
  const id = text(raw.id, 60);
  const email = text(raw.email, 254);
  if (!id || !email) return null;
  return {
    id,
    email,
    first_name: text(raw.first_name, 80),
    last_name: text(raw.last_name, 80),
    phone: text(raw.phone, 40),
  };
}

// Browser storage can be missing or blocked (private mode, SSR, strict
// privacy settings). Every read and write falls back instead of throwing.
function readStore(): DemoStore {
  try {
    const parsed: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? "null",
    );
    if (!isRecord(parsed)) return emptyStore();
    return {
      user: isRecord(parsed.user) ? toUser(parsed.user) : null,
      addresses: Array.isArray(parsed.addresses)
        ? (parsed.addresses as AccountAddress[])
        : [],
    };
  } catch {
    return emptyStore();
  }
}

function writeStore(store: DemoStore): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Storage unavailable: the demo simply won't remember the session.
  }
}

const validEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const validPassword = (value: unknown): boolean =>
  typeof value === "string" && value.length >= 8 && value.length <= 128;

const newId = (): string =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

function demoUser(email: string, first = "", last = ""): AccountUser {
  const name = email.split("@")[0] ?? "";
  return {
    id: newId(),
    email,
    first_name: first || name.charAt(0).toUpperCase() + name.slice(1),
    last_name: last,
    phone: "",
  };
}

/** Loads the signed-in account. Never throws; returns an empty account instead. */
export async function getAccount(): Promise<AccountData> {
  const { user, addresses } = readStore();
  return { user, orders: [], addresses: user ? addresses : [] };
}

/**
 * Runs an account action. Throws an Error with a readable message for
 * validation problems; the account UI shows that message to the visitor.
 */
export async function accountRequest(
  action: AccountAction,
  data: object,
): Promise<AccountResponse> {
  const body: Record<string, unknown> = isRecord(data) ? { ...data } : {};
  const store = readStore();

  switch (action) {
    case "register": {
      const email = text(body.email, 254).toLowerCase();
      const first = text(body.first_name, 80);
      const last = text(body.last_name, 80);
      if (!validEmail(email) || !first || !last || !validPassword(body.password)) {
        throw new Error(
          "Provide your name, a valid email and a password of 8–128 characters.",
        );
      }
      const user = demoUser(email, first, last);
      writeStore({ user, addresses: [] });
      return { user };
    }

    case "login": {
      const email = text(body.email, 254).toLowerCase();
      if (!validEmail(email) || !validPassword(body.password)) {
        throw new Error("Enter a valid email and a password of at least 8 characters.");
      }
      // Demo: any valid email and password signs in. Real checks come from WordPress.
      const user =
        store.user && store.user.email === email ? store.user : demoUser(email);
      writeStore({ user, addresses: store.user?.id === user.id ? store.addresses : [] });
      return { user };
    }

    case "forgot":
      return {
        message:
          "Password reset emails will be available once accounts are connected.",
      };

    case "reset":
      if (!validPassword(body.password)) {
        throw new Error("Password must contain 8–128 characters.");
      }
      return { message: "Password reset. You can now sign in." };

    case "logout":
      writeStore({ ...store, user: null });
      return {};
  }

  // Everything below needs a signed-in visitor.
  if (!store.user) throw new Error("Please sign in.");
  const user = store.user;

  switch (action) {
    case "details": {
      const first = text(body.first_name, 80);
      const last = text(body.last_name, 80);
      const email = text(body.email, 254).toLowerCase();
      if (!first || !last || !validEmail(email)) {
        throw new Error("Please provide a valid name and email.");
      }
      const updated: AccountUser = {
        ...user,
        first_name: first,
        last_name: last,
        email,
        phone: text(body.phone, 40),
      };
      writeStore({ ...store, user: updated });
      return { user: updated };
    }

    case "password":
      if (!validPassword(body.password)) {
        throw new Error("Password must contain 8–128 characters.");
      }
      return { message: "Password updated." };

    case "address-save": {
      const address: AccountAddress = {
        id: text(body.id, 60) || newId(),
        user_id: user.id,
        label: text(body.label, 60),
        full_name: text(body.full_name, 150),
        address1: text(body.address1),
        address2: text(body.address2),
        city: text(body.city, 100),
        state: text(body.state, 100),
        postal_code: text(body.postal_code, 20),
        country: text(body.country, 60) || "US",
      };
      const { label, full_name, address1, city, state, postal_code } = address;
      if (!label || !full_name || !address1 || !city || !state || !postal_code) {
        throw new Error("Fill in all required address fields.");
      }
      const exists = store.addresses.some((a) => a.id === address.id);
      writeStore({
        ...store,
        addresses: exists
          ? store.addresses.map((a) => (a.id === address.id ? address : a))
          : [address, ...store.addresses],
      });
      return {};
    }

    case "address-delete": {
      const id = text(body.id, 60);
      writeStore({ ...store, addresses: store.addresses.filter((a) => a.id !== id) });
      return {};
    }
  }
}

import type { Session, User } from "@supabase/supabase-js";
import { create } from "zustand";
import { supabase } from "@/lib/supabase";

interface AuthStore {
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  initialized: boolean;
  initialize: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (
    email: string,
    password: string,
    options?: { emailRedirectTo?: string },
  ) => Promise<{ error: string | null; needsEmailConfirmation: boolean }>;
  resendSignupEmail: (email: string, emailRedirectTo?: string) => Promise<{ error: string | null }>;
  sendPasswordResetEmail: (email: string, redirectTo?: string) => Promise<{ error: string | null }>;
  updatePassword: (newPassword: string) => Promise<{ error: string | null }>;
  exchangeCodeForSession: (code: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  setSession: (session: Session | null) => void;
}

let authSubscriptionRegistered = false;

export const useAuthStore = create<AuthStore>((set, get) => ({
  session: null,
  user: null,
  isAdmin: false,
  loading: false,
  initialized: false,
  initialize: async () => {
    if (get().initialized) {
      return;
    }

    set({ loading: true });
    const { data } = await supabase.auth.getSession();
    set({
      session: data.session,
      user: data.session?.user ?? null,
      isAdmin: Boolean((data.session?.user?.app_metadata as { role?: string } | undefined)?.role === "admin"),
      loading: false,
      initialized: true,
    });

    if (!authSubscriptionRegistered) {
      authSubscriptionRegistered = true;
      supabase.auth.onAuthStateChange((_event, session) => {
        set({
          session,
          user: session?.user ?? null,
          isAdmin: Boolean((session?.user?.app_metadata as { role?: string } | undefined)?.role === "admin"),
          loading: false,
          initialized: true,
        });
      });
    }
  },
  signIn: async (email, password) => {
    set({ loading: true });
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    set({ loading: false });
    return { error: error?.message ?? null };
  },
  signUp: async (email, password, options) => {
    set({ loading: true });
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: options?.emailRedirectTo ? { emailRedirectTo: options.emailRedirectTo } : undefined,
    });
    set({ loading: false });
    return { error: error?.message ?? null, needsEmailConfirmation: Boolean(data.user && !data.session) };
  },
  resendSignupEmail: async (email, emailRedirectTo) => {
    set({ loading: true });
    const { error } = await supabase.auth.resend({
      type: "signup",
      email,
      options: emailRedirectTo ? { emailRedirectTo } : undefined,
    });
    set({ loading: false });
    return { error: error?.message ?? null };
  },
  sendPasswordResetEmail: async (email, redirectTo) => {
    set({ loading: true });
    const { error } = await supabase.auth.resetPasswordForEmail(email, redirectTo ? { redirectTo } : undefined);
    set({ loading: false });
    return { error: error?.message ?? null };
  },
  updatePassword: async (newPassword) => {
    set({ loading: true });
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    set({ loading: false });
    return { error: error?.message ?? null };
  },
  exchangeCodeForSession: async (code) => {
    set({ loading: true });
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    set({ loading: false });
    return { error: error?.message ?? null };
  },
  signOut: async () => {
    set({ loading: true });
    await supabase.auth.signOut();
    set({ session: null, user: null, isAdmin: false, loading: false });
  },
  setSession: (session) =>
    set({
      session,
      user: session?.user ?? null,
      isAdmin: Boolean((session?.user?.app_metadata as { role?: string } | undefined)?.role === "admin"),
    }),
}));

"use client";

import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isAllowedAdminEmail } from "@/lib/admin";

type AuthContextType = {
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  isLoading: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function resolveIsAdmin(user: User | null) {
  if (!user || !isAllowedAdminEmail(user.email)) {
    return false;
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Failed to load admin profile:", error);
    return false;
  }

  return Boolean(data?.is_admin);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setIsLoading(false);
      return;
    }

    let subscription: { unsubscribe: () => void } | undefined;
    let cancelled = false;

    const syncAuth = async (nextSession: Session | null) => {
      const nextUser = nextSession?.user ?? null;
      const admin = await resolveIsAdmin(nextUser);

      if (cancelled) return;

      // Non-admin sessions are not kept for this admin-only app surface.
      if (nextUser && !admin) {
        await supabase.auth.signOut();
        setSession(null);
        setUser(null);
        setIsAdmin(false);
        setIsLoading(false);
        return;
      }

      setSession(nextSession);
      setUser(nextUser);
      setIsAdmin(admin);
      setIsLoading(false);
    };

    try {
      const {
        data: { subscription: authSubscription },
      } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        void syncAuth(nextSession);
      });
      subscription = authSubscription;

      supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
        void syncAuth(currentSession);
      });
    } catch (error) {
      console.error("Supabase auth init failed:", error);
      setIsLoading(false);
    }

    return () => {
      cancelled = true;
      subscription?.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    if (!isSupabaseConfigured()) {
      return;
    }
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
    setIsAdmin(false);
  };

  const value = {
    session,
    user,
    isAdmin,
    isLoading,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

"use client";

import { createContext, type ReactNode } from "react";

export const NavigationAuth = createContext<{
  isSignedIn: boolean | undefined;
  signOutButton: ReactNode;
} | null>(null);

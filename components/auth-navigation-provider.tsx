"use client";

import { SignOutButton, useAuth } from "@clerk/nextjs";
import type { ReactNode } from "react";
import { NavigationAuth } from "./auth-navigation-context";

const signOutButton = (
  <SignOutButton redirectUrl="/">
    <button type="button" className="navigationButton navSignOut">Sign Out</button>
  </SignOutButton>
);

export default function AuthNavigationProvider({ children }: { children: ReactNode }) {
  const { isSignedIn } = useAuth();

  return (
    <NavigationAuth value={{ isSignedIn, signOutButton }}>
      {children}
    </NavigationAuth>
  );
}

"use client";

import type { ReactNode } from "react";
import { useAuthBootstrap } from "./hooks";
import RegistrationGiftBanner from "./components/RegistrationGiftBanner";

export default function AuthSessionProvider({
  children,
}: {
  children: ReactNode;
}) {
  useAuthBootstrap();
  return (
    <>
      {children}
      <RegistrationGiftBanner />
    </>
  );
}

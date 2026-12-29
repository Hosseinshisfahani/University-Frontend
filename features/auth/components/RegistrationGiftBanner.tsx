"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogDescription,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useAuthStore } from "../store";

/** Remains mounted through the redirect after a successful registration. */
export default function RegistrationGiftBanner() {
  const gift = useAuthStore((s) => s.registrationGift);
  const setRegistrationGift = useAuthStore((s) => s.setRegistrationGift);

  if (!gift) return null;

  const amountTomans = new Intl.NumberFormat("fa-IR").format(
    Number(gift.amount) / 10,
  );

  return (
    <Dialog
      open
      onClose={() => setRegistrationGift(null)}
      className="relative z-[100]"
    >
      <DialogBackdrop className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
      <div className="fixed inset-0 overflow-y-auto p-4 sm:p-8" dir="rtl">
        <div className="flex min-h-full items-center justify-center">
          <DialogPanel className="w-full max-w-xl rounded-3xl border border-emerald-200 bg-background p-6 text-foreground shadow-2xl sm:p-9">
            <DialogTitle className="text-xl font-bold text-emerald-700 dark:text-emerald-300">
              هدیهٔ خوش‌آمدگویی شما
            </DialogTitle>
            <DialogDescription className="mt-3 rounded-xl bg-emerald-50 p-4 text-sm font-medium leading-7 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
              {amountTomans} تومان به کیف پول شما اضافه شد.
            </DialogDescription>
            <div className="mt-5 whitespace-pre-line text-sm leading-8 sm:text-base">
              {gift.message}
            </div>
            <button
              type="button"
              onClick={() => setRegistrationGift(null)}
              className="mt-7 w-full rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
            >
              سپاس، شروع کنیم
            </button>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}

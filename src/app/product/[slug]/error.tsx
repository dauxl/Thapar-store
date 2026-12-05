"use client";

import Link from "next/link";

export default function ProductError() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="font-display text-2xl font-bold">Something went wrong</p>
      <Link href="/shop" className="mt-4 inline-block text-sm font-semibold text-primary">
        Back to shop
      </Link>
    </div>
  );
}

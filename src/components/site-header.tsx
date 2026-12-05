"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import logo from "@/assets/thapar-logo.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop All" },
  { to: "/track-order", label: "Track Order" },
] as const;

export function SiteHeader() {
  const { count } = useCart();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-border bg-background/90 backdrop-blur">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:px-8">
          <Link href="/" className="flex min-w-0 items-center justify-self-start">
            <Image
              src={logo}
              priority
              alt="Thapar Institute of Engineering & Technology"
              className="h-6 w-auto sm:h-7 md:h-8"
            />
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                href={item.to}
                className={`text-sm font-semibold transition-colors hover:text-primary ${
                  pathname === item.to ? "text-primary" : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 justify-self-end">
            <Link
              href="/shop"
              aria-label="Search the store"
              className="grid h-10 w-10 place-items-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <Search className="h-[18px] w-[18px]" />
            </Link>
            <Link
              href="/cart"
              aria-label="Open cart"
              className="relative grid h-10 w-10 place-items-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

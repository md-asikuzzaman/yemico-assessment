"use client";

import { useState } from "react";
import {
  HandHeart,
  HeartPulse,
  ShieldCheck,
  User,
  Leaf,
  MapPin,
  PackageCheck,
  ChevronDown,
  BadgeCheck,
} from "lucide-react";
import ProductImageSlider from "./ProductImageSlider";

const productImages = [
  "/images/loquat-1.jpeg",
  "/images/loquat-2.jpeg",
  "/images/loquat-3.jpeg",
];

const footerItems = [
  {
    label: "Quality: 5 / 5",
    icon: Leaf,
  },
  {
    label: "Dhaka",
    icon: MapPin,
  },
  {
    label: "Package",
    icon: PackageCheck,
  },
];

const ProductCard = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <article className="relative w-full rounded-md bg-card-bg p-3 sm:p-4">
      {/* Header Wrapper */}
      <div className="relative z-20">
        {/* Card Header */}
        <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          {/* Header Left */}
          <div className="flex justify-start">
            <button
              type="button"
              onClick={() => setIsProfileOpen((prev) => !prev)}
              aria-expanded={isProfileOpen}
              className="flex items-center gap-1.5 text-foreground transition-opacity hover:opacity-70 cursor-pointer"
            >
              <User className="size-5 shrink-0" />

              <span className="hidden text-xs font-medium sm:block">
                Producer Profile
              </span>

              <ChevronDown
                className={`hidden size-3 transition-transform sm:block ${
                  isProfileOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {/* Header Center */}
          <div className="min-w-0 text-center">
            <h2 className="text-sm font-semibold text-foreground">Loquat</h2>

            <p className="whitespace-nowrap text-[10px] text-foreground/70 sm:text-xs">
              Min. Serving Qty: 1 KG
            </p>
          </div>

          {/* Header Right */}
          <div className="flex justify-end gap-1 sm:gap-3">
            <button
              type="button"
              aria-label="Producer support"
              className="relative flex size-8 shrink-0 items-center justify-center text-foreground transition-opacity hover:opacity-70 border rounded-sm cursor-pointer"
            >
              <HandHeart className="size-5" />

              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-white text-[10px] font-semibold text-red-500">
                2
              </span>
            </button>

            <button
              type="button"
              aria-label="Producer verification"
              className="flex size-8 shrink-0 items-center justify-center text-foreground transition-opacity hover:opacity-70 border rounded-sm cursor-pointer"
            >
              <ShieldCheck className="size-5" />
            </button>

            <button
              type="button"
              aria-label="Product health"
              className="flex size-8 shrink-0 items-center justify-center text-foreground transition-opacity hover:opacity-70 border rounded-sm cursor-pointer"
            >
              <HeartPulse className="size-5" />
            </button>
          </div>
        </header>

        {/* Producer Profile Dropdown */}
        {isProfileOpen && (
          <div className="absolute left-0 top-full mt-2 w-full rounded-md bg-white p-3 text-foreground shadow-lg">
            {/* Producer Details */}
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card-bg">
                <User className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-sm font-semibold">
                    Loquat Producer
                  </h3>

                  <BadgeCheck className="size-4 shrink-0 text-emerald-600" />
                </div>

                <p className="text-xs text-foreground/60">Verified Producer</p>
              </div>
            </div>

            {/* Producer Information */}
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-foreground/60">Location</p>

                <p className="mt-1 font-medium">Dhaka, Bangladesh</p>
              </div>

              <div>
                <p className="text-foreground/60">Minimum Order</p>

                <p className="mt-1 font-medium">1 KG</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Product Image Slider */}
      <main className="my-3">
        <ProductImageSlider images={productImages} productName="Loquat" />
      </main>

      {/* Card Footer */}
      <footer className="grid grid-cols-3 gap-2">
        {footerItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              type="button"
              className="flex min-w-0 items-center justify-center gap-1.5 rounded-md bg-white px-1.5 py-3 text-foreground transition-colors hover:bg-white/70 sm:gap-2 cursor-pointer"
            >
              <Icon className="size-4 shrink-0 sm:size-5" />

              <span className="text-[10px] font-medium leading-tight sm:text-xs">
                {item.label}
              </span>
            </button>
          );
        })}
      </footer>
    </article>
  );
};

export default ProductCard;

"use client"
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";

// function CreditCardIcon() {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
//       <rect x="3" y="5" width="18" height="14" rx="3" />
//       <path d="M3 10h18" />
//     </svg>
//   );
// }

// function WalletIcon() {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
//       <path d="M4 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
//       <path d="M16 11h4a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-4" />
//       <path d="M16 11V9a2 2 0 0 0-2-2H6" />
//     </svg>
//   );
// }

// function ReceiptIcon() {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
//       <path d="M7 3h10l3 3v15H7z" />
//       <path d="M10 7h6" />
//       <path d="M10 11h6" />
//       <path d="M10 15h4" />
//     </svg>
//   );
// }

// function GiftIcon() {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
//       <path d="M12 4c2.2 0 4 1.8 4 4 0 1.1-.4 2.1-1.1 2.9H9.1A4.9 4.9 0 0 1 8 8c0-2.2 1.8-4 4-4Z" />
//       <path d="M4 8h16" />
//       <path d="M12 12v8" />
//       <path d="M7 12h10v8H7z" />
//     </svg>
//   );
// }

// function LandmarkIcon() {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
//       <path d="M4 20V8l8-4 8 4v12" />
//       <path d="M8 20v-6h8v6" />
//       <path d="M10 10h4" />
//     </svg>
//   );
// }

// function GlobeIcon() {
//   return (
//     <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8">
//       <circle cx="12" cy="12" r="9" />
//       <path d="M3 12h18" />
//       <path d="M12 3c2.5 2.8 3.8 6.4 3.8 9S14.5 18.2 12 21c-2.5-2.8-3.8-6.4-3.8-9S9.5 5.8 12 3Z" />
//     </svg>
//   );
// }

function ChevronDownIcon() {
  return (
    <Image
    src="/icons/caret-down.svg"
    alt="Chevron Down Icon"
    width={16}
    height={16} />
  );
}

import type { ReactElement } from "react";

type MegaMenuItem = {
  title: string;
  description: string;
  icon: string;
  color: string;
};

type NavLink = {
  label: string;
  href: string;
  megaMenu?: MegaMenuItem[];
};

const links: NavLink[] = [
  {
    label: "Products",
    href: "#",
    megaMenu: [

// Blog

// Get the latest news, articles, and updates from Cardtonic.


// Rate Calculator

// Check how much you get for your gift cards.


// Upskill

// MacBooks giveaway contest for tech enthusiasts.


// #CTGivesBack

// Learn about our community give-back initiatives.


// Get In Touch

// Reach out to us or follow us on social media.


      {
        title: "Virtual Dollar Card",
        description: "Shop online, pay for services, or make international purchases.",
        icon: "virtual",
        color: "bg-orange-500",
      },
      {
        title: "Sell Gift Cards",
        description: "Exchange unused gift cards for cash at amazing rates.",
        icon: "sellCards",
        color: "bg-green-600",
      },
      {
        title: "Bill Payment",
        description: "Buy airtime, data, and pay utilities in 100+ countries.",
        icon: "bill",
        color: "bg-violet-600",
      },
      {
        title: "Buy Gift Cards",
        description: "Buy over 14,000+ local and international gift cards.",
        icon: "buyCard",
        color: "bg-blue-600",
      },
      {
        title: "Virtual Bank Account",
        description: "Open a Naira bank account for easy transactions.",
        icon: "virtualBank",
        color: "bg-lime-600",
      },
      {
        title: "Universal eSIM",
        description: "Buy local and international eSIM with local payment methods.",
        icon: "esim",
        color: "bg-orange-400",
      },
    ],
  },
  {
    label: "Resources",
    href: "#",
    megaMenu: [
      {
        title: "Developer API",
        description: "Integrate gift card services into your platform.",
        icon: "developer",
        color: "bg-sky-600",
      },
      {
        title: "Blog",
        description: "Get the latest news, articles, and updates from Cardtonic.",
        icon: "blog",
        color: "bg-rose-500",
      },
      {
        title: "Rate Calculator",
        description: "Check how much you get for your gift cards.",
        icon: "rateCalculator",
        color: "bg-fuchsia-600",
      },
      {
        title: "Upskill",
        description: "MacBooks giveaway contest for tech enthusiasts.",
        icon: "upskill",
        color: "bg-indigo-600",
      },
      {
        title: "#CTGivesBack",
        description: "Learn about our community give-back initiatives.",
        icon: "giveBack",
        color: "bg-amber-600",
      },
      {
        title: "Get In Touch",
        description: "Reach out to us or follow us on social media.",
        icon: "getInTouch",
        color: "bg-emerald-600",
      },
    ],
  },
  {
    label: "Just Gadjets",
    href: "#"
  }
];

export function Navbar() {
  const [activeMenu, setActiveMenu] = useState<NavLink | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = (link: NavLink) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }

    if (link.megaMenu) {
      setActiveMenu(link);
      setIsOpen(true);
    } else {
      setActiveMenu(null);
      setIsOpen(false);
    }
  };

  const closeMenu = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }

    closeTimer.current = setTimeout(() => {
      setIsOpen(false);
      setActiveMenu(null);
    }, 150);
  };

  const keepMenuOpen = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }
  };

  return (
    <header className="relative mx-auto flex max-h-20 items-center justify-between  primary-color px-30 py-4.5 text-white">
      <Link href="/" className="text-lg font-semibold tracking-tight text-white">
        <Image
          src="/cardtonic_full_logo_white.svg"
          alt="Upskill Logo"
          width={150}
          height={28}
        />
      </Link>

      <nav
        className="hidden w-[677px] h-[22px] items-center justify-center gap-8 text-white text-sm font-normal text-[16px] md:flex"
        onMouseLeave={closeMenu}
      >
        {links.map((link) => {
          const hasMegaMenu = Boolean(link.megaMenu?.length);
          const isActive = activeMenu?.label === link.label && isOpen;

          return (
            <Link
              key={link.label}
              href={link.href}
              className="inline-flex items-center gap-1 py-6 transition hover:text-white"
              onMouseEnter={() => openMenu(link)}
              onMouseLeave={hasMegaMenu ? closeMenu : undefined}
            >
              <span>{link.label}</span>
              {hasMegaMenu ? (
                <span className={`flex items-center transition duration-200 ${isActive ? "rotate-180" : ""}`}>
                  <ChevronDownIcon />
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      {isOpen && activeMenu?.megaMenu ? (
        <div
          className="absolute left-1/2 top-full z-50  max-w-[752px] h-[417px] -translate-x-1/2 rounded-[40px] border border-slate-200 bg-white p-6 text-slate-800 shadow-[0_30px_80px_rgba(0,0,0,0.18)]"
          onMouseEnter={keepMenuOpen}
          onMouseLeave={closeMenu}
        >
          <div className="grid grid-cols-2 gap-6 w-[700px] h-[365px]">
            {activeMenu.megaMenu.map((item) => {
              const Icon = item.icon;

              return (
                <Link href="#" key={item.title} className="flex items-start gap-4 rounded-[16px] p-4 w-[338px] h-[106px]">
                  <Image
                    src={`/icons/${item.icon}.svg`}
                    alt={item.title}
                    width={40}
                    height={40}
                  />

                  <div className="flex w-[250px] font-eina flex-col gap-1">
                    <h3 className="text-[16px] font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-slate-500">{item.description}</p>
                  </div> 
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}

      <button
        className="rounded-[8px] px-5.5 w-43.75
         flex items-center md:tracking-wide justify-center 
         h-11 py-3.5 bg-white font-semibold text-[#012646]
          md:text-[16px] text-[14px] cursor-pointer transition"
      >
        Apply for Upskill
      </button>
      
    </header>
  );
}

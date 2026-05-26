import { useState } from "react";

import { Link, useRouterState } from "@tanstack/react-router";

import {
  LogIn,
  UserPlus,
  Menu,
  X,
} from "lucide-react";

import logo from "@/assets/misfar-logo.webp";

const nav = [
  { label: "Home", href: "/" },
  { label: "Fleet", href: "/fleet" },
  { label: "Services", href: "/services" },
  { label: "Tourism", href: "/tourism" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex items-center justify-center lg:hidden"
            >
              <Menu className="h-7 w-7 text-gold" />
            </button>

            {/* LOGO */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src={logo}
                alt="Misfar Rent A Car"
                className="h-12 w-auto"
              />
            </Link>
          </div>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`relative text-[15px] font-poppins font-medium tracking-wide transition-colors ${
                  pathname === item.href
                    ? "text-gold"
                    : "text-foreground hover:text-gold"
                }`}
              >
                {item.label}

                {pathname === item.href && (
                  <span className="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 bg-gold" />
                )}
              </Link>
            ))}
          </nav>

          {/* RIGHT BUTTONS */}
          <div className="hidden items-center gap-3 sm:flex">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-[15px] font-poppins font-medium transition-colors hover:border-gold hover:text-gold"
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>

            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-[15px] font-poppins font-medium text-primary-foreground shadow-sm transition-colors hover:bg-gold-deep"
            >
              <UserPlus className="h-4 w-4" />
              Sign Up
            </Link>
          </div>

        </div>
      </header>

      {/* MOBILE SIDEBAR */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black/70 lg:hidden">

          <div className="absolute left-0 top-0 h-full w-[280px] border-r border-border bg-background p-6 shadow-2xl">

            {/* TOP */}
            <div className="mb-10 flex items-center justify-between">
              <img
                src={logo}
                alt="Misfar"
                className="h-10 w-auto"
              />

              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="h-7 w-7 text-gold" />
              </button>
            </div>

            {/* NAVIGATION */}
            <nav className="flex flex-col gap-6">
              {nav.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-poppins font-medium transition-colors ${
                    pathname === item.href
                      ? "text-gold"
                      : "text-foreground hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-col gap-4">

              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-md border border-border px-4 py-3 font-poppins font-medium"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Link>

              <Link
                to="/signup"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-md bg-gold px-4 py-3 font-poppins font-medium text-primary-foreground"
              >
                <UserPlus className="h-4 w-4" />
                Sign Up
              </Link>

            </div>

          </div>
        </div>
      )}
    </>
  );
}
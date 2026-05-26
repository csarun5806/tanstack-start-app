import { Link } from "@tanstack/react-router";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
} from "lucide-react";

import ctaBmw from "@/assets/cta-bmw.jpg";

export default function Signup() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <section className="relative flex min-h-[100vh] items-center justify-center overflow-hidden px-4 py-20">

        {/* BACKGROUND */}
        <img
          src={ctaBmw}
          alt="Luxury Signup"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/80" />

        {/* SIGNUP CARD */}
        <div className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-background/95 p-8 shadow-2xl backdrop-blur">

          <div className="text-center">
            <p className="font-poppins uppercase tracking-[5px] text-gold">
              Join Misfar
            </p>

            <h1 className="mt-4 font-cinzel text-4xl font-bold">
              CREATE ACCOUNT
            </h1>

            <p className="mt-3 font-poppins text-muted-foreground">
              Create your luxury travel account today
            </p>
          </div>

          <form className="mt-10 space-y-5">

            {/* NAME */}
            <div>
              <label className="mb-2 block font-poppins text-sm">
                Full Name
              </label>

              <div className="flex items-center rounded-md border border-border bg-background px-4">
                <User className="h-5 w-5 text-gold" />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full bg-transparent px-3 py-3 outline-none"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="mb-2 block font-poppins text-sm">
                Email Address
              </label>

              <div className="flex items-center rounded-md border border-border bg-background px-4">
                <Mail className="h-5 w-5 text-gold" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-3 py-3 outline-none"
                />
              </div>
            </div>

            {/* PHONE */}
            <div>
              <label className="mb-2 block font-poppins text-sm">
                Phone Number
              </label>

              <div className="flex items-center rounded-md border border-border bg-background px-4">
                <Phone className="h-5 w-5 text-gold" />

                <input
                  type="text"
                  placeholder="Enter your phone number"
                  className="w-full bg-transparent px-3 py-3 outline-none"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block font-poppins text-sm">
                Password
              </label>

              <div className="flex items-center rounded-md border border-border bg-background px-4">
                <Lock className="h-5 w-5 text-gold" />

                <input
                  type="password"
                  placeholder="Create password"
                  className="w-full bg-transparent px-3 py-3 outline-none"
                />
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="mb-2 block font-poppins text-sm">
                Confirm Password
              </label>

              <div className="flex items-center rounded-md border border-border bg-background px-4">
                <Lock className="h-5 w-5 text-gold" />

                <input
                  type="password"
                  placeholder="Confirm password"
                  className="w-full bg-transparent px-3 py-3 outline-none"
                />
              </div>
            </div>

            {/* TERMS */}
            <label className="flex items-start gap-2 text-sm font-poppins text-muted-foreground">
              <input type="checkbox" className="mt-1" />

              I agree to the Terms & Conditions and Privacy Policy
            </label>

            {/* BUTTON */}
            <button className="flex w-full items-center justify-center gap-2 rounded-md bg-gold py-3 font-poppins font-medium uppercase tracking-wider text-primary-foreground transition hover:bg-gold-deep">
              Create Account
              <ArrowRight className="h-5 w-5" />
            </button>

          </form>

          {/* LOGIN */}
          <p className="mt-8 text-center font-poppins text-muted-foreground">
            Already have an account?{" "}

            <Link
              to="/login"
              className="font-medium text-gold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </section>

      <Footer />
    </div>
  );
}
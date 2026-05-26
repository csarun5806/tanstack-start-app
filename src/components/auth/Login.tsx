import { Link } from "@tanstack/react-router";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";

import ctaBmw from "@/assets/cta-bmw.jpg";

export default function Login() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4 py-20">

        {/* BACKGROUND */}
        <img
          src={ctaBmw}
          alt="Luxury Login"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/80" />

        {/* LOGIN CARD */}
        <div className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-background/95 p-8 shadow-2xl backdrop-blur">

          <div className="text-center">
            <p className="font-poppins uppercase tracking-[5px] text-gold">
              Welcome Back
            </p>

            <h1 className="mt-4 font-cinzel text-4xl font-bold">
              LOGIN
            </h1>

            <p className="mt-3 font-poppins text-muted-foreground">
              Access your Misfar luxury account
            </p>
          </div>

          <form className="mt-10 space-y-5">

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

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block font-poppins text-sm">
                Password
              </label>

              <div className="flex items-center rounded-md border border-border bg-background px-4">
                <Lock className="h-5 w-5 text-gold" />

                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full bg-transparent px-3 py-3 outline-none"
                />
              </div>
            </div>

            {/* REMEMBER */}
            <div className="flex items-center justify-between">

              <label className="flex items-center gap-2 text-sm font-poppins">
                <input type="checkbox" />
                Remember Me
              </label>

              <a
                href="#"
                className="text-sm font-poppins text-gold hover:underline"
              >
                Forgot Password?
              </a>

            </div>

            {/* BUTTON */}
            <button className="flex w-full items-center justify-center gap-2 rounded-md bg-gold py-3 font-poppins font-medium uppercase tracking-wider text-primary-foreground transition hover:bg-gold-deep">
              Login
              <ArrowRight className="h-5 w-5" />
            </button>

          </form>

          {/* SIGNUP */}
          <p className="mt-8 text-center font-poppins text-muted-foreground">
            Don’t have an account?{" "}

            <Link
              to="/signup"
              className="font-medium text-gold hover:underline"
            >
              Create Account
            </Link>
          </p>

        </div>
      </section>

      <Footer />
    </div>
  );
}
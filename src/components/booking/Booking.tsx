import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Calendar,
  MapPin,
  Car,
  CreditCard,
  ShieldCheck,
} from "lucide-react";

export default function Bookings() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border bg-secondary/30 py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="font-poppins text-sm uppercase tracking-[4px] text-gold">
            Premium Booking
          </p>

          <h1 className="mt-4 font-cinzel text-5xl font-bold md:text-6xl">
            BOOK YOUR
            <span className="text-gold"> LUXURY RIDE</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-poppins text-muted-foreground">
            Reserve premium vehicles for business trips, tourism,
            airport transfers, and luxury travel experiences across Oman.
          </p>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">

            {/* LEFT SIDE */}
            <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
              <h2 className="font-cinzel text-3xl font-semibold">
                Booking Details
              </h2>

              <div className="mt-8 grid gap-6 md:grid-cols-2">

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-poppins text-muted-foreground">
                    <MapPin className="h-4 w-4 text-gold" />
                    Pickup Location
                  </label>

                  <select className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-gold">
                    <option>Muscat Airport</option>
                    <option>Muscat City</option>
                    <option>Salalah</option>
                    <option>Sohar</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-poppins text-muted-foreground">
                    <Car className="h-4 w-4 text-gold" />
                    Select Vehicle
                  </label>

                  <select className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-gold">
                    <option>Rolls Royce Ghost</option>
                    <option>Lamborghini Urus</option>
                    <option>Mercedes S-Class</option>
                    <option>BMW 7 Series</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-poppins text-muted-foreground">
                    <Calendar className="h-4 w-4 text-gold" />
                    Pickup Date
                  </label>

                  <input
                    type="date"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-poppins text-muted-foreground">
                    <Calendar className="h-4 w-4 text-gold" />
                    Return Date
                  </label>

                  <input
                    type="date"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-poppins text-muted-foreground">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-poppins text-muted-foreground">
                    Phone Number
                  </label>

                  <input
                    type="text"
                    placeholder="+968 XXXXXXXX"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-gold"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-poppins text-muted-foreground">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-gold"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-poppins text-muted-foreground">
                    Additional Notes
                  </label>

                  <textarea
                    rows={5}
                    placeholder="Any special requests..."
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div class="mt-8 flex justify-center">
  <button class="rounded-lg bg-gold px-8 py-3 font-poppins text-sm font-semibold uppercase tracking-[2px] text-primary-foreground transition-all hover:bg-gold-deep">
    Confirm Booking
  </button>
</div>
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-6">

              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-cinzel text-2xl font-semibold">
                  Booking Summary
                </h3>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="text-muted-foreground">
                      Vehicle
                    </span>

                    <span className="font-medium">
                      Rolls Royce Ghost
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="text-muted-foreground">
                      Rental
                    </span>

                    <span className="font-medium">
                      3 Days
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="text-muted-foreground">
                      Pickup
                    </span>

                    <span className="font-medium">
                      Muscat Airport
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-lg font-semibold">
                    <span>Total</span>

                    <span className="text-gold">
                      OMR 750
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="mt-1 h-10 w-10 text-gold" />

                  <div>
                    <h4 className="font-playfair text-xl font-semibold">
                      Safe & Secure
                    </h4>

                    <p className="mt-2 text-sm font-poppins text-muted-foreground">
                      Fully insured premium vehicles with 24/7 support.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-start gap-4">
                  <CreditCard className="mt-1 h-10 w-10 text-gold" />

                  <div>
                    <h4 className="font-playfair text-xl font-semibold">
                      Flexible Payments
                    </h4>

                    <p className="mt-2 text-sm font-poppins text-muted-foreground">
                      Secure online payments and cash payment availability.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
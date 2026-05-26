import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  MapPin,
  Clock,
  Star,
  CheckCircle2,
  Camera,
  Plane,
  Shield,
} from "lucide-react";

import tourMuscat from "@/assets/tour-muscat.jpg";
import tourWahiba from "@/assets/tour-wahiba.jpg";
import tourJebel from "@/assets/tour-jebel.jpg";
import tourSalalah from "@/assets/tour-salalah.jpg";
import heroCar from "@/assets/hero-car.jpg";

const destinations = [
  {
    title: "Muscat",
    desc: "Explore the capital city of Oman with luxury experiences.",
    image: tourMuscat,
  },
  {
    title: "Wahiba Sands",
    desc: "Experience golden desert adventures and luxury camps.",
    image: tourWahiba,
  },
  {
    title: "Jebel Akhdar",
    desc: "Discover mountain beauty and cool climate escapes.",
    image: tourJebel,
  },
  {
    title: "Salalah",
    desc: "Enjoy waterfalls, greenery, and coastal beauty.",
    image: tourSalalah,
  },
];

const packages = [
  {
    title: "Muscat Luxury Tour",
    duration: "1 Day",
    price: "OMR 90",
    includes: ["Luxury SUV", "Tour Guide", "Pickup & Drop"],
  },
  {
    title: "Desert Adventure",
    duration: "2 Days / 1 Night",
    price: "OMR 140",
    includes: ["Luxury Camp", "Dinner", "4x4 Ride"],
  },
  {
    title: "Mountain Escape",
    duration: "2 Days",
    price: "OMR 120",
    includes: ["Hotel Stay", "Breakfast", "Mountain Tour"],
  },
];

const gallery = [
  tourMuscat,
  tourWahiba,
  tourJebel,
  tourSalalah,
  heroCar,
  tourMuscat,
];

export default function Tourism() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO */}
      <section className="relative h-[75vh] overflow-hidden">
        <img
          src={heroCar}
          alt="Oman Tourism"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative container mx-auto flex h-full items-center px-4">
          <div className="max-w-3xl">
            <h1 className="font-cinzel text-5xl font-bold leading-tight text-white md:text-7xl">
              EXPLORE THE BEAUTY OF OMAN
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-gray-300">
              Luxury tourism experiences across Muscat, deserts, mountains,
              and beaches with Misfar Premium Rentals.
            </p>

            <button className="mt-8 rounded-md bg-gold px-8 py-4 font-poppins text-sm font-medium uppercase tracking-widest text-black transition hover:bg-gold-deep">
              Discover Tours
            </button>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-cinzel text-5xl font-semibold">
              Popular Destinations
            </h2>

            <p className="mt-4 text-muted-foreground">
              Discover the most luxurious tourism locations in Oman.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {destinations.map((place) => (
              <div
                key={place.title}
                className="group overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-gold">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm uppercase tracking-wider">
                      Oman
                    </span>
                  </div>

                  <h3 className="mt-3 font-playfair text-2xl font-semibold">
                    {place.title}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {place.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOUR PACKAGES */}
      <section className="bg-secondary/40 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-cinzel text-5xl font-semibold">
              Tour Packages
            </h2>

            <p className="mt-4 text-muted-foreground">
              Exclusive Oman tourism packages with luxury comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.title}
                className="rounded-xl border border-border bg-card p-8"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-playfair text-3xl font-semibold">
                    {pkg.title}
                  </h3>

                  <div className="text-right">
                    <div className="font-cinzel text-2xl font-bold text-gold">
                      {pkg.price}
                    </div>

                    <div className="text-xs text-muted-foreground">
                      Per Package
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 text-gold" />
                  {pkg.duration}
                </div>

                <div className="mt-6 space-y-3">
                  {pkg.includes.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2 className="h-5 w-5 text-gold" />

                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <button className="mt-8 w-full rounded-md bg-gold py-3 font-poppins text-sm font-medium uppercase tracking-widest text-black transition hover:bg-gold-deep">
                  Book Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY TRAVEL WITH MISFAR */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-cinzel text-5xl font-semibold">
              Why Travel With Misfar
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-8 text-center">
              <Plane className="mx-auto h-12 w-12 text-gold" />

              <h3 className="mt-5 font-playfair text-2xl font-semibold">
                Premium Travel
              </h3>

              <p className="mt-3 text-muted-foreground">
                Luxury transportation and elite travel experiences.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-8 text-center">
              <Shield className="mx-auto h-12 w-12 text-gold" />

              <h3 className="mt-5 font-playfair text-2xl font-semibold">
                Safe & Trusted
              </h3>

              <p className="mt-3 text-muted-foreground">
                Professional guides and safe tourism services.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-8 text-center">
              <Star className="mx-auto h-12 w-12 text-gold" />

              <h3 className="mt-5 font-playfair text-2xl font-semibold">
                VIP Experience
              </h3>

              <p className="mt-3 text-muted-foreground">
                Personalized luxury tourism packages across Oman.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-cinzel text-5xl font-semibold">
              Tourism Gallery
            </h2>

            <p className="mt-4 text-muted-foreground">
              Luxury tourism moments captured across Oman.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.map((img, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-xl"
              >
                <img
                  src={img}
                  alt="Gallery"
                  className="aspect-square h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
                  <Camera className="h-10 w-10 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <h2 className="font-cinzel text-5xl font-semibold">
              Book Your Oman Experience
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              Experience the finest tourism destinations in Oman with
              luxury transportation and premium services from Misfar.
            </p>

            <button className="mt-8 rounded-md bg-gold px-10 py-4 font-poppins text-sm font-medium uppercase tracking-widest text-black transition hover:bg-gold-deep">
              Start Your Journey
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
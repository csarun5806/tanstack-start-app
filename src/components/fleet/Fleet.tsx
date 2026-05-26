import { Link } from "@tanstack/react-router";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Users,
  Fuel,
  Settings2,
  ArrowRight,
  Search,
  SlidersHorizontal,
  Star,
  Car,
} from "lucide-react";

import logo from "@/assets/misfar-logo.webp";

import carRolls from "@/assets/car-rolls.jpg";
import carLambo from "@/assets/car-lambo.jpg";
import carMerc from "@/assets/car-merc.jpg";
import heroCar from "@/assets/hero-car.jpg";

const fleetCars = [
  {
    brand: "Rolls-Royce",
    name: "Ghost Black Badge",
    price: "OMR 250",
    rating: "4.9",
    category: "Luxury Sedan",
    img: carRolls,
  },
  {
    brand: "Lamborghini",
    name: "Urus SUV",
    price: "OMR 200",
    rating: "4.8",
    category: "Luxury SUV",
    img: carLambo,
  },
  {
    brand: "Mercedes-Benz",
    name: "S-Class 2024",
    price: "OMR 180",
    rating: "4.7",
    category: "Executive Sedan",
    img: carMerc,
  },
  {
    brand: "Rolls-Royce",
    name: "Cullinan",
    price: "OMR 320",
    rating: "5.0",
    category: "Ultra Luxury SUV",
    img: carRolls,
  },
  {
    brand: "Mercedes-Benz",
    name: "G63 AMG",
    price: "OMR 220",
    rating: "4.8",
    category: "Premium SUV",
    img: carMerc,
  },
  {
    brand: "Lamborghini",
    name: "Huracan EVO",
    price: "OMR 350",
    rating: "5.0",
    category: "Supercar",
    img: carLambo,
  },
];

export function Fleet() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <FleetHero />
      <FleetFilters />
      <FleetGrid />
      <LuxuryBanner />
      <Footer />
    </div>
  );
}


function FleetHero() {
  return (
    <section className="relative h-[55vh] min-h-[420px] overflow-hidden">
      <img
        src={heroCar}
        alt="Luxury Fleet"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative container mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm text-gold backdrop-blur">
          <Car className="h-4 w-4" />
          Premium Collection
        </div>

        <h1 className="mt-6 font-cinzel text-5xl font-bold tracking-wide text-white md:text-7xl">
          OUR LUXURY
          <span className="block text-gold">FLEET</span>
        </h1>

        <p className="mt-5 max-w-2xl text-lg font-poppins text-white/80">
          Discover world-class luxury vehicles crafted for unforgettable
          experiences across Oman.
        </p>
      </div>
    </section>
  );
}

function FleetFilters() {
  return (
    <section className="border-b border-border bg-card py-6">
      <div className="container mx-auto flex flex-col gap-4 px-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 items-center gap-3 rounded-lg border border-border bg-background px-4 py-3">
          <Search className="h-5 w-5 text-muted-foreground" />

          <input
            type="text"
            placeholder="Search luxury cars..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          {["All", "SUV", "Sedan", "Sports", "Luxury"].map((item) => (
            <button
              key={item}
              className={`rounded-md border px-5 py-2.5 text-sm font-medium transition-colors ${
                item === "All"
                  ? "border-gold bg-gold text-primary-foreground"
                  : "border-border hover:border-gold hover:text-gold"
              }`}
            >
              {item}
            </button>
          ))}

          <button className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium hover:border-gold hover:text-gold">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
        </div>
      </div>
    </section>
  );
}

function FleetGrid() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-cinzel text-4xl font-semibold">
              Featured Vehicles
            </h2>

            <p className="mt-2 text-muted-foreground">
              Handpicked premium cars for elite experiences.
            </p>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <button className="rounded-full border border-border p-3 hover:border-gold hover:text-gold">
              ←
            </button>

            <button className="rounded-full border border-border p-3 hover:border-gold hover:text-gold">
              →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {fleetCars.map((car) => (
            <article
              key={car.name}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-2xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={car.img}
                  alt={car.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs text-white backdrop-blur">
                  {car.category}
                </div>

                <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-xs font-medium text-primary-foreground">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {car.rating}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gold">
                      {car.brand}
                    </div>

                    <h3 className="mt-1 font-playfair text-3xl font-semibold">
                      {car.name}
                    </h3>
                  </div>

                  <div className="text-right">
                    <div className="font-cinzel text-2xl font-bold text-gold">
                      {car.price}
                    </div>

                    <div className="text-xs text-muted-foreground">
                      / Day
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-5 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    4 Seats
                  </span>

                  <span className="inline-flex items-center gap-1">
                    <Fuel className="h-4 w-4" />
                    Petrol
                  </span>

                  <span className="inline-flex items-center gap-1">
                    <Settings2 className="h-4 w-4" />
                    Auto
                  </span>
                </div>

                <div className="mt-6 flex gap-3">
                  <button className="flex-1 rounded-md border border-border py-3 text-sm font-medium hover:border-gold hover:text-gold transition-colors">
                    Details
                  </button>

                  <button className="flex-1 rounded-md bg-gold py-3 text-sm font-medium text-primary-foreground hover:bg-gold-deep transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LuxuryBanner() {
  return (
    <section className="pb-16">
      <div className="container mx-auto px-4">
        <div className="overflow-hidden rounded-3xl border border-border bg-gradient-to-r from-black via-zinc-900 to-black">
          <div className="grid items-center gap-10 px-8 py-14 md:grid-cols-2 md:px-14">
            <div>
              <div className="text-sm uppercase tracking-[0.3em] text-gold">
                Elite Experience
              </div>

              <h2 className="mt-4 font-cinzel text-4xl font-bold text-white md:text-5xl">
                Experience The Finest Luxury Cars In Oman
              </h2>

              <p className="mt-5 text-white/70">
                Premium comfort, unmatched elegance, and unforgettable driving
                experiences await you with MISFAR.
              </p>

              <button className="mt-7 inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3 text-sm font-medium text-primary-foreground hover:bg-gold-deep transition-colors">
                Explore Premium Collection
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="relative">
              <img
                src={carLambo}
                alt="Luxury Car"
                className="rounded-2xl object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



export default Fleet;
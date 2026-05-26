import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  Car,
  PlaneTakeoff,
  UserCog,
  Map,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import heroCar from "@/assets/hero-car.jpg";
import ctaBmw from "@/assets/cta-bmw.jpg";

import tourMuscat from "@/assets/tour-muscat.jpg";
import tourWahiba from "@/assets/tour-wahiba.jpg";
import tourJebel from "@/assets/tour-jebel.jpg";

const services = [
  {
    icon: Car,
    title: "Luxury Car Rental",
    desc: "Drive premium luxury vehicles across Oman with flexible rental plans.",
  },
  {
    icon: PlaneTakeoff,
    title: "Airport Pickup",
    desc: "Luxury airport transfer service with punctual professional drivers.",
  },
  {
    icon: UserCog,
    title: "Chauffeur Service",
    desc: "Professional chauffeur services for business and leisure travel.",
  },
  {
    icon: Map,
    title: "Tourism Packages",
    desc: "Exclusive Oman tour experiences with luxury comfort.",
  },
];

const tourism = [
  {
    title: "Muscat City Tour",
    image: tourMuscat,
    duration: "1 Day Tour",
  },
  {
    title: "Wahiba Desert Safari",
    image: tourWahiba,
    duration: "2 Days / 1 Night",
  },
  {
    title: "Jebel Akhdar Adventure",
    image: tourJebel,
    duration: "Weekend Tour",
  },
];

const features = [
  "Premium luxury fleet",
  "Professional chauffeurs",
  "Luxury tourism packages",
  "24/7 customer support",
  "Affordable pricing",
  "Fast online booking",
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="relative h-[60vh] min-h-[500px]">
          <img
            src={heroCar}
            alt="Services Hero"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/70" />

          <div className="container relative mx-auto flex h-full items-center px-4">
            <div className="max-w-3xl">
              <p className="mb-4 font-poppins uppercase tracking-[4px] text-gold">
                Premium Luxury Experience
              </p>

              <h1 className="font-cinzel text-5xl font-bold text-white md:text-7xl">
                OUR SERVICES
              </h1>

              <p className="mt-6 max-w-2xl text-lg font-poppins text-gray-300">
                Experience luxury car rentals and unforgettable tourism
                adventures across Oman.
              </p>

              <button className="mt-8 inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3 font-poppins font-medium text-primary-foreground transition hover:bg-gold-deep">
                Book Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="font-poppins uppercase tracking-[4px] text-gold">
              What We Offer
            </p>

            <h2 className="mt-3 font-cinzel text-4xl font-semibold md:text-5xl">
              LUXURY SERVICES
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-xl border border-border bg-card p-8 text-center transition-all hover:border-gold hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 text-gold transition-all group-hover:bg-gold group-hover:text-primary-foreground">
                  <service.icon className="h-8 w-8" />
                </div>

                <h3 className="mt-6 font-playfair text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-3 font-poppins text-muted-foreground">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOURISM PACKAGES */}
      <section className="bg-secondary/40 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="font-poppins uppercase tracking-[4px] text-gold">
              Explore Oman
            </p>

            <h2 className="mt-3 font-cinzel text-4xl font-semibold md:text-5xl">
              TOURISM PACKAGES
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {tourism.map((tour) => (
              <div
                key={tour.title}
                className="group overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <div className="text-sm uppercase tracking-wider text-gold">
                    {tour.duration}
                  </div>

                  <h3 className="mt-2 font-playfair text-2xl font-semibold">
                    {tour.title}
                  </h3>

                  <button className="mt-5 w-full rounded-md bg-gold py-3 font-poppins font-medium text-primary-foreground transition hover:bg-gold-deep">
                    Explore Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 lg:grid-cols-2">
          <div>
            <p className="font-poppins uppercase tracking-[4px] text-gold">
              Why Choose Misfar
            </p>

            <h2 className="mt-4 font-cinzel text-4xl font-semibold md:text-5xl">
              EXPERIENCE TRUE LUXURY
            </h2>

            <p className="mt-6 font-poppins text-muted-foreground">
              Misfar delivers premium car rentals and luxury tourism
              experiences with world-class customer service.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-5"
              >
                <CheckCircle2 className="h-6 w-6 text-gold" />

                <span className="font-poppins">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-20">
        <div className="relative overflow-hidden rounded-2xl border border-border">
          <img
            src={ctaBmw}
            alt="CTA"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/75" />

          <div className="relative px-8 py-20 md:px-16">
            <div className="max-w-2xl">
              <p className="font-poppins uppercase tracking-[4px] text-gold">
                Ready To Ride?
              </p>

              <h2 className="mt-4 font-cinzel text-4xl font-bold text-white md:text-6xl">
                BOOK YOUR LUXURY EXPERIENCE TODAY
              </h2>

              <p className="mt-5 font-poppins text-gray-300">
                Premium rentals and unforgettable Oman tourism experiences
                await you.
              </p>

              <button className="mt-8 rounded-md bg-gold px-8 py-4 font-poppins font-medium text-primary-foreground transition hover:bg-gold-deep">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
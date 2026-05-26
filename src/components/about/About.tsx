import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  ShieldCheck,
  Sparkles,
  Clock,
  Users,
  Car,
  Award,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import heroCar from "@/assets/hero-car.jpg";
import ctaBmw from "@/assets/cta-bmw.jpg";

import carRolls from "@/assets/car-rolls.jpg";
import carLambo from "@/assets/car-lambo.jpg";
import carMerc from "@/assets/car-merc.jpg";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Happy Clients",
  },
  {
    icon: Car,
    value: "50+",
    label: "Luxury Cars",
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Support",
  },
  {
    icon: Award,
    value: "5 Star",
    label: "Luxury Service",
  },
];

const features = [
  {
    icon: Sparkles,
    title: "Premium Fleet",
    desc: "Latest luxury cars maintained in excellent condition.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Secure",
    desc: "Fully insured vehicles with professional customer care.",
  },
  {
    icon: Clock,
    title: "24/7 Assistance",
    desc: "Always available to support your travel experience.",
  },
];

const gallery = [carRolls, carLambo, carMerc];

const values = [
  "Luxury customer experience",
  "Premium quality service",
  "Professional support team",
  "Affordable luxury pricing",
  "Fast & secure booking",
  "Trusted tourism partner",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="relative h-[60vh] min-h-[500px]">
          <img
            src={heroCar}
            alt="About Misfar"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/70" />

          <div className="container relative mx-auto flex h-full items-center px-4">
            <div className="max-w-3xl">
              <p className="mb-4 font-poppins uppercase tracking-[4px] text-gold">
                About Misfar
              </p>

              <h1 className="font-cinzel text-5xl font-bold text-white md:text-7xl">
                LUXURY REDEFINED
              </h1>

              <p className="mt-6 max-w-2xl text-lg font-poppins text-gray-300">
                Misfar Rent A Car delivers premium luxury car rentals and
                unforgettable tourism experiences across Oman.
              </p>

              <button className="mt-8 inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3 font-poppins font-medium text-primary-foreground transition hover:bg-gold-deep">
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY STORY */}
      <section className="py-20">
        <div className="container mx-auto grid grid-cols-1 gap-14 px-4 lg:grid-cols-2">
          <div>
            <p className="font-poppins uppercase tracking-[4px] text-gold">
              Our Story
            </p>

            <h2 className="mt-4 font-cinzel text-4xl font-semibold md:text-5xl">
              PREMIUM LUXURY EXPERIENCE
            </h2>

            <p className="mt-6 font-poppins leading-8 text-muted-foreground">
              Misfar Rent A Car was founded with a vision to provide premium
              luxury transportation and tourism experiences across Oman.
              We combine world-class customer service with a carefully selected
              luxury fleet to deliver unforgettable journeys.
            </p>

            <p className="mt-5 font-poppins leading-8 text-muted-foreground">
              Whether you are visiting Oman for business, tourism, or special
              occasions, Misfar ensures comfort, elegance, and reliability
              throughout your journey.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {gallery.map((img, index) => (
              <div
                key={index}
                className={`overflow-hidden rounded-xl border border-border ${
                  index === 0 ? "col-span-2" : ""
                }`}
              >
                <img
                  src={img}
                  alt="Luxury Car"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-secondary/40 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-card p-8 text-center"
              >
                <item.icon className="mx-auto h-10 w-10 text-gold" />

                <div className="mt-5 font-cinzel text-4xl font-bold">
                  {item.value}
                </div>

                <div className="mt-2 font-poppins text-muted-foreground">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="font-poppins uppercase tracking-[4px] text-gold">
              Why Choose Us
            </p>

            <h2 className="mt-4 font-cinzel text-4xl font-semibold md:text-5xl">
              THE MISFAR DIFFERENCE
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-8 text-center transition hover:border-gold hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <feature.icon className="h-8 w-8" />
                </div>

                <h3 className="mt-6 font-playfair text-2xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 font-poppins text-muted-foreground">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-secondary/40 py-20">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 lg:grid-cols-2">
          <div>
            <p className="font-poppins uppercase tracking-[4px] text-gold">
              Our Values
            </p>

            <h2 className="mt-4 font-cinzel text-4xl font-semibold md:text-5xl">
              COMMITTED TO EXCELLENCE
            </h2>

            <p className="mt-6 font-poppins leading-8 text-muted-foreground">
              Every service we provide reflects our commitment to luxury,
              professionalism, and unforgettable customer experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {values.map((item) => (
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
            alt="Luxury CTA"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/75" />

          <div className="relative px-8 py-20 md:px-16">
            <div className="max-w-2xl">
              <p className="font-poppins uppercase tracking-[4px] text-gold">
                Start Your Journey
              </p>

              <h2 className="mt-4 font-cinzel text-4xl font-bold text-white md:text-6xl">
                EXPERIENCE OMAN IN LUXURY
              </h2>

              <p className="mt-5 font-poppins text-gray-300">
                Premium cars, luxury travel experiences, and unforgettable
                moments await you with Misfar.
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
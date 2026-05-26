import { Link, useRouterState } from "@tanstack/react-router";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Car,
  PlaneTakeoff,
  UserCog,
  Map,
  ShieldCheck,
  Clock,
  Sparkles,
  Zap,
  Users,
  Fuel,
  Settings2,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  
  
  
  Instagram,
  
  
  
} from "lucide-react";
import logo from "@/assets/misfar-logo.webp";
import heroCar from "@/assets/hero-car.jpg";
import carRolls from "@/assets/car-rolls.jpg";
import carLambo from "@/assets/car-lambo.jpg";
import carMerc from "@/assets/car-merc.jpg";
import tourMuscat from "@/assets/tour-muscat.jpg";
import tourWahiba from "@/assets/tour-wahiba.jpg";
import tourJebel from "@/assets/tour-jebel.jpg";
import tourSalalah from "@/assets/tour-salalah.jpg";
import ctaBmw from "@/assets/cta-bmw.jpg";

const nav = [
  { label: "Home", href: "/" },
  { label: "Fleet", href: "/fleet" },
  { label: "Services", href: "/services" },
  { label: "Tourism", href: "/tourism" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const fleet = [
  { brand: "Rolls-Royce", name: "Ghost Black Badge", price: "OMR 250", img: carRolls },
  { brand: "Lamborghini", name: "Urus SUV", price: "OMR 200", img: carLambo },
  { brand: "Mercedes-Benz", name: "S-Class 2024", price: "OMR 180", img: carMerc },
];

const services = [
  { icon: Car, title: "Luxury Car Rental", desc: "Choose from a wide range of premium cars." },
  { icon: PlaneTakeoff, title: "Airport Pickup", desc: "On-time airport transfers with luxury and comfort." },
  { icon: UserCog, title: "Chauffeur Service", desc: "Professional chauffeurs for a premium experience." },
  { icon: Map, title: "Tour Packages", desc: "Explore Oman with our exclusive tour packages." },
];

const tours = [
  { title: "Muscat City Tour", meta: "1 Day / 6 Cities", price: "", img: tourMuscat },
  { title: "Wahiba Sands Desert", meta: "2 Days / 1 Night", price: "OMR 100", img: tourWahiba },
  { title: "Jebel Akhdar", meta: "2 Days / 1 Night", price: "OMR 110", img: tourJebel },
  { title: "Salalah Adventure", meta: "3 Days / 2 Nights", price: "OMR 150", img: tourSalalah },
];

const whyUs = [
  { icon: Sparkles, title: "Premium Fleet", desc: "Latest luxury cars in perfect condition." },
  { icon: Clock, title: "24/7 Assistance", desc: "We are here for you anytime, anywhere." },
  { icon: ShieldCheck, title: "Fully Insured", desc: "Your safety is our highest priority." },
  { icon: Zap, title: "Fast Booking", desc: "Easy, quick & secure online booking." },
];

export function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Stats />
      <FeaturedFleet />
      <Services />
      <Tourism />
      <WhyChoose />
      <HowItWorks />
      <Testimonials />
      <Instagram_ />
      <CTA />
      <Footer />
    </div>
  );
}



function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[78vh] min-h-[560px] w-full">
        <img
          src={heroCar}
          alt="Luxury car driving through Omani mountains"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="container relative mx-auto flex h-full items-center px-4">
          <div className="max-w-2xl">
            <h1 className="font-cinzel text-[64px] font-bold leading-[1.1] tracking-tight md:text-[72px] lg:text-[80px]">
              <span className="text-gold">DRIVE LUXURY</span>
              <br />
              <span className="text-foreground">ACROSS OMAN</span>
            </h1>
            <p className="mt-5 text-lg font-poppins text-muted-foreground">
              Premium Cars & Elite Tourism Experiences
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 text-[15px] font-poppins font-medium uppercase tracking-wider text-primary-foreground shadow-lg transition-all hover:bg-gold-deep hover:shadow-xl">
                Explore Fleet
              </button>
              <Link
  to="/booking"
  className="inline-flex items-center gap-2 rounded-md border-2 border-gold bg-background px-7 py-3.5 text-[15px] font-poppins font-medium uppercase tracking-wider text-gold transition-all hover:bg-gold hover:text-primary-foreground"
>
  Book Now
</Link>
            </div>
          </div>
        </div>
      </div>
      <BookingBar />
    </section>
  );
}

function BookingBar() {
  return (
    <div className="container mx-auto -mt-12 px-4 relative z-10">
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-card p-4 shadow-xl md:grid-cols-4">
        {[
          { label: "Pickup Location", placeholder: "Select Location" },
          { label: "Pickup Date", placeholder: "Select Date" },
          { label: "Return Date", placeholder: "Select Date" },
        ].map((f) => (
          <div key={f.label} className="flex flex-col gap-1">
            <label className="text-xs font-poppins font-light text-muted-foreground">{f.label}</label>
            <select className="rounded-md border border-input bg-background px-3 py-2.5 text-sm font-poppins text-foreground outline-none focus:border-gold">
              <option>{f.placeholder}</option>
            </select>
          </div>
        ))}
        <button className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-2.5 text-[15px] font-poppins font-medium uppercase tracking-wider text-primary-foreground transition-colors hover:bg-gold-deep">
          Book Your Ride
        </button>
      </div>
    </div>
  );
}

function Stats() {
  const items = [
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Car, value: "50+", label: "Premium Cars" },
    { icon: Clock, value: "24/7", label: "Support" },
    { icon: ShieldCheck, value: "99%", label: "Satisfaction" },
  ];
  return (
    <section className="border-b border-border py-10">
      <div className="container mx-auto grid grid-cols-2 gap-6 px-4 md:grid-cols-4">
        {items.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <s.icon className="h-8 w-8 text-gold" strokeWidth={1.5} />
            <div>
              <div className="text-xl font-cinzel font-semibold text-foreground">{s.value}</div>
              <div className="text-xs font-poppins font-light text-muted-foreground">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeader({ kicker, link }: { kicker: string; link?: string }) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <h2 className="font-cinzel text-[40px] font-semibold tracking-wide text-foreground md:text-[44px] lg:text-[48px]">{kicker}</h2>
      {link && (
        <a href="#" className="inline-flex items-center gap-1 text-sm font-poppins font-medium text-gold hover:underline">
          {link} <ArrowRight className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

function FeaturedFleet() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <SectionHeader kicker="FEATURED FLEET" link="View All Fleet" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {fleet.map((c) => (
            <article key={c.name} className="group overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-gold hover:shadow-xl">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img src={c.img} alt={c.name} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-poppins font-light uppercase tracking-wider text-gold">{c.brand}</div>
                    <h3 className="mt-1 font-playfair text-2xl font-semibold text-foreground">{c.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-cinzel font-semibold text-gold">{c.price}</div>
                    <div className="text-xs font-poppins font-light text-muted-foreground">/ Day</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-xs font-poppins text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" /> 4 Seats</span>
                  <span className="inline-flex items-center gap-1"><Fuel className="h-3.5 w-3.5" /> Petrol</span>
                  <span className="inline-flex items-center gap-1"><Settings2 className="h-3.5 w-3.5" /> Automatic</span>
                </div>
                <Link
  to="/booking"
  className="inline-flex items-center gap-2 rounded-md border-2 border-gold bg-background px-7 py-3.5 text-[15px] font-poppins font-medium uppercase tracking-wider text-gold transition-all hover:bg-gold hover:text-primary-foreground"
>
  Book Now
</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-secondary/50 py-16">
      <div className="container mx-auto px-4">
        <SectionHeader kicker="OUR SERVICES" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="group rounded-lg border border-border bg-card p-6 text-center transition-all hover:border-gold hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-primary-foreground">
                <s.icon className="h-7 w-7" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 font-playfair text-xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-base font-poppins text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tourism() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-cinzel text-[40px] font-semibold tracking-wide text-foreground md:text-[44px] lg:text-[48px]">EXPLORE OMAN</h2>
            <p className="mt-1 font-playfair text-2xl font-semibold text-muted-foreground">Tourism Experiences</p>
          </div>
          <a href="#" className="inline-flex items-center gap-1 text-sm font-poppins font-medium text-gold hover:underline">
            View All Tours <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tours.map((t) => (
            <article key={t.title} className="group relative overflow-hidden rounded-lg border border-border">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={t.img} alt={t.title} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4">
                <h3 className="font-playfair text-xl font-semibold text-white">{t.title}</h3>
                <div className="mt-1 flex items-end justify-between">
                  <div className="text-xs font-poppins font-light text-white/80">
                    <div>{t.meta}</div>
                    {t.price && <div className="font-cinzel font-semibold text-gold-soft">{t.price}</div>}
                  </div>
                  <a href="#" className="text-xs font-poppins font-medium uppercase tracking-wider text-gold-soft hover:text-white">Explore</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <SectionHeader kicker="WHY CHOOSE MISFAR" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => (
            <div key={w.title} className="rounded-lg border border-border bg-card p-6 text-center">
              <w.icon className="mx-auto h-10 w-10 text-gold" strokeWidth={1.5} />
              <h3 className="mt-3 font-playfair text-xl font-semibold text-foreground">{w.title}</h3>
              <p className="mt-1 text-base font-poppins text-muted-foreground">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: 1, icon: Car, title: "Choose Your Car", desc: "Browse and select your perfect luxury car." },
    { n: 2, icon: Clock, title: "Book Online", desc: "Pick dates, complete payment, you're set." },
    { n: 3, icon: Sparkles, title: "Drive Luxury", desc: "Enjoy your journey across Oman in luxury." },
  ];
  return (
    <section className="bg-secondary/50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center font-cinzel text-[40px] font-semibold tracking-wide text-foreground md:text-[44px] lg:text-[48px]">HOW BOOKING WORKS</h2>
        <div className="mx-auto grid max-w-4xl grid-cols-1 items-start gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.n} className="relative flex flex-col items-center text-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold bg-background">
                <s.icon className="h-9 w-9 text-gold" strokeWidth={1.5} />
                <span className="absolute -top-2 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-xs font-poppins font-bold text-primary-foreground">{s.n}</span>
              </div>
              <h3 className="mt-4 font-playfair text-xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-1 text-base font-poppins text-muted-foreground">{s.desc}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute top-8 -right-4 hidden h-6 w-6 text-gold/40 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-center font-cinzel text-[40px] font-semibold tracking-wide text-foreground md:text-[44px] lg:text-[48px]">WHAT OUR CLIENTS SAY</h2>
        <div className="mx-auto flex max-w-4xl items-center gap-4">
          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-gold hover:text-gold">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex flex-1 flex-col items-center gap-6 rounded-lg border border-border bg-card p-8 md:flex-row">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gold/10 text-3xl font-cinzel font-bold text-gold">
              JL
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex justify-center gap-0.5 text-gold md:justify-start">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-3 font-playfair text-lg font-medium italic text-foreground">
                "Misfar made our trip unforgettable. The car was immaculate and the service was top-notch. Highly recommended!"
              </p>
              <div className="mt-3 text-sm font-poppins font-medium text-muted-foreground">
                James L. — United Kingdom
              </div>
            </div>
          </div>
          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-gold hover:text-gold">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Instagram_() {
  const imgs = [carRolls, tourMuscat, heroCar, carMerc, tourJebel, tourWahiba];
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="mb-6 text-center font-cinzel text-[40px] font-semibold tracking-wide text-foreground md:text-[44px] lg:text-[48px]">FOLLOW US ON INSTAGRAM</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
          {imgs.map((src, i) => (
            <a key={i} href="#" className="group relative aspect-square overflow-hidden">
              <img src={src} alt="Instagram" loading="lazy" width={400} height={400} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center bg-gold/0 opacity-0 transition-all group-hover:bg-gold/40 group-hover:opacity-100">
                <Instagram className="h-8 w-8 text-white" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="container mx-auto px-4 pb-16">
      <div className="relative overflow-hidden rounded-xl border border-border">
        <img src={ctaBmw} alt="Luxury BMW" loading="lazy" width={1280} height={512} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
        <div className="relative p-8 md:p-14">
          <h2 className="max-w-md font-cinzel text-[40px] font-semibold leading-tight text-foreground md:text-[44px] lg:text-[48px]">
            READY TO EXPERIENCE LUXURY?
          </h2>
          <p className="mt-3 max-w-md text-lg font-poppins text-muted-foreground">
            Book your premium ride today and explore Oman in style.
          </p>
          <button className="mt-6 inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 text-[15px] font-poppins font-medium uppercase tracking-wider text-primary-foreground shadow-lg transition-colors hover:bg-gold-deep">
            Book Your Ride
          </button>
        </div>
      </div>
    </section>
  );
}



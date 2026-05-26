import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";

import ctaBmw from "@/assets/cta-bmw.jpg";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <HeroSection />

      <ContactSection />

      <MapSection />

      <CTASection />

      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative flex h-[50vh] min-h-[420px] items-center justify-center overflow-hidden">
      <img
        src={ctaBmw}
        alt="Contact Misfar"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 px-4 text-center">
        <p className="font-poppins uppercase tracking-[5px] text-gold">
          Contact Us
        </p>

        <h1 className="mt-4 font-cinzel text-5xl font-bold text-white md:text-7xl">
          GET IN TOUCH
        </h1>

        <p className="mx-auto mt-5 max-w-2xl font-poppins text-lg text-white/80">
          Reach out to Misfar Rent A Car for luxury rentals,
          tourism packages, chauffeur services, and premium
          travel experiences across Oman.
        </p>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div>
          <p className="font-poppins uppercase tracking-[4px] text-gold">
            Contact Information
          </p>

          <h2 className="mt-4 font-cinzel text-4xl font-bold md:text-5xl">
            LET’S TALK
          </h2>

          <p className="mt-5 max-w-xl font-poppins text-muted-foreground">
            Our team is available 24/7 to assist you with
            luxury car bookings, airport transfers,
            tourism packages, and customer support.
          </p>

          <div className="mt-10 space-y-6">

            {/* PHONE */}
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-gold/10 p-4 text-gold">
                <Phone className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-playfair text-2xl font-semibold">
                  Phone
                </h3>

                <p className="mt-1 font-poppins text-muted-foreground">
                  +968 9999 9999
                </p>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-gold/10 p-4 text-gold">
                <Mail className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-playfair text-2xl font-semibold">
                  Email
                </h3>

                <p className="mt-1 font-poppins text-muted-foreground">
                  info@misfaroman.com
                </p>
              </div>
            </div>

            {/* LOCATION */}
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-gold/10 p-4 text-gold">
                <MapPin className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-playfair text-2xl font-semibold">
                  Location
                </h3>

                <p className="mt-1 font-poppins text-muted-foreground">
                  Muscat, Sultanate of Oman
                </p>
              </div>
            </div>

            {/* WORKING HOURS */}
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-gold/10 p-4 text-gold">
                <Clock className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-playfair text-2xl font-semibold">
                  Working Hours
                </h3>

                <p className="mt-1 font-poppins text-muted-foreground">
                  24/7 Customer Support Available
                </p>
              </div>
            </div>
          </div>

          {/* SOCIAL ICONS */}
          <div className="mt-10 flex gap-4">

            <a
              href="#"
              className="rounded-full border border-border p-3 text-muted-foreground transition hover:border-gold hover:text-gold"
            >
              <Instagram className="h-5 w-5" />
            </a>

            <a
              href="#"
              className="rounded-full border border-border p-3 text-muted-foreground transition hover:border-gold hover:text-gold"
            >
              <Facebook className="h-5 w-5" />
            </a>

            <a
              href="#"
              className="rounded-full border border-border p-3 text-muted-foreground transition hover:border-gold hover:text-gold"
            >
              <Twitter className="h-5 w-5" />
            </a>

          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
          <p className="font-poppins uppercase tracking-[4px] text-gold">
            Send Message
          </p>

          <h2 className="mt-4 font-cinzel text-4xl font-bold">
            CONTACT FORM
          </h2>

          <form className="mt-8 space-y-5">

            <div className="grid gap-5 md:grid-cols-2">

              <input
                type="text"
                placeholder="Full Name"
                className="rounded-md border border-border bg-background px-4 py-3 outline-none transition focus:border-gold"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="rounded-md border border-border bg-background px-4 py-3 outline-none transition focus:border-gold"
              />

            </div>

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full rounded-md border border-border bg-background px-4 py-3 outline-none transition focus:border-gold"
            />

            <select className="w-full rounded-md border border-border bg-background px-4 py-3 outline-none transition focus:border-gold">
              <option>Select Service</option>
              <option>Luxury Car Rental</option>
              <option>Tourism Package</option>
              <option>Airport Pickup</option>
              <option>Chauffeur Service</option>
            </select>

            <textarea
              rows={6}
              placeholder="Write Your Message..."
              className="w-full rounded-md border border-border bg-background px-4 py-3 outline-none transition focus:border-gold"
            />

            <button className="inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3 font-poppins font-medium uppercase tracking-wider text-primary-foreground transition hover:bg-gold-deep">
              <Send className="h-5 w-5" />
              Send Message
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="pb-20">
      <div className="container mx-auto px-4">

        <div className="overflow-hidden rounded-2xl border border-border">

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29258.65487201479!2d58.382871!3d23.588030!2m3!1f0!2f0!3f0!"
            width="100%"
            height="450"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0 grayscale"
          ></iframe>

        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="container mx-auto px-4 pb-20">

      <div className="relative overflow-hidden rounded-2xl border border-border">

        <img
          src={ctaBmw}
          alt="Luxury CTA"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/75" />

        <div className="relative z-10 px-8 py-20 text-center">

          <p className="font-poppins uppercase tracking-[5px] text-gold">
            Premium Experience
          </p>

          <h2 className="mt-4 font-cinzel text-4xl font-bold text-white md:text-6xl">
            DRIVE LUXURY TODAY
          </h2>

          <p className="mx-auto mt-5 max-w-2xl font-poppins text-lg text-white/80">
            Book your luxury car or tourism package with
            Misfar and experience Oman like never before.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <button className="rounded-md bg-gold px-8 py-3 font-poppins font-medium uppercase tracking-wider text-primary-foreground transition hover:bg-gold-deep">
              Book Now
            </button>

            <button className="inline-flex items-center gap-2 rounded-md border border-gold px-8 py-3 font-poppins font-medium uppercase tracking-wider text-gold transition hover:bg-gold hover:text-primary-foreground">
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}
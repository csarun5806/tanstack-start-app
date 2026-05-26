import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";

import logo from "@/assets/misfar-logo.webp";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container mx-auto grid grid-cols-1 gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">

        <div>
          <img src={logo} alt="Misfar" className="h-14 w-auto" />

          <p className="mt-4 text-base font-poppins text-muted-foreground">
            Premium car rental and tourism experiences across the Sultanate of Oman.
          </p>

          <div className="mt-4 flex gap-3">
            {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-cinzel font-semibold uppercase tracking-wider text-foreground">
            Quick Links
          </h4>

          <ul className="mt-4 space-y-2 text-base font-poppins text-muted-foreground">
            {["Home", "Fleet", "Services", "Tourism", "About Us", "Contact Us"].map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-gold">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-cinzel font-semibold uppercase tracking-wider text-foreground">
            Our Services
          </h4>

          <ul className="mt-4 space-y-2 text-base font-poppins text-muted-foreground">
            {[
              "Luxury Car Rental",
              "Airport Pickup",
              "Chauffeur Service",
              "Tour Packages",
              "Corporate Rental",
              "Wedding Cars",
            ].map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-gold">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-cinzel font-semibold uppercase tracking-wider text-foreground">
            Contact Info
          </h4>

          <ul className="mt-4 space-y-3 text-base font-poppins text-muted-foreground">

            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-gold" />
              +968 1234 5678
            </li>

            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-gold" />
              info@misfarrental.com
            </li>

            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-gold" />
              Muscat, Sultanate of Oman
            </li>

            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 text-gold" />
              24/7 Customer Support
            </li>

          </ul>
        </div>

      </div>

      <div className="border-t border-border">
        <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-5 text-xs font-poppins text-muted-foreground md:flex-row">

          <div>
            © 2026 Misfar Premium Rentals. All Rights Reserved.
          </div>

          <div className="flex gap-4">
            <a href="#" className="hover:text-gold">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-gold">
              Terms & Conditions
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
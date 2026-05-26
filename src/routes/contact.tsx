import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/components/contact/Contact";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return <Contact />;
}
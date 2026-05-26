import { createFileRoute } from "@tanstack/react-router";
import Services from "@/components/services/Services";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServicesPage() {
  return <Services />;
}
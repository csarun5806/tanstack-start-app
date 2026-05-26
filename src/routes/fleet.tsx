import { createFileRoute } from "@tanstack/react-router";
import Fleet from "@/components/fleet/Fleet";

export const Route = createFileRoute("/fleet")({
  component: FleetPage,
});

function FleetPage() {
  return <Fleet />;
}
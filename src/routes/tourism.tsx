import { createFileRoute } from "@tanstack/react-router";
import Tourism from "@/components/tourism/Tourism";

export const Route = createFileRoute("/tourism")({
  component: TourismPage,
});

function TourismPage() {
  return <Tourism />;
}
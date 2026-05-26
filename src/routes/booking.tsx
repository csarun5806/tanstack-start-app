import { createFileRoute } from '@tanstack/react-router'
import Booking from '@/components/booking/Booking';

export const Route = createFileRoute('/booking')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Booking/>
}

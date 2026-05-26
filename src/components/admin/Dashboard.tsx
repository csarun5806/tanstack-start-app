import {
  Car,
  CalendarCheck,
  Users,
  DollarSign,
  TrendingUp,
  Bell,
  Search,
  Plus,
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Cars",
      value: "48",
      icon: Car,
    },
    {
      title: "Bookings",
      value: "126",
      icon: CalendarCheck,
    },
    {
      title: "Customers",
      value: "340",
      icon: Users,
    },
    {
      title: "Revenue",
      value: "OMR 12K",
      icon: DollarSign,
    },
  ];

  const bookings = [
    {
      customer: "John Smith",
      car: "Rolls Royce Ghost",
      status: "Confirmed",
      amount: "OMR 250",
    },
    {
      customer: "Ahmed Ali",
      car: "Mercedes S-Class",
      status: "Pending",
      amount: "OMR 180",
    },
    {
      customer: "David Lee",
      car: "Lamborghini Urus",
      status: "Completed",
      amount: "OMR 300",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex">

        {/* SIDEBAR */}
        <aside className="hidden w-72 border-r border-white/10 bg-zinc-950 lg:block">
          <div className="border-b border-white/10 p-6">
            <h1 className="font-cinzel text-3xl font-bold text-gold">
              MISFAR
            </h1>

            <p className="mt-1 text-sm text-zinc-400">
              Admin Dashboard
            </p>
          </div>

          <nav className="p-5">
            <div className="space-y-2">

              <a
                href="/admin/dashboard"
                className="flex items-center gap-3 rounded-lg bg-gold px-4 py-3 font-medium text-black"
              >
                <TrendingUp className="h-5 w-5" />
                Dashboard
              </a>

              <a
                href="/admin/cars"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-zinc-300 transition hover:bg-white/5 hover:text-gold"
              >
                <Car className="h-5 w-5" />
                Cars
              </a>

              <a
                href="/admin/bookings"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-zinc-300 transition hover:bg-white/5 hover:text-gold"
              >
                <CalendarCheck className="h-5 w-5" />
                Bookings
              </a>

              <a
                href="/admin/services"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-zinc-300 transition hover:bg-white/5 hover:text-gold"
              >
                <Bell className="h-5 w-5" />
                Services
              </a>

            </div>
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1">

          {/* TOPBAR */}
          <header className="flex flex-col gap-4 border-b border-white/10 bg-zinc-950 px-6 py-5 md:flex-row md:items-center md:justify-between">

            <div>
              <h2 className="font-cinzel text-3xl font-bold">
                Dashboard
              </h2>

              <p className="mt-1 text-zinc-400">
                Welcome back, Admin
              </p>
            </div>

            <div className="flex items-center gap-3">

              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />

                <input
                  type="text"
                  placeholder="Search..."
                  className="rounded-lg border border-white/10 bg-black py-2 pl-10 pr-4 outline-none focus:border-gold"
                />
              </div>

              <button className="rounded-lg bg-gold p-3 text-black transition hover:bg-yellow-500">
                <Plus className="h-5 w-5" />
              </button>

            </div>
          </header>

          {/* DASHBOARD BODY */}
          <div className="p-6">

            {/* STATS */}
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

              {stats.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-zinc-950 p-6"
                >
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm text-zinc-400">
                        {item.title}
                      </p>

                      <h3 className="mt-2 text-4xl font-bold">
                        {item.value}
                      </h3>
                    </div>

                    <div className="rounded-full bg-gold/10 p-4 text-gold">
                      <item.icon className="h-7 w-7" />
                    </div>

                  </div>
                </div>
              ))}

            </div>

            {/* BOOKINGS TABLE */}
            <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-950">

              <div className="border-b border-white/10 p-6">
                <h3 className="text-2xl font-semibold">
                  Recent Bookings
                </h3>
              </div>

              <div className="overflow-x-auto">

                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/10 text-left text-sm text-zinc-400">

                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Car</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Amount</th>

                    </tr>
                  </thead>

                  <tbody>

                    {bookings.map((booking, index) => (
                      <tr
                        key={index}
                        className="border-b border-white/5"
                      >
                        <td className="px-6 py-5">
                          {booking.customer}
                        </td>

                        <td className="px-6 py-5 text-zinc-300">
                          {booking.car}
                        </td>

                        <td className="px-6 py-5">

                          <span
                            className={`rounded-full px-3 py-1 text-sm ${
                              booking.status === "Confirmed"
                                ? "bg-green-500/20 text-green-400"
                                : booking.status === "Pending"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-blue-500/20 text-blue-400"
                            }`}
                          >
                            {booking.status}
                          </span>

                        </td>

                        <td className="px-6 py-5 font-semibold text-gold">
                          {booking.amount}
                        </td>
                      </tr>
                    ))}

                  </tbody>
                </table>

              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
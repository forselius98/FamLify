"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Overview", href: "/child", icon: "⌂" },
  { label: "Family Calendar", href: "/child/calendar", icon: "🗓️" },
];

export default function ChildSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full bg-white p-6 shadow-sm md:min-h-screen md:w-64">
      <h1 className="mb-2 text-2xl font-bold text-[#8B7BB5]">FamLify</h1>

      <p className="mb-8 text-sm text-gray-500">Child account</p>

      <nav className="space-y-2">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
              pathname === item.href
                ? "bg-[#EDE9F7] text-[#8B7BB5]"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

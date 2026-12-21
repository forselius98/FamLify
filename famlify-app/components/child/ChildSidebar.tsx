"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const navigation = [
  { label: "Overview", href: "/child", icon: "⌂" },
  { label: "Family Calendar", href: "/child/calendar", icon: "🗓️" },
];

export default function ChildSidebar() {
  const pathname = usePathname();

  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedChild = searchParams.get("child") || "Child 1";

  function handleChildChange(child: string) {
    router.push(`${pathname}?child=${encodeURIComponent(child)}`);
  }

  return (
    <aside className="w-full bg-white p-6 shadow-sm md:min-h-screen md:w-64">
      <h1 className="mb-2 text-2xl font-bold text-[#8B7BB5]">FamLify</h1>

      <p className="mb-2 text-sm text-gray-500">Child account</p>

      <select
        value={selectedChild}
        onChange={(e) => handleChildChange(e.target.value)}
        className="mb-8 w-full rounded-xl border border-[#EAE7EF] bg-white p-3 text-sm text-[#344054]"
      >
        <option value="Child 1">Child 1</option>
        <option value="Child 2">Child 2</option>
      </select>

      <nav className="space-y-2">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={`${item.href}?child=${encodeURIComponent(selectedChild)}`}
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

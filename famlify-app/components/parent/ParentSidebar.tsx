"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Owerview", href: "/parent", Icon: "⌂" },
  { label: "Family Calendar", href: "/parent/calendar", Icon: "🗓️" },
  { label: "Tasks", href: "/parent#tasks", Icon: "✓" },
];

export default function ParentSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-64 min-h-screen bg-white border-r border-[#EAE7EF] p-6 flex flex-col">
      {/** Logo */}
      <Link href={"/"} className="text-3xl font-bold text-[#344054] mb-10">
        Fam<span className="text-[#8B/DBE]">Lify</span>
      </Link>

      {/** Family selector */}
      <div className="mb-8">
        <p className="text-xs font-semibold text-[#98A2B3] uppercase mb-2">
          Your Family
        </p>

        <button className="w-full flex items-center justify-between bg-[#F8F7F4] rounded-xl p-3 text-sm text-[#344054]">
          <span>My Family</span>
          <span>˯</span>
        </button>
      </div>

      {/** Navigation */}
      <nav className="space-y-2">
        <p className="text-xs font-semibold text-[#98A2B3] uppercase mb-3">
          Menu
        </p>

        {navigation.map((item) => {
          const active =
            item.href === "/parent"
              ? pathname === "/parent"
              : pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? "bg-[#EDE9F7] text-[#6D5AA6]"
                  : "text-[#667085] hover:bg-[#F8F7F4]"
              }`}
            >
              <span className="text-lg">{item.Icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/** Family members */}
      <div className="mt-10">
        <p className="text-xs font-semibold text-[#98A2B3] uppercase mb-4">
          Family Members
        </p>

        <div className="space-y-4 text-sm text-[#667085]">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#EDE9F7] flex items-center justify-center">
              👩
            </span>
            Parent
          </div>

          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#EDE9F7] flex items-center justify-center">
              🧒
            </span>
            Child 1
          </div>

          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#EDE9F7] flex items-center justify-center">
              🧒
            </span>
            Child 2
          </div>
        </div>
      </div>

      {/** Footer */}
      <div className="mt-auto pt-8 text-xs text-[#98A2B3]">
        FamLify ° Family organiser
      </div>
    </aside>
  );
}

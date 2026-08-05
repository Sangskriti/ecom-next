"use client";

import { ChevronDown } from "lucide-react";
import { navCategories } from "@/data/categories";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex items-center gap-5 md:gap-7 h-12 md:h-14 overflow-x-auto whitespace-nowrap text-xs md:text-sm font-medium text-gray-700 no-scrollbar scroll-smooth">

          {navCategories?.map((item) => (
            <li key={item.id} className="flex-shrink-0">
              <Link
                href="/products"
                className="cursor-pointer hover:text-emerald-600 transition block py-1"
              >
                {item.name}
              </Link>
            </li>
          ))}

          <li className="flex items-center gap-1 cursor-pointer hover:text-emerald-600 transition flex-shrink-0">
            <span>More</span>
            <ChevronDown size={14} />
          </li>

        </ul>
      </div>
    </nav>
  );
}
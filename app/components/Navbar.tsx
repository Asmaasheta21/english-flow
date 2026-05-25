"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MessageCircle, Brain, Gamepad2, BarChart3, Mic, Menu, X, Sparkles, Calendar, Wand2, Users } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";

const navItems = [
  { href: "/", label: "Home", icon: Sparkles },
  { href: "/situations", label: "Situations", icon: MessageCircle },
  { href: "/vocabulary", label: "Word Web", icon: Brain },
  { href: "/games", label: "Games", icon: Gamepad2 },
  { href: "/challenges", label: "Challenges", icon: Calendar },
  { href: "/ai-correction", label: "AI Fix", icon: Wand2 },
  { href: "/speak", label: "Speak", icon: Mic },
  { href: "/community", label: "Community", icon: Users },
  { href: "/progress", label: "Progress", icon: BarChart3 },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200/50 dark:border-gray-700/50">
      <div className="section-container">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-coral-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="font-bold text-xl gradient-text hidden sm:block">English Flow</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
              return (
                <Link key={item.href} href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive ? "bg-coral-50 dark:bg-coral-900/30 text-coral-700 dark:text-coral-300 shadow-sm" : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}>
                  <Icon className="w-4 h-4" /> {item.label}
                </Link>
              );
            })}
            <div className="ml-2 pl-2 border-l border-gray-200 dark:border-gray-700">
              <DarkModeToggle />
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <DarkModeToggle />
            <button onClick={() => setOpen(!open)} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800">
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden py-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                      isActive ? "bg-coral-50 dark:bg-coral-900/30 text-coral-700 dark:text-coral-300" : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}>
                    <Icon className="w-5 h-5" /> {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

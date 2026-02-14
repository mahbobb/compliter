'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

const steps = [
  { href: "/annonce/step-1-category", label: "Information Général" },
  { href: "/annonce/step-2-address", label: "Votre Adresse" },
  { href: "/annonce/step-3-photos", label: "Photos de l'annonce" },
];

export default function Stepper() {
  const pathname = usePathname();
  return (
    <div className="w-full bg-white border-b">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-3">
        <span className="text-sm font-semibold text-blue-700">Information Général</span>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          {steps.map((s, i) => {
            const active = pathname?.startsWith(s.href);
            return (
              <span key={s.href} className="flex items-center gap-2">
                <span className={"inline-flex h-6 w-6 items-center justify-center rounded-full text-xs " + (active ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700")}>
                  {i + 1}
                </span>
                <span className={active ? "text-gray-900 font-medium" : ""}>{s.label}</span>
                {i !== steps.length - 1 && <span className="mx-1">›</span>}
              </span>
            );
          })}
        </div>

        <div className="ml-auto">
          <Link href="/" className="text-sm text-gray-700 hover:underline">
            Quitter
          </Link>
        </div>
      </div>
    </div>
  );
}

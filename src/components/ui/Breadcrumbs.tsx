"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
  const pathname = usePathname();
  
  if (pathname === "/") return null;

  const paths = pathname.split("/").filter(Boolean);

  return (
    <div className="bg-gray-50 border-b border-gray-200">
      <div className="container mx-auto px-4 md:px-6 py-3">
        <nav className="flex text-sm text-gray-500 font-medium whitespace-nowrap overflow-x-auto">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-brand-emerald transition-colors flex items-center">
                <Home className="w-4 h-4" />
              </Link>
            </li>
            {paths.map((path, index) => {
              const href = `/${paths.slice(0, index + 1).join("/")}`;
              const isLast = index === paths.length - 1;
              const formattedPath = path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, " ");

              return (
                <li key={path} className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
                  {isLast ? (
                    <span className="text-gray-900" aria-current="page">
                      {formattedPath}
                    </span>
                  ) : (
                    <Link href={href} className="hover:text-brand-emerald transition-colors">
                      {formattedPath}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}

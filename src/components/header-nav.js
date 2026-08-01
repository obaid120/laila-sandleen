"use client"

import { usePathname } from "next/navigation";
import Link from "next/link";
const navItems = [
    { href: "/", label: "Home" },
    { href: "/books", label: "Books" },
    { href: "/worlds", label: "Worlds" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

export default function HeaderNav() {
    const pathname = usePathname();
    return (
        <nav>
            <ul className="flex items-center gap-8 text-sm font-serif uppercase">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`relative pb-1 transition-colors duration-300
                      after:content-[''] after:absolute after:left-0 after:-bottom-0.5
                      after:h-[1.5px] after:bg-current after:transition-all after:duration-300
                      ${isActive
                                        ? "text-[var(--primary-button-color)] after:w-full"
                                        : "text-inherit after:w-0 hover:text-amber-700 hover:after:w-full"
                                    }
                    `}
                            >
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    )
}
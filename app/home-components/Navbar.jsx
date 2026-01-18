"use client";

import { useState } from "react";

import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className="bg-[#142F32] text-white shadow-md fixed w-full z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo / Brand */}
                <h1 className="text-xl font-bold text-white">
                    <Link href="/"> MyApp</Link>
                </h1>

                {/* Navigation Links */}
                <ul className="hidden md:flex gap-6 font-medium">
                    <li>
                        <Link href="/" className="hover:text-white transition">
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link href="/skills" className="hover:text-white transition">
                            Skills
                        </Link>
                    </li>
                    <li>
                        <Link href="/projects" className="hover:text-white transition">
                            Projects
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" className="hover:text-white transition">
                            Contact
                        </Link>
                    </li>
                </ul>
                {/* Mobile Menu Button */}
                <button className="md:hidden"
                    onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white shadow-lg">
                    <ul className="md:hidden bg-[#142F32] px-6 pb-4 space-y-4">
                        <li>
                            <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
                        </li>

                        <li><Link href="/about" onClick={() => setIsOpen(false)}>About</Link></li>

                        <li><Link href="/skills" onClick={() => setIsOpen(false)}>Skills</Link></li>

                        <li><Link href="/projects" onClick={() => setIsOpen(false)}>Projects</Link></li>

                        <li><Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>

                    </ul>
                </div>
            )}

        </nav>
    );
}

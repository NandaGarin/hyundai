"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
	{ label: "Home", href: "/#home" },
	{ label: "Unit Mobil", href: "/#unit-mobil" },
	{ label: "Promo", href: "/#promo" },
	{ label: "Testimoni", href: "/#testimoni" },
	{ label: "Galeri", href: "/galeri" },
];

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<header className="sticky top-0 z-50 border-b border-sky-500/10 bg-slate-950/90 text-white backdrop-blur-xl">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
				<a href="#home" className="flex items-center gap-3 font-semibold tracking-tight">
					<span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white shadow-lg shadow-sky-600/30">
						H
					</span>
					<span className="text-base sm:text-lg">M. Daffa Syadad</span>
				</a>

				<nav className="hidden items-center gap-8 lg:flex">
					{navLinks.map((link) => (
						<Link
							key={link.label}
							href={link.href}
							className="text-sm font-medium text-white/80 transition hover:text-sky-300"
						>
							{link.label}
						</Link>
					))}
				</nav>

				<button
					type="button"
					aria-label="Toggle menu"
					aria-expanded={isOpen}
					onClick={() => setIsOpen((prev) => !prev)}
					className="inline-flex items-center justify-center rounded-full border border-sky-500/10 bg-white/5 p-3 text-white transition hover:bg-white/10 lg:hidden"
				>
					<span className="sr-only">Toggle navigation menu</span>
					<div className="space-y-1.5">
						<span className={`block h-0.5 w-5 rounded bg-white transition ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
						<span className={`block h-0.5 w-5 rounded bg-white transition ${isOpen ? "opacity-0" : ""}`} />
						<span className={`block h-0.5 w-5 rounded bg-white transition ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
					</div>
				</button>
			</div>

			<div className={`${isOpen ? "max-h-96 border-t border-sky-500/10" : "max-h-0"} overflow-hidden transition-all duration-300 lg:hidden`}>
				<nav className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-4 sm:px-8 lg:px-12">
					{navLinks.map((link) => (
						<Link
							key={link.label}
							href={link.href}
							onClick={() => setIsOpen(false)}
							className="rounded-2xl px-4 py-3 text-sm font-medium text-white/80 transition hover:bg-white/5 hover:text-sky-300"
						>
							{link.label}
						</Link>
					))}
				</nav>
			</div>
		</header>
	);
}

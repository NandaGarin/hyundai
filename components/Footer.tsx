export default function Footer() {
    return (
        <footer className="bg-[#001B3A] text-white">
            <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
                <div className="grid gap-10 md:grid-cols-3">
                    <div>
                        <p className="text-lg font-semibold tracking-tight">Nama Sales Consultant</p>
                        <p className="mt-2 text-sm text-sky-100/80">
                            Muhammad Daffa Syahdad
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200">
                            Dealer Location
                        </p>
                        <p className="mt-3 text-sm leading-6 text-sky-100/80">
                           Hyundai Kalimalang Official
                        </p>
                        <p className="mt-2 text-sm leading-6 text-sky-100/80">
                            Jl. Raya Kalimalang No.1A, RT.2/RW.10, Pd. Klp., Kec. Duren Sawit, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13450
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200">
                            Contact & Social
                        </p>
                        <a
                            href="https://wa.me/6285121546050"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 block text-sm text-sky-100/80 transition hover:text-white"
                        >
                            +62 851-2154-6050
                        </a>

                        <div className="mt-4 flex items-center gap-4">
                            <a
                                href="https://wa.me/6285121546050"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-sky-100/80 transition hover:text-white"
                            >
                                WhatsApp
                            </a>
                            <a
                                href="https://www.instagram.com/hyundaimotorjkt/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-sky-100/80 transition hover:text-white"
                            >
                                Instagram
                            </a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-sky-100/80 transition hover:text-white"
                            >
                                Facebook
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
                    © 2026 Hyundai Sales Landing Page. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
const benefits = [
    {
        title: "Proses Kredit Cepat & Mudah",
        description: "Bantuan simulasi kredit yang praktis, cepat, dan transparan sesuai kebutuhan Anda.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path d="M4 12h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M12 4v16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M7 7l10 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        title: "Layanan Test Drive di Rumah",
        description: "Nikmati kemudahan test drive langsung di lokasi Anda tanpa repot datang ke showroom.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path d="M3 13l2-5h14l2 5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M5 13h14v4H5v-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M7 17v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M17 17v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        title: "Harga Tukar Tambah Terbaik",
        description: "Dapatkan penawaran trade-in yang kompetitif untuk mobil lama Anda dengan proses yang aman.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path d="M7 7h10l-2-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M17 17H7l2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 7l-2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M17 17l2-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        title: "Bonus & Aksesori Melimpah",
        description: "Peluang bonus menarik, aksesori tambahan, dan promo eksklusif untuk pembelian unit tertentu.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path d="M12 3l2.2 5.2L20 10l-4 3.8L17 20l-5-2.8L7 20l1-6.2L4 10l5.8-1.8L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
        ),
    },
];

export default function Benefits() {
    return (
        <section className="bg-slate-50 py-16 sm:py-20" id="benefits">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">
                        Why Choose Me
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                        Alasan membeli Hyundai bersama konsultan yang tepat
                    </h2>
                    <p className="mt-4 text-base leading-7 text-slate-600">
                        Pelayanan dibuat sederhana, cepat, dan profesional untuk membantu proses pembelian Anda.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {benefits.map((benefit) => (
                        <article
                            key={benefit.title}
                            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-600 text-white">
                                {benefit.icon}
                            </div>
                            <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-950">
                                {benefit.title}
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-600">
                                {benefit.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
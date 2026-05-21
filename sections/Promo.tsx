export default function Promo() {
	const waMessage = encodeURIComponent(
		"Halo, saya ingin tanya promo dan simulasi kredit Hyundai bulan ini."
	);

	const offers = [
		{
			title: "DP Minim",
			value: "Mulai 10%",
			description:
				"Program DP ringan untuk memudahkan pembelian unit Hyundai pilihan.",
		},
		{
			title: "Angsuran Ringan",
			value: "Mulai 3 Jutaan",
			description:
				"Cicilan yang lebih nyaman sesuai kebutuhan dan kemampuan Anda.",
		},
		{
			title: "Bonus Langsung",
			value: "Kaca Film & Karpet Eksklusif",
			description:
				"Dapatkan bonus menarik untuk pembelian unit tertentu selama periode promo.",
		},
	];

	return (
		<section id="promo" className="bg-[#002C5F] py-16 sm:py-20">
			<div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
				<div className="mx-auto max-w-3xl text-center">
					<p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-200">
						Financing Promo
					</p>
					<h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
						Promo Spesial Hyundai Bulan Ini
					</h2>
					<p className="mt-4 text-base leading-7 text-sky-100/90 sm:text-lg">
						Temukan penawaran terbaik untuk pembelian Hyundai dengan proses
						yang cepat, mudah, dan transparan.
					</p>
				</div>

				<div className="mt-12 grid gap-6 md:grid-cols-3">
					{offers.map((offer) => (
						<article
							key={offer.title}
							className="rounded-3xl border border-white/10 bg-white/8 p-6 text-white shadow-lg shadow-slate-950/20 backdrop-blur"
						>
							<p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-200">
								{offer.title}
							</p>
							<h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
								{offer.value}
							</h3>
							<p className="mt-3 text-sm leading-6 text-sky-100/85">
								{offer.description}
							</p>
						</article>
					))}
				</div>

				<div className="mt-12 flex justify-center">
					<a
						href={`https://wa.me/6285121546050?text=${waMessage}`}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center justify-center rounded-full bg-sky-200 px-6 py-3 text-sm font-semibold text-[#002C5F] shadow-lg shadow-sky-950/20 transition hover:bg-white"
					>
						Hubungi via WhatsApp
					</a>
				</div>
			</div>
		</section>
	);
}

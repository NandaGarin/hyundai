export default function Hero() {
	return (
		<section id="home" className="overflow-hidden bg-slate-950 text-white">
			<div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
				<div className="max-w-xl space-y-6">
					<div className="inline-flex rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-200">
						Official Hyundai Sales Consultant
					</div>

					<h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
						Temukan Hyundai terbaik bersama konsultan yang profesional.
					</h1>

					<p className="text-base leading-7 text-white/75 sm:text-lg">
						Bantuan cepat untuk simulasi kredit, test drive, dan rekomendasi unit
						Hyundai sesuai kebutuhan Anda.
					</p>

					<div className="flex flex-col gap-3 sm:flex-row">
						<a
							href="https://wa.me/6281234567890"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center justify-center rounded-full bg-sky-600 px-6 py-3 font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-500"
						>
							Hubungi via WhatsApp
						</a>
						<a
							href="#unit-mobil"
							className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
						>
							Lihat Unit Mobil
						</a>
					</div>
				</div>

				<div className="relative flex justify-center lg:justify-end">
					<div className="absolute inset-0 -z-10 rounded-[2rem] bg-sky-500/10 blur-3xl" />
					<div className="overflow-hidden rounded-[2rem] border border-sky-500/10 bg-white/5 p-3 shadow-2xl shadow-sky-950/40">
						<img
							src="/images/profil/profil.jpg"
							alt="Sales consultant"
							className="h-[420px] w-full max-w-md rounded-[1.5rem] object-cover sm:h-[520px]"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}

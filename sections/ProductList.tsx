import Link from "next/link";
import { hyundaiCars } from "@/data/cars";

export default function ProductList() {
	return (
		<section id="unit-mobil" className="bg-white py-16 sm:py-20">
			<div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <div className="max-w-2xl mx-auto text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#002C5F]">
                        Product Showcase
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#002C5F] sm:text-4xl">
                        Pilih Hyundai terbaik untuk kebutuhan Anda
                    </h2>
                    <p className="mt-4 text-base leading-7 text-slate-600">
                        Lihat pilihan unit populer dengan tampilan yang modern, harga awal
                        yang jelas, dan akses simulasi kredit yang mudah.
                    </p>
                </div>

				<div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
					{hyundaiCars.map((car) => (
						<article
							key={car.id}
							className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#002C5F] hover:shadow-xl"
						>
							<div className="aspect-[4/3] overflow-hidden bg-slate-100">
								<img
									src={car.images[0]}
									alt={car.name}
									className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
								/>
							</div>

							<div className="space-y-4 p-6">
								<div>
									<h3 className="text-2xl font-semibold tracking-tight text-slate-950">
										{car.name}
									</h3>
									<p className="mt-2 text-lg font-semibold text-[#002C5F]">
										{car.price}
									</p>
								</div>

								<a
									href={`https://wa.me/6281234567890?text=${encodeURIComponent(
										`Halo, saya ingin tanya simulasi kredit untuk ${car.name}.`
									)}`}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex w-full items-center justify-center rounded-full bg-[#002C5F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#003874]"
								>
									Tanya Simulasi Kredit
								</a>

								<Link
									href={`/produk/${car.id}`}
									className="inline-flex w-full items-center justify-center rounded-full border border-[#002C5F] px-5 py-3 text-sm font-semibold text-[#002C5F] transition hover:bg-blue-50"
								>
									Lihat Detail & Spesifikasi
								</Link>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

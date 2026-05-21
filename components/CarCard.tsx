// import Link from "next/link";

// export interface Car {
// 	id: number;
// 	slug: string;
// 	name: string;
// 	price: string;
// 	type: string;
// 	image: string;
// 	brochureUrl: string;
// }

// type CarCardProps = {
// 	car: Car;
// };

// export default function CarCard({ car }: CarCardProps) {
// 	const waMessage = encodeURIComponent(
// 		`Halo, saya ingin tanya simulasi untuk ${car.name}.`
// 	);

// 	return (
// 		<article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
// 			<div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
// 				<img
// 					src={car.image}
// 					alt={car.name}
// 					className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
// 				/>
// 				<div className="absolute left-4 top-4 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
// 					{car.type}
// 				</div>
// 			</div>

// 			<div className="space-y-5 p-6">
// 				<div className="space-y-2">
// 					<h3 className="text-2xl font-semibold tracking-tight text-slate-950">
// 						{car.name}
// 					</h3>
// 					<p className="text-lg font-semibold text-sky-700">{car.price}</p>
// 				</div>

// 				<div className="flex flex-col gap-3 sm:flex-row">
// 					<a
// 						href={car.brochureUrl}
// 						target="_blank"
// 						rel="noopener noreferrer"
// 						className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
// 					>
// 						Unduh Brosur
// 					</a>
// 					<a
// 						href={`https://wa.me/6281234567890?text=${waMessage}`}
// 						target="_blank"
// 						rel="noopener noreferrer"
// 						className="inline-flex flex-1 items-center justify-center rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
// 					>
// 						Tanya Simulasi via WA
// 					</a>
// 				</div>

// 				<Link
// 					href={`/produk/${car.slug}`}
// 					className="block text-center border border-[#002C5F] text-[#002C5F] px-4 py-2 rounded hover:bg-blue-50 transition"
// 				>
// 					Lihat Detail & Spesifikasi
// 				</Link>
// 			</div>
// 		</article>
// 	);
// }

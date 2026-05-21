"use client";

import { useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { hyundaiCars } from "@/data/cars";

type DetailTab = "price" | "spec" | "warranty";

function formatRupiah(value: number) {
	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency: "IDR",
		maximumFractionDigits: 0,
	}).format(value);
}

function IconChevron() {
	return (
		<svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
			<path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

export default function ProductDetailPage() {
	const params = useParams<{ id: string }>();
	const id = Array.isArray(params.id) ? params.id[0] : params.id;
	const car = hyundaiCars.find((item) => item.id === id);
	const imageCarouselRef = useRef<HTMLDivElement | null>(null);
	const [activeTab, setActiveTab] = useState<DetailTab>("price");
	const [tenorYears, setTenorYears] = useState(car?.creditSimulator.defaultTenorYears ?? 5);
	const [dpPercent, setDpPercent] = useState(car?.creditSimulator.defaultDpPercent ?? 20);
	const [insuranceType, setInsuranceType] = useState<"All Risk" | "Kombinasi">(
		car?.creditSimulator.insuranceTypes[0] ?? "All Risk"
	);

	const currencyFormatter = useMemo(
		() =>
			new Intl.NumberFormat("id-ID", {
				style: "currency",
				currency: "IDR",
				maximumFractionDigits: 0,
			}),
		[]
	);

	if (!car) {
		return (
			<main className="min-h-screen bg-slate-50 px-6 py-16">
				<div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
					<p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#002C5F]">
						Produk Tidak Ditemukan
					</p>
					<h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
						Detail mobil tidak tersedia
					</h1>
					<p className="mt-4 text-slate-600">
						Pastikan URL sesuai dengan id mobil seperti creta, ioniq-5, atau stargazer.
					</p>
				</div>
			</main>
		);
	}

	const totalDp = Math.round(car.creditSimulator.otr * (dpPercent / 100));
	const pokokHutang = Math.max(car.creditSimulator.otr - totalDp, 0);
	const tenorMonths = tenorYears * 12;
	const insuranceMultiplier = insuranceType === "All Risk" ? 1.08 : 1.04;
	const insuranceMonthly = Math.round((car.creditSimulator.otr * (insuranceType === "All Risk" ? 0.008 : 0.005)) / 12);
	const angsuranBulanan = Math.round((pokokHutang / tenorMonths) * insuranceMultiplier);
	const salesMessage = encodeURIComponent(
		[
			`Halo, saya ingin tanya detail untuk ${car.name}.`,
			`Harga OTR: ${currencyFormatter.format(car.creditSimulator.otr)}`,
			`DP: ${dpPercent}% (${currencyFormatter.format(totalDp)})`,
			`Tenor: ${tenorYears} tahun`,
			`Asuransi: ${insuranceType}`,
			`Asuransi / bulan: ${currencyFormatter.format(insuranceMonthly)}`,
			`Estimasi angsuran: ${currencyFormatter.format(angsuranBulanan)}/bulan`,
		].join("\n")
	);
	const salesHref = `https://wa.me/6285121546050?text=${salesMessage}`;

	const scrollImages = (direction: "left" | "right") => {
		const container = imageCarouselRef.current;
		if (!container) return;

		const scrollAmount = container.clientWidth * 0.9;
		container.scrollBy({
			left: direction === "left" ? -scrollAmount : scrollAmount,
			behavior: "smooth",
		});
	};

	return (
		<main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100">
			<section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
				<div className="grid gap-10 lg:grid-cols-2 lg:items-start">
					<div className="space-y-4">
						<div className="relative">
							<div
								ref={imageCarouselRef}
								className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth rounded-[2rem] pb-2 [scrollbar-width:none]"
							>
								{car.images.map((image, index) => (
									<div key={image} className="min-w-full snap-start overflow-hidden rounded-[2rem] bg-slate-100 shadow-sm ring-1 ring-slate-200">
										<div className="relative">
											<button
												type="button"
												onClick={() => scrollImages("left")}
												className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white shadow-lg shadow-black/10 backdrop-blur-md transition hover:bg-white/30"
												aria-label="Geser gambar ke kiri"
											>
													<span aria-hidden="true">‹</span>
												</button>
											<button
												type="button"
												onClick={() => scrollImages("right")}
												className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white shadow-lg shadow-black/10 backdrop-blur-md transition hover:bg-white/30"
												aria-label="Geser gambar ke kanan"
											>
													<span aria-hidden="true">›</span>
												</button>
											<img src={image} alt={`${car.name} ${index + 1}`} className="h-[320px] w-full object-cover sm:h-[440px]" />
										</div>
									</div>
								))}
							</div>
							<p className="mt-3 text-center text-xs text-slate-500 lg:text-left">
								Geser gambar ke kiri atau kanan untuk melihat foto lainnya.
							</p>
						</div>
					</div>

					<div className="lg:sticky lg:top-24">
						<div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-200/60 ring-1 ring-slate-200">
							<p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#002C5F]">
								Hyundai Detail
							</p>
							<h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#002C5F] sm:text-5xl">
								{car.name}
							</h1>
							<p className="mt-4 text-lg leading-8 text-slate-600">{car.tagline}</p>

							<div className="mt-6 rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
								<p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
									Harga OTR
								</p>
								<p className="mt-2 text-3xl font-bold text-[#002C5F]">{car.price}</p>
							</div>

							<div className="mt-6 grid gap-3 sm:grid-cols-2">
								<a href={salesHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#002C5F] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#002C5F]/20 transition hover:bg-[#003874]">
									Hubungi Sales
								</a>
								<a href={car.brochureUrl} download className="inline-flex items-center justify-center rounded-full border border-[#002C5F] px-6 py-4 text-sm font-semibold text-[#002C5F] transition hover:bg-blue-50">
									Download Brosur
								</a>
							</div>
						</div>
					</div>
				</div>

				<div className="mt-14">
					<div className="flex flex-wrap gap-3">
						{[
							{ key: "price", label: "Harga & Varian" },
							{ key: "spec", label: "Spesifikasi Teknis" },
							{ key: "warranty", label: "Garansi dan Layanan" },
						].map((tab) => {
							const isActive = activeTab === tab.key;
							return (
								<button key={tab.key} type="button" onClick={() => setActiveTab(tab.key as DetailTab)} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${isActive ? "bg-[#002C5F] text-white shadow-lg shadow-[#002C5F]/20" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"}`}>
									{tab.label}
									<IconChevron />
								</button>
							);
						})}
					</div>

					<div className="mt-6 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
						{activeTab === "price" && (
							<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
								{car.variants.map((variant) => (
									<article key={variant.name} className="flex h-full flex-col rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
										<p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002C5F]">Varian</p>
										<h3 className="mt-2 text-xl font-bold text-slate-900">{variant.name}</h3>
										<p className="mt-3 text-lg font-semibold text-[#002C5F]">{variant.price}</p>
										{variant.note ? <p className="mt-2 text-sm leading-6 text-slate-600">{variant.note}</p> : <p className="mt-2 text-sm leading-6 text-slate-500">Harga varian resmi untuk pilihan unit ini.</p>}
									</article>
								))}
							</div>
						)}

						{activeTab === "spec" && (
							<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
								<article className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
									<p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002C5F]">Mesin dan Performa</p>
									<div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Tipe mesin</span>
											<span className="text-right font-semibold text-slate-900">{car.engine}</span>
										</div>
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Kapasitas cc</span>
											<span className="text-right font-semibold text-slate-900">{car.engineCapacity}</span>
										</div>
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Tenaga maksimum</span>
											<span className="text-right font-semibold text-slate-900">{car.power}</span>
										</div>
										<div className="flex items-start justify-between gap-4">
											<span className="text-slate-500">Torsi maksimum</span>
											<span className="text-right font-semibold text-slate-900">{car.torque}</span>
										</div>
									</div>
								</article>

								<article className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
									<p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002C5F]">Transmisi dan Dimensi</p>
									<div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Transmisi</span>
											<span className="text-right font-semibold text-slate-900">{car.transmission}</span>
										</div>
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Panjang x Lebar x Tinggi</span>
											<span className="text-right font-semibold text-slate-900">{car.dimensions.length} x {car.dimensions.width} x {car.dimensions.height}</span>
										</div>
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Wheelbase</span>
											<span className="text-right font-semibold text-slate-900">{car.dimensions.wheelbase}</span>
										</div>
										<div className="flex items-start justify-between gap-4">
											<span className="text-slate-500">Kapasitas</span>
											<span className="text-right font-semibold text-slate-900">{car.chassis.seatingCapacity}</span>
										</div>
									</div>
								</article>

								<article className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
									<p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002C5F]">Kaki-Kaki dan Suspensi</p>
									<div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Suspensi depan</span>
											<span className="text-right font-semibold text-slate-900">{car.chassis.frontSuspension}</span>
										</div>
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Suspensi belakang</span>
											<span className="text-right font-semibold text-slate-900">{car.chassis.rearSuspension}</span>
										</div>
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Rem depan</span>
											<span className="text-right font-semibold text-slate-900">{car.chassis.frontBrake}</span>
										</div>
										<div className="flex items-start justify-between gap-4">
											<span className="text-slate-500">Rem belakang</span>
											<span className="text-right font-semibold text-slate-900">{car.chassis.rearBrake}</span>
										</div>
									</div>
								</article>

								<article className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
									<p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002C5F]">Steering dan Ringkasan</p>
									<div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Steering</span>
											<span className="text-right font-semibold text-slate-900">{car.chassis.steering}</span>
										</div>
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Fuel type</span>
											<span className="text-right font-semibold text-slate-900">{car.fuelType}</span>
										</div>
										<div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
											<span className="text-slate-500">Ringkasan</span>
											<span className="text-right font-semibold text-slate-900">{car.engine} / {car.power}</span>
										</div>
										<div className="flex items-start justify-between gap-4">
											<span className="text-slate-500">Kapasitas</span>
											<span className="text-right font-semibold text-slate-900">{car.chassis.seatingCapacity}</span>
										</div>
									</div>
								</article>
							</div>
						)}

						{activeTab === "warranty" && (
							<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
								<article className="rounded-3xl bg-[#F4F8FF] p-5 ring-1 ring-[#002C5F]/10">
									<p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002C5F]">Garansi Kendaraan</p>
									<div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
										{car.warrantyInfo.filter((item) => item.label === "Garansi Kendaraan" || item.label === "Garansi Baterai").map((item) => (
											<div key={item.label} className="flex items-start justify-between gap-4 border-b border-[#002C5F]/10 pb-3 last:border-b-0 last:pb-0">
												<span className="text-slate-500">{item.label}</span>
												<span className="text-right font-semibold text-slate-900">{item.value}</span>
											</div>
										))}
									</div>
								</article>

								<article className="rounded-3xl bg-[#F4F8FF] p-5 ring-1 ring-[#002C5F]/10">
									<p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#002C5F]">Layanan Purna Jual</p>
									<div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
										{car.warrantyInfo.filter((item) => item.label === "Gratis Jasa Servis" || item.label === "Battery Grade-In").map((item) => (
											<div key={item.label} className="flex items-start justify-between gap-4 border-b border-[#002C5F]/10 pb-3 last:border-b-0 last:pb-0">
												<span className="text-slate-500">{item.label}</span>
												<span className="text-right font-semibold text-slate-900">{item.value}</span>
											</div>
										))}
									</div>
								</article>
							</div>
						)}
					</div>
				</div>

				<div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
					<div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
						<p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#002C5F]">Smart Credit Simulator</p>
						<h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Simulasi kredit otomatis</h2>
						<p className="mt-3 text-sm leading-7 text-slate-600">
							Naikkan DP persen untuk melihat total DP dan angsuran bulanan berubah otomatis.
						</p>

						<div className="mt-8 grid gap-5 md:grid-cols-2">
							<div className="md:col-span-2">
								<div className="flex items-center justify-between text-sm font-semibold text-slate-700">
									<label htmlFor="dpPercent">DP (%)</label>
									<span>{dpPercent}%</span>
								</div>
								<input
									id="dpPercent"
									type="range"
									min="20"
									max="80"
									step="5"
									value={dpPercent}
									onChange={(event) => setDpPercent(Number(event.target.value))}
									className="mt-3 block w-full min-w-0 accent-[#002C5F]"
								/>
							</div>

							<div>
								<label htmlFor="tenorYears" className="text-sm font-semibold text-slate-700">Tenor</label>
								<select id="tenorYears" value={tenorYears} onChange={(event) => setTenorYears(Number(event.target.value))} className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none ring-0 transition focus:border-[#002C5F]">
									{Array.from({ length: 7 }, (_, index) => index + 1).map((year) => (
										<option key={year} value={year}>{year} tahun</option>
									))}
								</select>
							</div>

							<div>
								<label htmlFor="insuranceType" className="text-sm font-semibold text-slate-700">Asuransi</label>
								<select id="insuranceType" value={insuranceType} onChange={(event) => setInsuranceType(event.target.value as "All Risk" | "Kombinasi")} className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 outline-none ring-0 transition focus:border-[#002C5F]">
									{car.creditSimulator.insuranceTypes.map((type) => (
										<option key={type} value={type}>{type}</option>
									))}
								</select>
							</div>
						</div>

						<p className="mt-5 text-xs leading-6 text-slate-500">
							Simulasi ini bersifat estimasi dan dapat disesuaikan dengan skema pembiayaan aktual, biaya admin, dan promo yang sedang berlaku.
						</p>
					</div>

					<div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
						<p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#002C5F]">Tanya Sales</p>
						<h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">Kirim hasil simulasi langsung</h3>
						<p className="mt-3 text-sm leading-7 text-slate-600">
							Gunakan tombol di bawah untuk mengirim ringkasan harga, DP, tenor, dan angsuran ke sales.
						</p>

						<div className="mt-6 rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
							<div className="grid gap-3 sm:grid-cols-2">
								<article className="min-w-0 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
									<p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Harga OTR</p>
									<p className="mt-2 break-words text-sm font-bold leading-tight text-slate-900 sm:text-base lg:text-lg">{formatRupiah(car.creditSimulator.otr)}</p>
								</article>
								<article className="min-w-0 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
									<p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">DP Murni</p>
									<p className="mt-2 break-words text-sm font-bold leading-tight text-slate-900 sm:text-base lg:text-lg">{formatRupiah(totalDp)}</p>
								</article>
								<article className="min-w-0 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
									<p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Pokok Hutang</p>
									<p className="mt-2 break-words text-sm font-bold leading-tight text-slate-900 sm:text-base lg:text-lg">{formatRupiah(pokokHutang)}</p>
								</article>
								<article className="min-w-0 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
									<p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Angsuran / Bulan</p>
									<p className="mt-2 break-words text-sm font-bold leading-tight text-slate-900 sm:text-base lg:text-lg">{formatRupiah(angsuranBulanan)}</p>
								</article>
							</div>

							<div className="mt-4 grid gap-3 sm:grid-cols-2">
								<div className="rounded-2xl bg-white px-4 py-3 ring-1 ring-slate-200">
									<p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Tenor</p>
									<p className="mt-1 text-sm font-semibold text-slate-900">{tenorYears} tahun</p>
								</div>
								<div className="rounded-2xl bg-white px-4 py-3 ring-1 ring-slate-200">
									<p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Asuransi / Bulan</p>
									<p className="mt-1 text-sm font-semibold text-slate-900">{formatRupiah(insuranceMonthly)}</p>
								</div>
							</div>
						</div>

						<a href={salesHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#002C5F] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#002C5F]/20 transition hover:bg-[#003874]">
							Tanya Sales untuk Detail Kredit
						</a>
					</div>
				</div>

				<div className="mt-14">
					<div className="max-w-2xl">
						<p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#002C5F]">Top Features</p>
						<h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Fitur unggulan yang membuat pengalaman berkendara lebih premium</h2>
					</div>

					<div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
						{car.topFeatures.map((feature) => (
							<article key={feature.title} className="rounded-[1.75rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
								<div className="flex items-center gap-3">
									<span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#002C5F]/10">
										<IconChevron />
									</span>
									<h3 className="text-lg font-bold text-slate-900">{feature.title}</h3>
								</div>
								<p className="mt-4 text-sm leading-7 text-slate-600">{feature.description}</p>
							</article>
						))}
					</div>
				</div>
			</section>
		</main>
	);
}
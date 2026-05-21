export type HyundaiCar = {
	id: string;
	name: string;
	price: string;
	tagline: string;
	brochureUrl: string;
	variants: Array<{
		name: string;
		price: string;
		note?: string;
	}>;
	engine: string;
	power: string;
	torque: string;
	engineCapacity: string;
	fuelType: string;
	transmission: string;
	dimensions: {
		length: string;
		width: string;
		height: string;
		wheelbase: string;
	};
	chassis: {
		frontSuspension: string;
		rearSuspension: string;
		frontBrake: string;
		rearBrake: string;
		steering: string;
		seatingCapacity: string;
	};
	images: string[];
	warrantyInfo: Array<{
		label: string;
		value: string;
	}>;
	topFeatures: Array<{
		title: string;
		description: string;
	}>;
	creditSimulator: {
		otr: number;
		defaultDpPercent: number;
		defaultTenorYears: number;
		insuranceTypes: Array<"All Risk" | "Kombinasi">;
	};
};

export const hyundaiCars: HyundaiCar[] = [
	{
		id: "creta",
		name: "Hyundai Creta",
		price: "Mulai Rp 392.000.000",
		tagline: "SUV modern dengan desain tegas, fitur canggih, dan kenyamanan premium.",
		brochureUrl: "/brochures/creta.pdf",
		variants: [
			{ name: "Active MT", price: "Rp 392.000.000" },
			{ name: "Trend MT", price: "Rp 412.000.000" },
			{ name: "Style IVT", price: "Rp 435.000.000", note: "Varian favorit keluarga" },
			{ name: "Prime IVT", price: "Rp 460.000.000", note: "Fitur paling lengkap" },
		],
		engine: "1.5L Smartstream",
		power: "115 PS",
		torque: "143.8 Nm",
		engineCapacity: "1.497 cc",
		fuelType: "Bensin",
		transmission: "IVT / Manual",
		dimensions: {
			length: "4.315 mm",
			width: "1.790 mm",
			height: "1.630 mm",
			wheelbase: "2.610 mm",
		},
		chassis: {
			frontSuspension: "MacPherson Strut",
			rearSuspension: "Coupled Torsion Beam Axle",
			frontBrake: "Disc",
			rearBrake: "Disc",
			steering: "Electric Power Steering",
			seatingCapacity: "5 penumpang",
		},
		images: [
			"/images/produk/creta.jpg",
			"/images/testimonials/testimoni1.jpg",
			"/images/testimonials/testimoni2.jpg",
		],
		warrantyInfo: [
			{ label: "Garansi Kendaraan", value: "4 Tahun / 100.000 KM" },
			{ label: "Garansi Baterai", value: "Tidak tersedia untuk mesin bensin" },
			{ label: "Gratis Jasa Servis", value: "4 Tahun / 60.000 KM" },
			{ label: "Battery Grade-In", value: "Tidak tersedia" },
		],
		topFeatures: [
			{
				title: "Hyundai SmartSense",
				description: "Fitur keselamatan pintar untuk membantu berkendara lebih aman dan percaya diri.",
			},
			{
				title: "Panoramic Sunroof",
				description: "Memberikan nuansa kabin yang lebih lapang dan eksklusif.",
			},
			{
				title: "Digital Instrument Cluster",
				description: "Tampilan modern yang informatif dan mudah dibaca.",
			},
			{
				title: "Wireless Charging",
				description: "Pengisian daya lebih praktis tanpa kabel.",
			},
		],
		creditSimulator: {
			otr: 392000000,
			defaultDpPercent: 20,
			defaultTenorYears: 5,
			insuranceTypes: ["All Risk", "Kombinasi"],
		},
	},
	{
		id: "ioniq-5",
		name: "Hyundai Ioniq 5",
		price: "Mulai Rp 809.000.000",
		tagline: "EV futuristik dengan performa responsif dan pengalaman berkendara kelas atas.",
		brochureUrl: "/brochures/ioniq-5.pdf",
		variants: [
			{ name: "Prime Standard Range", price: "Rp 808.000.000" },
			{ name: "Prime Long Range", price: "Rp 870.000.000", note: "Jarak tempuh lebih jauh" },
			{ name: "Signature Long Range", price: "Rp 920.000.000" },
		],
		engine: "Electric Motor",
		power: "217 PS",
		torque: "350 Nm",
		engineCapacity: "Setara EV",
		fuelType: "Listrik",
		transmission: "Single Speed Reduction Gear",
		dimensions: {
			length: "4.635 mm",
			width: "1.890 mm",
			height: "1.605 mm",
			wheelbase: "3.000 mm",
		},
		chassis: {
			frontSuspension: "MacPherson Strut",
			rearSuspension: "Multi-link",
			frontBrake: "Ventilated Disc",
			rearBrake: "Disc",
			steering: "Motor Driven Power Steering",
			seatingCapacity: "5 penumpang",
		},
		images: [
			"/images/produk/ioniq.png",
			"/images/testimonials/testimoni1.jpg",
			"/images/testimonials/testimoni2.jpg",
		],
		warrantyInfo: [
			{ label: "Garansi Kendaraan", value: "4 Tahun / 100.000 KM" },
			{ label: "Garansi Baterai", value: "8 Tahun / 160.000 KM" },
			{ label: "Gratis Jasa Servis", value: "5 Tahun / 75.000 KM" },
			{ label: "Battery Grade-In", value: "Tersedia sesuai program" },
		],
		topFeatures: [
			{
				title: "800V Ultra-Fast Charging",
				description: "Pengisian daya cepat untuk mobilitas yang lebih efisien.",
			},
			{
				title: "Vehicle-to-Load",
				description: "Mendukung suplai daya untuk perangkat eksternal saat dibutuhkan.",
			},
			{
				title: "Relaxation Seats",
				description: "Kursi nyaman untuk perjalanan jarak jauh.",
			},
			{
				title: "Sustainable Interior",
				description: "Material kabin modern yang mendukung gaya hidup ramah lingkungan.",
			},
		],
		creditSimulator: {
			otr: 808000000,
			defaultDpPercent: 25,
			defaultTenorYears: 5,
			insuranceTypes: ["All Risk", "Kombinasi"],
		},
	},
	{
		id: "stargazer",
		name: "Hyundai Stargazer",
		price: "Mulai Rp 258.000.000",
		tagline: "MPV keluarga dengan ruang lega, desain elegan, dan fitur lengkap.",
		brochureUrl: "/brochures/stargazer.pdf",
		variants: [
			{ name: "Active MT", price: "Rp 258.000.000" },
			{ name: "Trend MT", price: "Rp 274.000.000" },
			{ name: "Style IVT", price: "Rp 294.000.000" },
			{ name: "Prime IVT", price: "Rp 319.000.000", note: "Fitur paling lengkap" },
		],
		engine: "1.5L Smartstream",
		power: "115 PS",
		torque: "143.8 Nm",
		engineCapacity: "1.497 cc",
		fuelType: "Bensin",
		transmission: "IVT / Manual",
		dimensions: {
			length: "4.460 mm",
			width: "1.780 mm",
			height: "1.695 mm",
			wheelbase: "2.780 mm",
		},
		chassis: {
			frontSuspension: "MacPherson Strut",
			rearSuspension: "Coupled Torsion Beam Axle",
			frontBrake: "Disc",
			rearBrake: "Disc",
			steering: "Electric Power Steering",
			seatingCapacity: "7 penumpang",
		},
		images: [
			"/images/produk/stargazer.jpg",
			"/images/testimonials/testimoni1.jpg",
			"/images/testimonials/testimoni2.jpg",
		],
		warrantyInfo: [
			{ label: "Garansi Kendaraan", value: "4 Tahun / 100.000 KM" },
			{ label: "Garansi Baterai", value: "Tidak tersedia untuk mesin bensin" },
			{ label: "Gratis Jasa Servis", value: "3 Tahun / 45.000 KM" },
			{ label: "Battery Grade-In", value: "Tidak tersedia" },
		],
		topFeatures: [
			{
				title: "Smart Cruise Control",
				description: "Membantu menjaga kecepatan secara lebih nyaman di perjalanan panjang.",
			},
			{
				title: "Captain Seat",
				description: "Kenyamanan ekstra untuk penumpang baris kedua.",
			},
			{
				title: "Rear AC Vent",
				description: "Sirkulasi udara kabin lebih merata untuk seluruh penumpang.",
			},
			{
				title: "Touchscreen Head Unit",
				description: "Sistem hiburan modern dengan konektivitas praktis.",
			},
		],
		creditSimulator: {
			otr: 258000000,
			defaultDpPercent: 20,
			defaultTenorYears: 5,
			insuranceTypes: ["All Risk", "Kombinasi"],
		},
	},
];
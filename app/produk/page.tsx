"use client";

import { redirect } from "next/navigation";
import { hyundaiCars } from "@/data/cars";

export default function ProdukPage() {
	redirect(`/produk/${hyundaiCars[0]?.id ?? "creta"}`);
}
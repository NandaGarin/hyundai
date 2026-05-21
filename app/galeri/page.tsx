"use client";

import { useEffect, useMemo, useState } from "react";

type GalleryCategory = "Pameran" | "Delivery" | "Kegiatan Resmi";

type GalleryItem = {
  id: number;
  title: string;
  category: GalleryCategory;
  image: string;
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Serah Terima Hyundai Creta",
    category: "Delivery",
    image: "/images/testimonials/testimoni1.jpg",
  },
  {
    id: 2,
    title: "Pameran Hyundai Stargazer",
    category: "Pameran",
    image: "/images/produk/stargazer.jpg",
  },
  {
    id: 3,
    title: "Kegiatan Resmi Bersama Customer",
    category: "Kegiatan Resmi",
    image: "/images/testimonials/testimoni2.jpg",
  },
  {
    id: 4,
    title: "Serah Terima Hyundai Ioniq",
    category: "Delivery",
    image: "/images/produk/ioniq.png",
  },
  {
    id: 5,
    title: "Hyundai Creta di Booth Pameran",
    category: "Pameran",
    image: "/images/produk/creta.jpg",
  },
  {
    id: 6,
    title: "Dokumentasi Kegiatan Resmi",
    category: "Kegiatan Resmi",
    image: "/images/profil/profil.jpg",
  },
];

const filterOptions = ["All", "Pameran", "Delivery", "Kegiatan Resmi"] as const;
type FilterOption = (typeof filterOptions)[number];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100">
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            Dokumentasi
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#002C5F] sm:text-5xl">
            Galeri Kegiatan Resmi
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Dokumentasi kegiatan, pameran, dan serah terima Hyundai yang
            menunjukkan pengalaman pelayanan profesional dan terpercaya.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {filterOptions.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "border-[#002C5F] bg-[#002C5F] text-white shadow-lg shadow-[#002C5F]/20"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedImage(item)}
              className="group overflow-hidden rounded-3xl bg-white text-left shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-300 ease-in-out group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#002C5F] backdrop-blur">
                  {item.category}
                </div>
              </div>

              <div className="p-5">
                <h2 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Klik untuk melihat gambar lebih besar
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-slate-900/80 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Tutup
            </button>

            <div className="grid gap-0 md:grid-cols-[1.5fr_1fr]">
              <div className="bg-slate-950">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="h-full w-full max-h-[80vh] object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#002C5F]">
                    {selectedImage.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                    {selectedImage.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    Dokumentasi kegiatan Hyundai dalam tampilan lightbox yang
                    bersih, nyaman dilihat, dan fokus pada visual utama.
                  </p>
                </div>

                <p className="mt-8 text-xs uppercase tracking-[0.25em] text-slate-400">
                  Klik area gelap untuk menutup
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
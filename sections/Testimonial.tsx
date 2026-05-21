"use client";

import { useMemo, useRef, useState } from "react";

type Testimonial = {
    id: number;
    customerName: string;
    carModel: string;
    image: string;
};

const testimonials: Testimonial[] = [
    {
        id: 1,
        customerName: "Pelanggan Hyundai",
        carModel: "Hyundai Creta",
        image: "/images/testimonials/testimoni1.jpg",
    },
    {
        id: 2,
        customerName: "Pelanggan Hyundai",
        carModel: "Hyundai Stargazer",
        image: "/images/testimonials/testimoni2.jpg",
    },
    {
        id: 3,
        customerName: "Pelanggan Hyundai",
        carModel: "Hyundai Ioniq 5",
        image: "/images/testimonials/3.jpg",
    },
    {
        id: 4,
        customerName: "Pelanggan Hyundai",
        carModel: "Hyundai Palisade",
        image: "/images/testimonials/4.jpg",
    },
    {
        id: 5,
        customerName: "Pelanggan Hyundai",
        carModel: "Hyundai Creta",
        image: "/images/testimonials/5.jpg",
    },
];

export default function Testimonial() {
    const [isPaused, setIsPaused] = useState(false);
    const mobileSliderRef = useRef<HTMLDivElement | null>(null);

    const duplicatedTestimonials = [...testimonials, ...testimonials];

    const mobileTestimonials = useMemo(() => testimonials, []);

    const scrollMobileSlider = (direction: "left" | "right") => {
        const container = mobileSliderRef.current;
        if (!container) return;

        const cardWidth = container.clientWidth * 0.84;
        container.scrollBy({
            left: direction === "left" ? -cardWidth : cardWidth,
            behavior: "smooth",
        });
    };

    return (
        <section id="testimoni" className="bg-slate-50 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#002C5F]">
                        Customer Satisfaction
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#002C5F] sm:text-4xl">
                        Bukti Kepuasan Pelanggan
                    </h2>
                    <p className="mt-4 text-base leading-7 text-slate-600">
                        Lihat momen bahagia pelanggan kami saat menerima unit Hyundai impian mereka. Kepercayaan Anda adalah prioritas utama kami.
                    </p>
                </div>

                <div className="mt-12">
                    <div className="relative md:hidden">
                        <div
                            ref={mobileSliderRef}
                            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none]"
                        >
                            {mobileTestimonials.map((testimonial) => (
                                <div key={testimonial.id} className="min-w-[84%] snap-start">
                                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl">
                                        <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                                            <button
                                                type="button"
                                                onClick={() => scrollMobileSlider("left")}
                                                className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white shadow-lg shadow-black/10 backdrop-blur-md transition hover:bg-white/30"
                                                aria-label="Geser testimoni ke kiri"
                                            >
                                                <span aria-hidden="true">‹</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => scrollMobileSlider("right")}
                                                className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white shadow-lg shadow-black/10 backdrop-blur-md transition hover:bg-white/30"
                                                aria-label="Geser testimoni ke kanan"
                                            >
                                                <span aria-hidden="true">›</span>
                                            </button>
                                            <img
                                                src={testimonial.image}
                                                alt={`${testimonial.customerName} - ${testimonial.carModel}`}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                            <div className="absolute left-4 top-4 rounded-full bg-[#002C5F]/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                                                {testimonial.carModel}
                                            </div>
                                        </div>

                                        <div className="space-y-2 p-4">
                                            <p className="text-sm font-semibold tracking-tight text-slate-950">
                                                {testimonial.customerName}
                                            </p>
                                            <p className="text-xs font-medium text-[#002C5F]">
                                                Geser kanan atau kiri untuk melihat testimoni lain
                                            </p>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div
                        className="hidden overflow-hidden rounded-3xl pb-4 md:block"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <div
                            className={`flex gap-6 ${isPaused ? "" : "animate-marquee"}`}
                            style={{
                                animation: isPaused ? "none" : "marquee 30s linear infinite",
                            }}
                        >
                        {duplicatedTestimonials.map((testimonial, index) => (
                            <div
                                key={`${testimonial.id}-${index}`}
                                className="flex-shrink-0 w-80"
                            >
                                <article className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl h-full flex flex-col">
                                    <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                                        <img
                                            src={testimonial.image}
                                            alt={`${testimonial.customerName} - ${testimonial.carModel}`}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                        <div className="absolute left-4 top-4 rounded-full bg-[#002C5F]/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                                            {testimonial.carModel}
                                        </div>
                                    </div>

                                    <div className="space-y-2 p-4 flex-grow flex flex-col justify-end">
                                        <p className="text-sm font-semibold tracking-tight text-slate-950">
                                            {testimonial.customerName}
                                        </p>
                                        <p className="text-xs text-[#002C5F] font-medium">
                                            Terima Unit Hyundai
                                        </p>
                                    </div>
                                </article>
                            </div>
                        ))}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }
            `}</style>
        </section>
    );
}

import { Benefits, Hero, ProductList, Promo, Testimonial } from "@/sections";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Hero />
      <Benefits />
      <ProductList />
      <Promo />
      <Testimonial />
    </main>
  );
}

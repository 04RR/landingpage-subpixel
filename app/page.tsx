import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import ProductRisk from "@/components/sections/ProductRisk";
import ProductDeformation from "@/components/sections/ProductDeformation";
import Wedge from "@/components/sections/Wedge";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Problem />
        <ProductRisk />
        <ProductDeformation />
        <Wedge />
        <Footer />
      </main>
    </>
  );
}

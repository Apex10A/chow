import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";
import { OrderBar } from "@/components/OrderBar";

export default function Home() {
  return (
    <>
      <Hero />
      <main id="main" className="pb-32">
        <Menu />
      </main>
      <OrderBar />
    </>
  );
}

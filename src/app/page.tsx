import { FindUs } from "@/components/FindUs";
import { Hero } from "@/components/Hero";
import { HowToOrder } from "@/components/HowToOrder";
import { Menu } from "@/components/Menu";
import { OrderBar } from "@/components/OrderBar";

export default function Home() {
  return (
    <>
      <Hero />
      <main id="main">
        <Menu />
        <HowToOrder />
        <FindUs />
      </main>
      <OrderBar />
    </>
  );
}

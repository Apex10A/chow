import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";

export default function Home() {
  return (
    <>
      <Hero />
      <main id="main" className="pb-32">
        <Menu />
      </main>
    </>
  );
}

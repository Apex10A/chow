import { brand } from "@/config/brand";

const steps = [
  {
    title: "Pick your food",
    body: "Tap Add on anything you fancy. Use + and − to change how many.",
  },
  {
    title: "Send it on WhatsApp",
    body: "Tap Order on WhatsApp. Your order is typed out for you. Just add your name and address.",
  },
  {
    title: "Pay and enjoy",
    body: brand.paymentNote,
  },
];

export function HowToOrder() {
  return (
    <section id="how-to-order" aria-labelledby="how-title" className="relative isolate mt-20 overflow-hidden bg-ink text-background">
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.09] mix-blend-overlay" />
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-sm font-bold tracking-[0.18em] text-accent uppercase">Easy as 1, 2, 3</p>
        <h2 id="how-title" className="mt-1 text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
          How to <em className="font-serif font-normal text-accent">order</em>
        </h2>

        <ol className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4 sm:flex-col">
              <span
                aria-hidden="true"
                className="grid size-14 shrink-0 -rotate-3 place-items-center rounded-2xl bg-accent font-display text-3xl font-extrabold text-on-accent"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-2xl leading-tight font-extrabold">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed opacity-85">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

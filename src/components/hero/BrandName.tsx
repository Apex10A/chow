import { brand } from "@/config/brand";

/**
 * The vendor name, set like a printed menu: if it contains " & ", the "&" drops to the second
 * line in the italic serif accent ("Ember / & Pepper"). Other names render as-is.
 */
export function BrandName() {
  const [first, ...rest] = brand.name.split(/\s+&\s+/);
  if (rest.length === 0) return <>{brand.name}</>;
  return (
    <>
      <span className="block">{first}</span>{" "}
      <span className="block">
        <span className="mr-[0.08em] font-serif text-[1.08em] font-normal text-accent italic">&amp;</span>{" "}
        {rest.join(" & ")}
      </span>
    </>
  );
}

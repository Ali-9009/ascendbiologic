// Three proof points under the hero buttons, presented as one frosted panel:
// each item has a tinted icon tile, a bold value and a short label.
const trustPoints = [
  { value: "99%+", label: "Verified purity", icon: "/icons/content.json" },
  { value: "Same-Day", label: "Shipping", icon: "/icons/truck.json" },
  { value: "USA", label: "Lab tested", icon: "/icons/sterility.json" },
];

export default function HeroTrustPoints() {
  return (
    <>
      <ul
        aria-label="Product and shipping standards"
        className="hero-trust-points mx-auto mt-4 grid w-full max-w-[520px] grid-cols-3 rounded-2xl border border-white/80 bg-white/70 p-1.5 sm:mt-7 shadow-[0_1px_0_rgb(255_255_255/90%)_inset,0_12px_30px_-12px_rgb(16_108_106/25%)] backdrop-blur-md sm:rounded-[22px] sm:p-2.5 lg:mx-0 lg:mt-9 lg:max-w-[470px] xl:max-w-[520px]"
      >
        {trustPoints.map(({ value, label, icon }) => (
          <li
            key={label}
            className="hero-trust-point flex min-w-0 flex-col items-center gap-1 px-1 py-1.5 text-center sm:flex-row sm:gap-3 sm:px-3 sm:py-2.5 sm:text-left"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-[linear-gradient(145deg,#ffffff_0%,#e5f6f5_60%,#c9eeeb_100%)] shadow-[inset_0_2px_2px_rgb(255_255_255/90%),0_4px_10px_rgb(45_183_176/12%)] sm:size-11 sm:rounded-xl">
              <lord-icon
                src={icon}
                trigger="loop"
                delay="1800"
                colors="primary:#106c6a,secondary:#2db7b0"
                aria-hidden="true"
                className="block size-5 sm:size-7"
              />
            </span>

            <span className="min-w-0">
              <strong className="font-heading block text-[14px] leading-tight font-extrabold tracking-[-0.03em] whitespace-nowrap text-secondary sm:text-[17px]">
                {value}
              </strong>
              <span className="block text-[10.5px] leading-snug sm:mt-0.5 font-medium whitespace-nowrap text-muted sm:text-[13px]">
                {label}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

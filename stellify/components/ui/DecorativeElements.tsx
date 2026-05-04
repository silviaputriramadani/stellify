import Image from "next/image";

export function DecorativeElements() {
  return (
    <>
      <span className="ornament-float pointer-events-none absolute left-6 top-10 text-4xl text-[var(--accent-gold)]">
        *
      </span>
      <span className="ornament-float pointer-events-none absolute right-10 top-24 text-3xl text-[var(--accent-mint)]">
        +
      </span>
      <Image
        src="/svg/butterfly.svg"
        alt=""
        width={180}
        height={180}
        className="pointer-events-none absolute left-0 top-0 opacity-40"
      />
      <Image
        src="/svg/floral.svg"
        alt=""
        width={160}
        height={160}
        className="pointer-events-none absolute right-0 top-0 opacity-35"
      />
      <Image
        src="/svg/swirl.svg"
        alt=""
        width={260}
        height={100}
        className="pointer-events-none absolute bottom-0 left-0 opacity-40"
      />
      <Image
        src="/svg/swirl.svg"
        alt=""
        width={260}
        height={100}
        className="pointer-events-none absolute bottom-0 right-0 scale-x-[-1] opacity-40"
      />
    </>
  );
}

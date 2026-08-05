import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-6">
      <Image
        src="/images/hero/hero.png"
        alt="Hero Banner"
        width={1280}
        height={550}
        priority
        className="w-full h-auto rounded-2xl"
      />
    </section>
  );
}
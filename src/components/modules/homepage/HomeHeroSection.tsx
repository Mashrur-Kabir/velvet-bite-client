import * as motion from "framer-motion/client";
import Image from "next/image";
import { HeroSearch } from "@/components/modules/homepage/HeroSearch";

export function HomeHeroSection() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center px-6 py-20">
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/images/home/homeWallpaper.png"
          alt="Velvet Bite Background"
          fill
          className="object-cover brightness-[0.35]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background" />
      </div>

      <div className="container relative z-10 mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ease: [0.16, 1, 0.3, 1],
            duration: 1.2,
            opacity: { duration: 0.6 },
          }}
          className="max-w-4xl transform-gpu backface-hidden will-change-[transform,opacity]"
        >
          <h1 className="mb-6 text-6xl font-extrabold tracking-tight text-[#F3E9DC] md:text-8xl">
            Savor the{" "}
            <span className="text-primary font-serif italic">Velvet</span> in
            Every Bite
          </h1>
          <p className="mb-10 text-[13px] md:text-[15px] text-[#F3E9DC]/60 font-medium uppercase tracking-[0.25em] leading-relaxed max-w-2xl mx-auto">
            Real-time flavors from the best local kitchens, delivered to your
            doorstep.
          </p>
          <HeroSearch />
        </motion.div>
      </div>
    </section>
  );
}

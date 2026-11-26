"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col lg:flex-row items-center justify-center relative overflow-hidden bg-[#fdefec]">
      <div className="container mx-auto px-6 pt-32 pb-8 sm:pt-24 lg:pb-56 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="min-w-0"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Crafting <span className="text-primary">Extraordinary</span> Gaming Experiences
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Welcome to Ingveri Cat, where creativity meets technology. We develop stunning games for iOS, Android, Mobile, and Desktop platforms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#portfolio">
                <Button size="lg" className="bg-primary hover:bg-primary-hover">
                  View Our Games
                </Button>
              </a>
              <a href="#contact">
                <Button size="lg" variant="outline">
                  Get in Touch
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center lg:justify-start min-w-0"
          >
            <motion.img
              src="/hero-cat.webp"
              alt="Ingveri Cat mascot sitting on a floating island with a game controller"
              width={705}
              height={900}
              className="w-full max-w-[360px] lg:max-w-[310px] h-auto"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </div>

      {/* Game dioramas: a strip under the text on small screens, a full background on large ones */}
      <img
        src="/hero-bg.webp"
        alt=""
        width={1536}
        height={1024}
        className="w-full aspect-[4/1] object-cover object-[center_82%] [mask-image:linear-gradient(to_bottom,transparent,black_35%)] lg:absolute lg:inset-0 lg:h-full lg:aspect-auto lg:object-[center_60%] lg:[mask-image:none]"
      />
    </section>
  );
}
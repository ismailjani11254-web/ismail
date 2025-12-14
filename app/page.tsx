"use client";

import { SmoothScrollWrapper } from "@/components/SmoothScrollWrapper";
import { Hero } from "@/components/sections/Hero";
import { Featured } from "@/components/sections/Featured";
import { Mission } from "@/components/sections/Mission";
import { Community } from "@/components/sections/Community";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScrollWrapper>
      <main className="bg-black">
        <Hero />
        <Featured />
        <Mission />
        <Community />
        <FinalCTA />
        <Footer />
      </main>
    </SmoothScrollWrapper>
  );
}

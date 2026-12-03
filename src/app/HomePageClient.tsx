"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

import SceneController from "@/components/scenes/SceneController";
import HeroScene from "@/components/scenes/01_HeroScene";

// Lazy-load heavy scenes — only load when user starts scrolling
const ContentCreationScene = dynamic(() => import("@/components/scenes/02_ContentCreationScene"), { ssr: false });
const EditingScene = dynamic(() => import("@/components/scenes/03_EditingScene"), { ssr: false });
const SocialMediaScene = dynamic(() => import("@/components/scenes/04_SocialMediaScene"), { ssr: false });
const WebDesignScene = dynamic(() => import("@/components/scenes/05_WebDesignScene"), { ssr: false });
const DevelopmentScene = dynamic(() => import("@/components/scenes/06_DevelopmentScene"), { ssr: false });
const MarketingScene = dynamic(() => import("@/components/scenes/07_MarketingScene"), { ssr: false });

import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

import CameraInterface from "@/components/scenes/CameraInterface";

export default function HomePageClient() {
  const [cameraModeActive, setCameraModeActive] = useState(false);

  // Lock scroll on the body only when camera mode is explicitly opened
  useEffect(() => {
    if (cameraModeActive) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [cameraModeActive]);

  return (
    <>
      {/* Interactive Camera Mode (optional overlay) */}
      <AnimatePresence>
        {cameraModeActive && (
          <CameraInterface onEnterSite={() => setCameraModeActive(false)} />
        )}
      </AnimatePresence>
      
      {/* Main Site Content — immediately visible */}
      <div className="w-full">
        <SceneController>
          <HeroScene />
          <ContentCreationScene />
          <EditingScene />
          <SocialMediaScene />
          <WebDesignScene />
          <DevelopmentScene />
          <MarketingScene />
        </SceneController>

        <Services />
        <Portfolio />
        <Process />
        <About />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

"use client";

import React, { useState, useEffect } from "react";

import { TimelineSection } from "./sections/timeline";
import TextRevealByWord from "@/components/ui/text-reveal";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { FeaturesSection } from "./sections/features";
import ProjectsSection from "./sections/projects";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { useBreakpoint } from "@/hooks/tailwind";

export default function HomePage({ theme }: any) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [ready, setReady] = useState(false);
  const isDesktop = useBreakpoint("sm");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    setReady(true);
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (!ready) return <></>;

  return (
    <>
      <div className="max-w-7xl mx-auto px-10 py-5">
        <AuroraBackground
          style={{
            position: "fixed",
            width: "100%",
            height: "100%",
            zIndex: -1,
          }}
        >
          ""
        </AuroraBackground>
        {/* <button
        onClick={toggleDarkMode}
        className="p-2 bg-primary text-primary-foreground rounded"
      >
        {isDarkMode ? "Light Mode" : "Dark Mode"}
      </button> */}
        <BackgroundBeams />
        <TextRevealByWord
          text={`Hi there! Principal product engineer & Interaction Design Lead is here.`}
        />

        <ProjectsSection />

        {!isDesktop && <ProjectsSection />}
        <TimelineSection />
        <FeaturesSection />
      </div>
      {/* 
      <div className="max-w-7xl mx-auto px-10 py-5">
      
      </div> */}
    </>
  );
}

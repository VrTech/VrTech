"use client";

import { useState, useEffect, useRef } from "react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import ProjectsSection from "@/app/sections/projects";
import { BackgroundBeams } from "@/components/ui/background-beams";
import TextRevealByWord from "@/components/ui/text-reveal";
import { FeaturesSection } from "./sections/features";
import { TimelineSection } from "./sections/timeline";
import { EducationTimelineSection } from "./sections/educationTimeline";
import ProfileSection from "./sections/profile";
import R3f from "./sections/r3f";
import { DotPatternLinearGradient } from "@/components/ui/dot-pattern";
import { Dock } from "@/components/ui/dock";
import DockMenu from "./sections/dockMenu";

export default function HomePage({ theme }: any) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [ready, setReady] = useState(false);
  const [showAuroraBackground, setShowAuroraBackground] = useState(false);
  const projectsSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    setReady(true);
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      if (projectsSectionRef.current) {
        const rect = projectsSectionRef.current.getBoundingClientRect();
        const isVisible = rect.top * 1.5 < window.innerHeight;
        setShowAuroraBackground(isVisible);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (!ready) return <></>;

  return (
    <>
      <R3f />
      <div
        className={`
          fixed w-full h-full z-[-1] transition-opacity duration-700 
          ${showAuroraBackground ? "opacity-100" : "opacity-0"}
        `}
      >
        <AuroraBackground
          style={{
            position: "fixed",
            minWidth: "1440px",
            width: "100%",
            height: "100%",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: -10,
          }}
        >
          <></>
        </AuroraBackground>
      </div>
      <div className="max-w-7xl mx-auto px-10 py-5">
        {/* <BackgroundBeams /> */}
        <TextRevealByWord
          text={`Hi there! Principal product engineer & Interaction Design Lead is here.`}
        />
        <DotPatternLinearGradient
          className={` ${showAuroraBackground ? "opacity-0" : "opacit-100"}`}
        />

        <ProjectsSection ref={projectsSectionRef} />
        <TimelineSection />
        <FeaturesSection />
        <EducationTimelineSection />
        <ProfileSection />
        <DockMenu />
      </div>
    </>
  );
}

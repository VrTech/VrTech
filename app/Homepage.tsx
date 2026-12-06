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
import dynamic from "next/dynamic";
import { DotPatternLinearGradient } from "@/components/ui/dot-pattern";
import { Dock } from "@/components/ui/dock";
import DockMenu from "./sections/dockMenu";
import { v2Copy } from "./sections/v2copy";

// loaded separately, so /v2 never downloads three.js and the homepage never downloads OGL
const R3f = dynamic(() => import("./sections/r3f"), { ssr: false });
const HeroLite = dynamic(() => import("./sections/heroLite"), { ssr: false });
const SelectedWorkSection = dynamic(() => import("./sections/selectedWork").then((m) => m.SelectedWorkSection), { ssr: false });

export default function HomePage({ theme, v2 }: any) {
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
      {v2 ? <HeroLite /> : <R3f />}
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
          text={v2 ? v2Copy.reveal : `Hi there! Principal product engineer & Interaction Design Lead is here.`}
        />
        <DotPatternLinearGradient
          className={` ${showAuroraBackground ? "opacity-0" : "opacit-100"}`}
        />

        {v2 && <SelectedWorkSection />}
        <ProjectsSection ref={projectsSectionRef} v2={v2} />
        <TimelineSection v2={v2} />
        <FeaturesSection v2={v2} />
        <EducationTimelineSection />
        <ProfileSection v2={v2} />
        <DockMenu />
      </div>
    </>
  );
}

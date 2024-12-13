"use client"

import React, { useState, useEffect } from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
  IconArrowWaveRightUp,
  IconBoxAlignRightFilled,
  IconBoxAlignTopLeft,
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
  IconTableColumn,
} from "@tabler/icons-react";

import { TimelineSection } from "./sections/timeline";
import TextRevealByWord from "@/components/ui/text-reveal";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { FeaturesSection } from "./sections/features";

export default function BentoGridSecondDemo() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="max-w-7xl mx-auto px-10 py-5">
      {/* <button
        onClick={toggleDarkMode}
        className="p-2 bg-primary text-primary-foreground rounded"
      >
        {isDarkMode ? "Light Mode" : "Dark Mode"}
      </button> */}
      <BackgroundBeams  />
      <TextRevealByWord text={`Hi there! Principal product engineer & Interaction Design Lead is here.`} />

      <div className="max-w-7xl mx-auto py-10 px-4 md:px-8 lg:px-10">
        <h2 className="text-lg md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
          Abilities & Technical Skills
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 max-w-lg">
          As a principal product engineer & Interaction Design Lead, I bring a
          diverse skill set to the table, combining my expertise in UI/UX design,
          frontend and backend development.
        </p>
      </div>

      <BentoGrid className="mx-auto">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            highlight={item.highlight}
            className={`col-span-1 md:col-span-${item.span || 1}`}
            icon={item.icon}
          />
        ))}
      </BentoGrid>
      <TimelineSection />
      <div className="max-w-7xl mx-auto py-10 px-4 md:px-8 lg:px-10">
        <h2 className="text-lg md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
          Abilities & Technical Skills
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 max-w-lg">
          As a principal product engineer & Interaction Design Lead, I bring a
          diverse skill set to the table, combining my expertise in UI/UX design,
          frontend and backend development.
        </p>
      </div>
      <FeaturesSection/>
    </div>
  );
}

const Skeleton = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl   dark:bg-dot-white/[0.2] bg-dot-black/[0.2] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]  border border-transparent dark:border-white/[0.2] bg-neutral-100 dark:bg-black"></div>
);

const items = [
  {
    title: "UI/UX Design & Frontend Development",
    description: "Crafting responsive and intuitive user interfaces with React and TypeScript",
    header: <Skeleton />,
    icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Design & Creative Technologies",
    description: "Motion design, Three dimensional design, and creative visual solutions. Future-Proof Design with ThreeJs, React Three Fiber",
    span: 2,
    highlight:true,
    header: <Skeleton />,
    icon: <IconFileBroken className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Web Technologies",
    description: "Next.js, React Three Fiber, and advanced web application development",
    icon: <IconSignature className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "State Management & Architecture",
    description: "Redux, Zustand, and advanced state management techniques",
    icon: <IconTableColumn className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Backend & Cloud Technologies",
    description: "Node.js, Python, AWS, and containerization with Docker",
    icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Programming Languages",
    description: "Versatile coding in JavaScript, TypeScript, Python, C, C++, C#",
    icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Design Tools & Workflows",
    description: "Proficient in Adobe Suite, responsive design, and creative workflows",
    icon: <IconBoxAlignRightFilled className="h-4 w-4 text-neutral-500" />,
  },
];
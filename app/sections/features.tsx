import { cn } from "@/lib/utils";
import {
  IconPalette,
  IconEaseInOut,
  IconCube,
  IconBrandReact,
  IconServerBolt,
  IconCloud,
  IconBrandHtml5,
  IconCodeCircle,
} from "@tabler/icons-react";

export function FeaturesSection() {

    const features = [
      {
        title: "Modern Frontend Development",
        description: "Typescript, React, Redux, Zustand",
        icon: <IconBrandReact />, 
      },
      {
        title: "Backend & Full-stack Development",
        description: "Nodejs, Javascript, Python, NextJs",
        icon: <IconServerBolt />,
      },
      {
        title: "Cloud Computing & DevOps",
        description: "Amazon Web Services, Docker",
        icon: <IconCloud />,
      },
      {
        title: "Programming Languages",
        description: "C, C++, C#",
        icon: <IconCodeCircle />,
      },
      {
        title: "Core Web Technologies",
        description: "HTML5, CSS, jQuery",
        icon: <IconBrandHtml5 />,
      },
      {
        title: "3D Design & Interaction",
        description: "3D Visualization, Web-based 3D Frameworks, Interactive Modeling",
        icon: <IconCube />, 
      },
      {
        title: "UI & Responsive Design",
        description: "User Interface Optimization, Adaptive Design Techniques",
        icon: <IconPalette />, 
      },
      {
        title: "Motion Graphics & Tools",
        description: "Advanced Animation, Professional Adobe Design Suites",
        icon: <IconEaseInOut />, 
      },
    ];

    const mobileFeatures = [
      {
        title: "Full-stack & Cloud Development",
        description: "Frontend, Backend, Cloud Computing, and Programming Languages. Includes Typescript, React, Redux, Zustand, NextJs, Nodejs, Javascript, Python, AWS, Docker, and more.",
        icon: <IconServerBolt />,
      },
      {
        title: "Design, 3D, & Motion Graphics",
        description: "UI/UX Design, Responsive Design, Interactive Experiences, 3D Visualization, Web-based 3D Frameworks, Advanced Animation, and Professional Design Tools.",
        icon: <IconPalette />,
      },
    ];
    

  return (
    <>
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
     <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <Feature key={feature.title} {...feature} index={index} />
        ))}
      </div>
      <div className="sm:hidden grid grid-cols-1 relative z-10 py-10 max-w-7xl mx-auto">
        {mobileFeatures.map((feature, index) => (
          <Feature key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r  py-10 relative group/feature dark:border-neutral-800",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-neutral-600 dark:text-neutral-400">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};

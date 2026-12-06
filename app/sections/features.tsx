import { Separator } from "@/components/ui/separator";
import { useBreakpoint } from "@/hooks/tailwind";
import { cn } from "@/lib/utils";
import {
  IconPalette,
  IconEaseInOut,
  IconCube,
  IconBrandReact,
  IconBrandReactNative,
  IconServerBolt,
  IconCloud,
  IconBrandHtml5,
  IconBrandRedux,
  IconBrandNextjs,
  IconBrandPython,
  IconBrandJavascript,
  IconBrandDocker,
  IconBrandNodejs,
  IconBrandAws,
  IconBrandTypescript,
  IconBrandCpp,
  IconBrandCSharp,
  IconBrandTailwind,
  IconFileTypeCss,
  IconBrandAdobeAfterEffect,
  IconBrandAdobePremier,
  IconBrandAdobePhotoshop,
  IconBrandAdobeIllustrator,
  IconBrandAdobeXd,
  IconDeviceMobileCheck,
  IconDeviceTabletCheck,
  IconDeviceDesktopCheck,
  IconBrandBlender,
  IconBrandThreejs,
  IconBrandUnity,
  IconServerSpark,
  IconBrandAdobe,
  IconRobot,
  IconMessageChatbot,
  IconDatabase,
} from "@tabler/icons-react";
import { v2Copy } from "./v2copy";

export function FeaturesSection({ v2 }: { v2?: boolean }) {
  // /v2 leads with AI and infrastructure, in place of Cloud and Core Web
  const v2Features = [
    {
      title: "AI & Agents",
      description:
        "LLM agents, retrieval (RAG), test sets for every change, workflow automation, self-hosted models",
      icon: (
        <div className="flex gap-2">
          <IconRobot />
          <IconMessageChatbot />
        </div>
      ),
    },
    {
      title: "Data & Infrastructure",
      description: "Postgres, Kubernetes, Docker, Amazon Web Services, CI/CD",
      icon: (
        <div className="flex gap-2">
          <IconDatabase />
          <IconBrandDocker />
          <IconBrandAws />
        </div>
      ),
    },
  ];
  const baseFeatures = [
    {
      title: "Frontend Frameworks",
      description: "NextJs, React, React Native, Redux, Zustand",
      icon: (
        <div className="flex gap-2">
          <IconBrandNextjs />
          <IconBrandReact />
          <IconBrandReactNative />
          <IconBrandRedux />
        </div>
      ),
    },
    {
      title: "Cloud Computing & DevOps",
      description: "Amazon Web Services, Docker",
      icon: (
        <div className="flex gap-2">
          <IconCloud />
          <IconBrandAws />
          <IconBrandDocker />
        </div>
      ),
    },
    {
      title: "Programming Languages",
      description: "Javascript, Typescript, Python, C, C++, C#",
      icon: (
        <div className="flex gap-2">
          <IconBrandJavascript />
          <IconBrandTypescript />
          <IconBrandPython />
          <IconBrandCpp />
          <IconBrandCSharp />
        </div>
      ),
    },
    {
      title: "Backend & Full-stack Development",
      description: "Nodejs, NestJs, ExpressJs",
      icon: (
        <div className="flex gap-2">
          <IconBrandNodejs />
          <IconServerSpark />
        </div>
      ),
    },
    {
      title: "Core Web Technologies",
      description: "HTML5, CSS, jQuery, Styled Components, Tailwind CSS",
      icon: (
        <div className="flex gap-2">
          <IconBrandHtml5 />
          <IconFileTypeCss />
          <IconBrandTailwind />
        </div>
      ),
    },
    {
      title: "3D Design & Interaction",
      description:
        "Interactive experiences with Unity, 3D Frameworks with ThreeJs, 3D Visualization with Blender",
      icon: (
        <div className="flex gap-2">
          <IconBrandUnity />
          <IconBrandThreejs />
          <IconBrandBlender />
        </div>
      ),
    },
    {
      title: "UI & Responsive Design",
      description: "User Interface Optimization, Adaptive Design Techniques",
      icon: (
        <div className="flex gap-2">
          <IconDeviceMobileCheck />
          <IconDeviceTabletCheck />
          <IconDeviceDesktopCheck />
        </div>
      ),
    },
    {
      title: "Motion Graphics & Tools",
      description: "Advanced Animation, Professional Adobe Design Suites",
      icon: (
        <div className="flex gap-2">
          <IconBrandAdobeAfterEffect />
          <IconBrandAdobePremier />
          <IconBrandAdobePhotoshop />
          <IconBrandAdobeIllustrator />
          <IconBrandAdobeXd />
        </div>
      ),
    },
  ];

  const features = v2
    ? [
        ...v2Features,
        ...baseFeatures.filter(
          (f) =>
            !["Cloud Computing & DevOps", "Core Web Technologies"].includes(
              f.title
            )
        ),
      ]
    : baseFeatures;

  const baseMobileFeatures = [
    {
      title: "Full-stack Development",
      description:
        "NextJs, React, Typescript, Nodejs, AWS, Docker - End-to-end software engineering across web and cloud platforms",
      icon: (
        <div className="flex gap-2">
          <IconBrandNextjs />
          <IconBrandReact />
          <IconBrandNodejs />
          <IconBrandAws />
        </div>
      ),
    },
    {
      title: "Design & Interaction",
      description:
        "UI/UX, 3D Visualization, Motion Graphics with tools like ThreeJs, Adobe Creative Suite",
      icon: (
        <div className="flex gap-2">
          <IconBrandUnity />
          <IconBrandAdobe />
          <IconBrandThreejs />
        </div>
      ),
    },
  ];

  const mobileFeatures = v2
    ? [
        {
          ...v2Features[0],
          title: "AI & Infrastructure",
          description:
            "LLM agents, RAG, test sets, Postgres, Kubernetes - AI systems built, shipped and run in production",
        },
        ...baseMobileFeatures,
      ]
    : baseMobileFeatures;
  const isDesktop = useBreakpoint("sm");

  return (
    <>
      <div
        id={"Skills"}
        className="max-w-7xl mx-auto py-10 px-4 md:px-8 lg:px-10"
      >
        <h2 className="text-2xl font-bold md:font-normal md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
          {isDesktop ? "Abilities & Technical Skills" : "Technical Skills"}
        </h2>
        {!isDesktop && <Separator gradient />}
        {isDesktop && (
          <p className="text-neutral-600 dark:text-neutral-400 max-w-lg">
            {v2 ? v2Copy.lede : `As a principal product engineer & Interaction Design Lead, I bring a diverse skill set to the table, combining my expertise in UI/UX design, frontend and backend development.`}
          </p>
        )}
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

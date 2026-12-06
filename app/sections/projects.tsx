import { BentoGridItem } from "@/components/ui/bento-grid";
import { Separator } from "@/components/ui/separator";
import { useBreakpoint } from "@/hooks/tailwind";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState, useRef, useEffect, ReactNode, forwardRef } from "react";
import { v2Copy } from "./v2copy";

type ProjectItem = {
  title?: string;
  description?: ReactNode;
  header?: ReactNode;
  span?: number;
  highlight?: boolean;
  isVideo?: boolean;
  icon?: ReactNode | string;
  link?: string;
};

export default forwardRef<HTMLDivElement, any>(function ProjectsSection(
  props,
  ref
) {
  const isDesktop = useBreakpoint("sm");

  return (
    <div
      id={"Highlights"}
      ref={ref}
      className={`max-w-7xl py-5 ${isDesktop ? "px-10" : "px-0"} w-full`}
    >
      <div className="mx-auto py-10 px-4 md:px-8 lg:px-10">
        <h2 className="text-2xl font-bold md:font-normal md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
          Highlight Projects
        </h2>
        {!isDesktop && <Separator gradient />}
        {isDesktop && (
          <p className="text-neutral-600 dark:text-neutral-400 max-w-lg">
            {props.v2 ? v2Copy.projectsLede : `As a principal product engineer & Interaction Design Lead, I bring a diverse skill set to the table, combining my expertise in UI/UX design, frontend and backend development.`}
          </p>
        )}
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
        {items.map((n, i) => (
          <div
            key={i}
            className={cn(
              "p-1 rounded-lg " + `md:col-span-${n.span} md:row-span-1`
              // i == 4 && "md:col-span-2 md:row-span-1"
              // i == 3 && "md:h-full md:row-span-1",
              // i == 4 && "md:h-full md:row-span-1"
              // i == 5 && "md:col-span-2 md:col-start-3 w-full"
              // i == 5 && "md:col-span-4"
            )}
          >
            <BentoGridItem
              key={i}
              title={n.title}
              description={n.description}
              header={n.header}
              highlight={n.highlight}
              isVideo={n.isVideo}
              className={`col-span-1 md:col-span-${n.span ?? 1}`}
              icon={n.icon}
            />
          </div>
        ))}
      </div>
    </div>
  );
});

const Skeleton = () => (
  <div className="flex flex-1 w-full min-h-[2rem] rounded-xl   dark:bg-dot-white/[0.5] bg-dot-black/[0.2] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]  border border-transparent dark:border-white/[0.9] bg-neutral-100 dark:bg-black"></div>
);

const Video = ({ src, className }: { src: string; className?: string }) => {
  // const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      console.log(src, videoRef.current.currentTime);
      // videoRef.current.play();
      // const progressPercentage =
      //   (videoRef.current.currentTime / videoRef.current.duration) * 100;
      // setProgress(progressPercentage);
    }
  };

  // download and play only when the video is near the screen (they were ~8 MB on page load)
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { rootMargin: "300px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      preload="none"
      playsInline
      loop
      width="100%"
      height="100%"
      className={cn("rounded-xl max-h-[360px]", className)}
    >
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

const items: ProjectItem[] = [
  {
    title: "Apple Product Showcase",
    description: (
      <>
        "Design and develop an interactive, responsive and user-friendly{" "}
        <Link
          href="https://web.archive.org/web/20191028150539/https://www.apple.com/iphone-11-pro/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <u>iPhone 11 series</u>
        </Link>{" "}
        (Pro, and Pro Max) and{" "}
        <Link
          href="https://web.archive.org/web/20191028151157/https://www.apple.com/ipad-10.2/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <u>iPad 10.2</u>
        </Link>{" "}
        product pages for users to explore and interact with the latest cutting
        edge technology."
      </>
    ),
    span: 2,
    highlight: true,
    isVideo: true,
    // header: <img className="rounded-t-lg" src="/Zepths.png" />,
    header: (
      <Link
        className="w-full cursor-pointer"
        href={
          "https://web.archive.org/web/20191028150539/https://www.apple.com/iphone-11-pro/"
        }
        target="_blank"
      >
        <Video className="object-top object-cover" src={"/Apple.mp4"} />
      </Link>
    ),
    // icon: <IconFileBroken className="h-4 w-4 text-neutral-500" />,
  },
  // {
  //   title: "Backend & Cloud Technologies",
  //   description: "Node.js, Python, AWS, and containerization with Docker",
  //   icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
  //   header: <Skeleton />,
  // },

  // {
  //   title: "Programming Languages",
  //   description:
  //     "Versatile coding in JavaScript, TypeScript, Python, C, C++, C#",
  //   icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
  // },
  {
    title: "Nook Store",
    description:
      "Based on the Animal Crossing, an free interactive and user-friendly catelogue web app for anyone who seek more information.",
    // icon: <IconSignature className="h-4 w-4 text-neutral-500" />,
    isVideo: true,
    header: (
      <Link
        href="https://nookstore.vercel.app/"
        target="_blank"
        className="w-full cursor-pointer"
      >
        <Video src={"/Nook.mp4"} />
      </Link>
    ),
    // header: <img className="rounded-t-lg" src="/NookStore.png" />,
  },
  {
    title: "Zepths, The future proof platform",
    description:
      "Interact with the third dimension. A 3D platform with endless possibilities.",
    header: (
      <div className="w-full flex items-center justify-center">
        <Link
          href="https://zepths.com"
          target="_blank"
          className="cursor-pointer rounded-xl"
        >
          <Video className="h-60" src={"/Zlogo.mp4"} />
        </Link>
      </div>
    ),

    // highlight: true,
    // isVideo: true,
    // icon: <IconClipboardCopy className="h-4 w-4 text-neutral-500" />,
  },
  {
    // title: "Zepths, The future proof platform",
    // description:
    //   "Interact with the third dimension. A 3D platform with endless possibilities. Users can create and explore virtual worlds, meet new friends, and connect with others from around the world.",
    span: 2,
    // highlight: true,
    // isVideo: true,
    // header: <img className="rounded-t-lg" src="/Zepths.png" />,
    header: (
      <Link
        href="https://zepths.com"
        target="_blank"
        className="cursor-pointer"
      >
        <Video src={"/Zepths.mp4"} />
      </Link>
    ),
    // icon: <IconFileBroken className="h-4 w-4 text-neutral-500" />,
  },
];

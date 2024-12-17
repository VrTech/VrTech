import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { cn } from "@/lib/utils";
import {
  IconArrowWaveRightUp,
  IconBoxAlignRightFilled,
  IconBoxAlignTopLeft,
  IconClipboardCopy,
  IconFileBroken,
  IconSignature,
  IconTableColumn,
} from "@tabler/icons-react";
import { useState, useRef } from "react";

export default function ProjectsSection() {
  return (
    <div className="max-w-7xl px-10 py-5 w-full">
      <div className="mx-auto py-10 px-4 md:px-8 lg:px-10">
        <h2 className="text-lg md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
          Highlight Projects
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 max-w-lg">
          As a principal product engineer & Interaction Design Lead, I bring a
          diverse skill set to the table, combining my expertise in UI/UX
          design, frontend and backend development.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
        {items.map((n, i) => (
          <div
            key={i}
            className={cn(
              "p-1 rounded-lg ",
              i == 1 && "md:col-span-2 md:row-span-1",
              i == 2 && "md:col-span-1 md:row-span-1"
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
              // highlight={n.highlight}
              isVideo={n.isVideo}
              className={`col-span-1 md:col-span-${n.span ?? 1}`}
              icon={n.icon}
            />
          </div>
        ))}
      </div>

      {/* <BentoGrid className="mx-auto">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            highlight={item.highlight}
            isVideo={item.isVideo}
            className={`col-span-1 md:col-span-${item.span ?? 1}`}
            icon={item.icon}
          />
        ))}
      </BentoGrid> */}
    </div>
  );
}

const Skeleton = () => (
  <div className="flex flex-1 w-full min-h-[2rem] rounded-xl   dark:bg-dot-white/[0.5] bg-dot-black/[0.2] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]  border border-transparent dark:border-white/[0.9] bg-neutral-100 dark:bg-black"></div>
);

const Video = ({ src, className }: { src: string; className?: string }) => {
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const progressPercentage =
        (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(progressPercentage);
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        muted
        autoPlay
        playsInline
        loop
        width="100%"
        height="100%"
        preload="metadata"
        className={cn("rounded-xl object-cover", className)}
        onTimeUpdate={handleTimeUpdate}
        // onLoadedMetadata={(e) => {
        //   e.currentTarget.currentTime = 0;
        // }}
        // onTouchStart={(e) => e.currentTarget.play()}
        // onTouchEnd={(e) => {
        //   e.currentTarget.pause();
        //   // e.currentTarget.currentTime = 0;
        // }}
        // onMouseEnter={(e) => e.currentTarget.play()}
        // onMouseLeave={(e) => {
        //   e.currentTarget.pause();
        //   // e.currentTarget.currentTime = 0;
        // }}
        // onMouseOut={(e) => {
        //   e.currentTarget.pause();
        //   // e.currentTarget.currentTime = 0;
        // }}
      >
        <source src={src} type="video/mp4" />
        <track
          src="/path/to/captions.vtt"
          kind="subtitles"
          srcLang="en"
          label="English"
        />
        Your browser does not support the video tag.
      </video>
      {/* <div
        className="relative bottom-0 left-0 h-1 bg-green-300 bg-opacity-80 transition-all duration-500 ease-in-out"
        style={{ width: `${progress}%` }}
      /> */}
    </>
  );
};

const items = [
  {
    title: "Zepths, The future proof platform",
    description:
      "Interact with the third dimension. A 3D platform with endless possibilities.",
    header: <Video className="h-60" src={"/Zlogo.mp4"} />,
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
    header: <Video src={"/Zepths.mp4"} />,
    // icon: <IconFileBroken className="h-4 w-4 text-neutral-500" />,
  },
  // {
  //   title: "State Management & Architecture",
  //   description: "Redux, Zustand, and advanced state management techniques",
  //   icon: <IconTableColumn className="h-4 w-4 text-neutral-500" />,
  // },
  {
    // title: "Nook Store",
    // description:
    //   "Based on the Animal Crossing, an free interactive and user-friendly catelogue web app for anyone who seek more information.",
    // icon: <IconSignature className="h-4 w-4 text-neutral-500" />,
    isVideo: true,
    header: <Video src={"/Nook.mp4"} />,
    // header: <img className="rounded-t-lg" src="/NookStore.png" />,
  },
  {
    title: "Backend & Cloud Technologies",
    description: "Node.js, Python, AWS, and containerization with Docker",
    icon: <IconArrowWaveRightUp className="h-4 w-4 text-neutral-500" />,
    header: <Skeleton />,
  },

  {
    title: "Programming Languages",
    description:
      "Versatile coding in JavaScript, TypeScript, Python, C, C++, C#",
    icon: <IconBoxAlignTopLeft className="h-4 w-4 text-neutral-500" />,
  },
  // {
  //   title: "Design Tools & Workflows",
  //   description:
  //     "Proficient in Adobe Suite, responsive design, and creative workflows",
  //   icon: <IconBoxAlignRightFilled className="h-4 w-4 text-neutral-500" />,
  // },
];

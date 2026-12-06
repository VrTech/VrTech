import React from "react";
import { Timeline } from "@/components/ui/timeline";
import RocketIcon from "@/public/logos/companies/rocket.jpg";
import ZepthsIcon from "@/public/logos/companies/zepths.png";
import HundredXIcon from "@/public/logos/companies/100x.png";
import AppleIcon from "@/public/logos/companies/apple.png";
import ParsonsIcon from "@/public/logos/companies/parsons.png";
import TPIIcon from "@/public/logos/companies/tpi.png";

import iPadWeb from "@/public/ipad.png";
import iPadWeb2 from "@/public/ipad2.png";
import VrWeb from "@/public/images/projects/vr_upscaled.jpeg";
import Z1 from "@/public/images/projects/Z1.jpeg";
import Z2 from "@/public/images/projects/Z2.jpeg";
import C1 from "@/public/images/projects/C1.jpeg";
import C2 from "@/public/images/projects/C2.jpeg";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useBreakpoint } from "@/hooks/tailwind";
import { Separator } from "@/components/ui/separator";
import { v2Copy } from "./v2copy";

export function TimelineSection({ v2 }: { v2?: boolean }) {
  const data = [
    {
      title: "2024",
      position: "Principal Product Experience Engineer",
      location: "Rocket Innovation., Bangkok, Thailand",
      logo: RocketIcon.src,
      content: (
        <div className=" md:text-sm my-4 max-w-prose">
          <ul className="list-disc pl-6">
            <li className="my-2">
              Successfully handled 100k concurrent users and maintained the
              robust booking system, implementing advanced bot prevention and
              DDoS attack protections, capable of handling over 1 million
              requests, ensuring stability and scalability.
            </li>
            <li className="my-2">
              Drive user-centric design practices through research, testing, and
              persona development to enhance user satisfaction.
            </li>
            <li className="my-2">
              Collaborate cross-functionally with product management,
              engineering, marketing, and sales teams to translate strategic
              objectives into tangible product features.
            </li>
            <li className="my-2">
              Provide technical leadership and guidance, advocating for best
              practices in software architecture and performance optimization
              while fostering a culture of innovation and experimentation.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "2022-2023",
      position: "Senior Full-Stack Developer",
      location: "Zepths, Bangkok, Thailand",
      logo: ZepthsIcon.src,
      content: (
        <div>
          <div className=" md:text-sm my-4 max-w-prose ">
            <ul className="list-disc pl-6">
              <li className="my-2">
                Engineer full 3D-integrated social network platform by
                structuring from a user perspective for perfect user experience.
              </li>
              <li className="my-2">
                All devices are optimally supported by polygons and mesh
                chunking compression system serving from the backend.
              </li>
              <li className="my-2">
                Media streaming system for education courses. The player
                supports continue watching from the last session, speed
                adjusting.
              </li>
            </ul>
          </div>
          <div className="flex  w-full gap-4">
            <div className="max-w-full">
              <img className="rounded-xl" src={Z1.src} alt="zepths" />
            </div>
            <div className="max-w-full">
              <img className="rounded-xl" src={Z2.src} alt="zepths" />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2021-2022",
      position: "Technical Artist",
      location: "100X, Bangkok, Thailand",
      logo: HundredXIcon.src,
      content: (
        <div>
          <div className=" md:text-sm my-4 max-w-prose ">
            <ul className="list-disc pl-6">
              <li className="my-2">
                Present a comprehensive portrayal of the project's visual
                representation that aligns harmoniously with its core identity.
              </li>
              <li className="my-2">
                Construct the rendering pipeline to facilitate seamless
                compatibility across devices, ensuring optimal user experience.
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: "2019-2021",
      position: "Content Production Technologist and Studio Artist",
      location: "Apple Inc., Sunnyvale, California",
      logo: AppleIcon.src,
      content: (
        <div>
          <div className=" md:text-sm my-4 max-w-prose">
            <p className="font-semibold mb-2">
              As a Content Production Technologist
            </p>
            <ul className="list-disc pl-6">
              <li className="my-2">
                Creating delicate webpages to match Apple's high standard, as
                well as maintain responsive design across all devices and OS.
              </li>
              <li className="my-2">
                Align and design content to match each geolocation on Southeast
                Asia.
              </li>
            </ul>
            <p className="font-semibold mt-4 mb-2">As a Studio Artist</p>
            <ul className="list-disc pl-6">
              <li className="my-2">
                Localizing international standard contents for Southeast Asia
                including Thailand, Singapore, Malaysia, Indonesia, Philippines,
                and Vietnam via Hogarth Worldwide Inc.
              </li>
              <li className="my-2">
                Rearranged typographic aesthetic and designed inclusive content
                delicately, at the level of a pixel by pixel, for the specific
                localization.
              </li>
            </ul>
          </div>
          <div className="flex  w-full gap-4">
            <div className="max-w-full">
              <img
                className="rounded-xl object-cover h-full max-h-36"
                src={iPadWeb2.src}
                alt="apple"
              />
            </div>
            <div className="max-w-full">
              <img
                className="rounded-xl object-cover h-full max-h-36"
                src={iPadWeb.src}
                alt="apple"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2018-2019",
      position: "Workshop Instructor, Tutor Specialist and Teacher Assistant",
      location: "Parsons School of Design, New York",
      logo: ParsonsIcon.src,
      content: (
        <div>
          <div className=" md:text-sm my-4 max-w-prose ">
            <ul className="list-disc pl-6">
              <li className="my-2">
                Leading a workshop of an introduction to Virtual Reality with
                Unity3D, mobile VR headsets, and Google Cardboard.
              </li>
              <li className="my-2">
                Efficiently developing rapid prototypes, quick and dirty
                development and iterative design process with students.
              </li>
            </ul>
          </div>
          <div>
            <img
              className="rounded-xl object-cover h-full  max-h-72"
              src={VrWeb.src}
              alt="parsons"
            />
          </div>
        </div>
      ),
    },
    {
      title: "2015-2016",
      position: "UX/UI Designer & Mobile Application Developer",
      location: "Thai Pet Industrial Company LTD., Bangkok, Thailand",
      logo: TPIIcon.src,
      content: (
        <div>
          <div className=" md:text-sm my-4 max-w-prose ">
            <ul className="list-disc pl-6">
              <li className="my-2">
                Designed a graphic user interface for a proprietary package
                design platform by combining morphological matrix and
                storyboarding concepts.
              </li>
              <li className="my-2">
                Developed CUBIC, an innovative iOS and Android platform,
                enabling novice users to create professional package designs in
                three months, drastically improving product development speed
                and user experience.
              </li>
              <li className="my-2">
                Refactored code to prevent memory leaks and enhance platform
                stability while optimizing 3D object loading, reducing memory
                usage by 80% and loading time by 30%.
              </li>
            </ul>
          </div>
          <div className="flex w-full gap-4">
            <div className="w-full">
              <img
                className="rounded-xl object-cover h-full  max-h-36"
                src={C1.src}
                alt="tpi"
              />
            </div>
            <div className="w-full">
              <img
                className="rounded-xl object-cover w-full h-full  max-h-36"
                src={C2.src}
                alt="tpi"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2013-2014",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-md md:text-lg whitespace-prewrap font-bold font-sans text-xs">
            {`Graphic Designer`}
          </p>
          <p className="text-neutral-800 dark:text-neutral-400 text-xs md:text-md mb-8 whitespace-prewrap font-sans">
            TKW FOODS PTE. LTD., Bangkok, Thailand
          </p>
          <div className=" md:text-sm my-4 max-w-prose ">
            <ul className="list-disc pl-6">
              <li className="my-2">
                By using digital video advertising, which offers positive
                viewpoints, it represents all beneficial factors of the product
                obviously.
              </li>
              <li className="my-2">
                Advertising by narration using words, catchphrases to make
                people recognize more often.
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    // {
    //   title: "Early 2023",
    //   content: (
    //     <div>
    //       <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
    //         I usually run out of copy, but when I see content this big, I try to
    //         integrate lorem ipsum.
    //       </p>
    //       <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
    //         Lorem ipsum is for people who are too lazy to write copy. But we are
    //         not. Here are some more example of beautiful designs I built.
    //       </p>
    //       <div className="grid grid-cols-2 gap-4">
    //         <img

    //           src="https://assets.aceternity.com/pro/hero-sections.png"
    //           alt="hero template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <img

    //           src="https://assets.aceternity.com/features-section.png"
    //           alt="feature template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <img

    //           src="https://assets.aceternity.com/pro/bento-grids.png"
    //           alt="bento template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <img
    //           src="https://assets.aceternity.com/cards.png"
    //           alt="cards template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //       </div>
    //     </div>
    //   ),
    // },
    // {
    //   title: "Changelog",
    //   content: (
    //     <div>
    //       <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
    //         Deployed 5 new components on Aceternity today
    //       </p>
    //       <div className="mb-8">
    //         <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
    //           Card grid component
    //         </div>
    //         <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
    //           Startup template Aceternity
    //         </div>
    //         <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
    //           Random file upload lol
    //         </div>
    //         <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
    //           Himesh Reshammiya Music CD
    //         </div>
    //         <div className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
    //           Salman Bhai Fan Club registrations open
    //         </div>
    //       </div>
    //       <div className="grid grid-cols-2 gap-4">
    //         <img

    //           src="https://assets.aceternity.com/pro/hero-sections.png"
    //           alt="hero template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <img

    //           src="https://assets.aceternity.com/features-section.png"
    //           alt="feature template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <img

    //           src="https://assets.aceternity.com/pro/bento-grids.png"
    //           alt="bento template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <img

    //           src="https://assets.aceternity.com/cards.png"
    //           alt="cards template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //       </div>
    //     </div>
    //   ),
    // },
  ];
  // /v2 only: the timeline ends on the AI work. Rocket closed in November 2026.
  const shown = v2
    ? [
        {
          title: "Dec 2026-Present",
          position: "Founding AI Engineer",
          location: "Paro Labs Co., Ltd., Bangkok, Thailand",
          content: (
            <div className=" md:text-sm my-4 max-w-prose">
              <ul className="list-disc pl-6">
                <li className="my-2">
                  Work directly with the sellers who use the platform: see their problems first-hand, propose the solution, then build and ship it.
                </li>
                <li className="my-2">
                  Build and operate an LLM customer agent that answers shoppers in 3 to 9 seconds, down from 29, and hands over to staff when it is not sure.
                </li>
                <li className="my-2">
                  Automated tax invoicing end to end: 6,092 invoices a month, 100% matched to their orders, with unclear cases held for a person.
                </li>
                <li className="my-2">
                  Run the platform on on-premise Kubernetes across multiple sites, with a replicated database and CI/CD pipelines.
                </li>
                <li className="my-2">
                  Automated order shipping across three marketplaces: 96% of orders ship with no manual step, up from 64%.
                </li>
              </ul>
            </div>
          ),
        },
        { ...data[0], title: "2023-2026" },
        ...data.slice(1),
      ]
    : data;

  const isDesktop = useBreakpoint("sm");
  const header = (
    <div
      id={"Experiences"}
      className="max-w-7xl mx-auto py-10 flex items-start justify-between"
    >
      <div className={isDesktop ? "max-w-[50%]" : "w-full"}>
        <h2 className="text-2xl font-bold md:font-normal md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
          {isDesktop ? "Experiences from my journey" : "Experiences"}
        </h2>
        {!isDesktop && <Separator gradient />}
        {isDesktop && (
          <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base max-w-sm">
            {v2 ? v2Copy.timelineLede : `From crafting interactive interfaces to leading complex technical projects, my career reflects a continuous exploration of how design thinking can drive transformative technological solutions.`}
          </p>
        )}

        <Link href="/Resume.pdf">
          <div
            className={`mt-4 
           ${isDesktop ? "max-w-[50%]" : ""}
              relative overflow-hidden rounded-full dark:bg-zinc-900 bg-white shadow border dark:border-zinc-800 group border-zinc-400 p-0.5 dark:text-zinc-200 text-zinc-800`}
          >
            <span className="absolute inset-[-1000%] animate-[spin_5s_linear_infinite_reverse] dark:bg-[conic-gradient(from_90deg_at_50%_50%,#fff_0%,#09090B_7%)] bg-[conic-gradient(from_90deg_at_50%_50%,#000_0%,#fff_5%)] group-hover:opacity-0 group-hover:bg-red group-hover:transition-opacity group-hover:transition-color duration-1500" />
            <div
              className={cn(
                "flex items-center justify-center h-10 px-8 w-full rounded-full font-semibold transition-colors duration-1500 group-hover:bg-white group-hover:text-black",
                "dark:bg-zinc-900 bg-zinc-50 backdrop-blur-xl whitespace-nowrap"
              )}
            >
              View Resume
            </div>
          </div>
        </Link>
      </div>
    </div>
  );

  return <Timeline data={shown} header={header} />;
}

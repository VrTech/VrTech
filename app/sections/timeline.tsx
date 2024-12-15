import Image from "next/image";
import React from "react";
import { Timeline } from "@/components/ui/timeline";

export function TimelineSection() {
  const data = [
    {
      title: "2024",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-md md:text-lg  whitespace-prewrap font-bold font-sans text-xs">
            {`Principal Product Experience Engineer`}
          </p>
          <p className="text-neutral-800 dark:text-neutral-400 text-xs md:text-md mb-8 whitespace-prewrap font-sans">
            Rocket Innovation., Bangkok, Thailand
          </p>
          <div className=" md:text-sm my-4 max-w-prose">
            <ul className="list-disc pl-6">
              <li className="my-2">
                Successfully handled 100k concurrent users and maintained the
                robust booking system, implementing advanced bot prevention and
                DDoS attack protections, capable of handling over 1 million
                requests, ensuring stability and scalability.
              </li>
              <li className="my-2">
                Drive user-centric design practices through research, testing,
                and persona development to enhance user satisfaction.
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
        </div>
      ),
    },
    {
      title: "2022-2023",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-md md:text-lg whitespace-prewrap font-bold font-sans text-xs">
            {`Senior Full-Stack Developer`}
          </p>
          <p className="text-neutral-800 dark:text-neutral-400 text-xs md:text-md mb-8 whitespace-prewrap font-sans">
            Zepths, Bangkok, Thailand
          </p>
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
        </div>
      ),
    },
    {
      title: "2021-2022",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-md md:text-lg whitespace-prewrap font-bold font-sans text-xs">
            {`Technical Artist`}
          </p>
          <p className="text-neutral-800 dark:text-neutral-400 text-xs md:text-md mb-8 whitespace-prewrap font-sans">
            100X, Bangkok, Thailand
          </p>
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
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-md md:text-lg whitespace-prewrap font-bold font-sans text-xs">
            {`Engineer and Content Production Studio Artist`}
          </p>
          <p className="text-neutral-800 dark:text-neutral-400 text-xs md:text-md mb-8 whitespace-prewrap font-sans">
            Apple Inc., Sunnyvale, California
          </p>
          <div className=" md:text-sm my-4 max-w-prose ">
            <p className="font-semibold mb-2">As an engineer</p>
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
            <p className="font-semibold mt-4 mb-2">
              As a Content Production Studio Artist
            </p>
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
        </div>
      ),
    },
    {
      title: "2018-2019",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-md md:text-lg whitespace-prewrap font-bold font-sans text-xs">
            {`Workshop Instructor, Tutor Specialist and Teacher Assistant`}
          </p>
          <p className="text-neutral-800 dark:text-neutral-400 text-xs md:text-md mb-8 whitespace-prewrap font-sans">
            Parsons School of Design, New York
          </p>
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
        </div>
      ),
    },
    {
      title: "2015-2016",
      content: (
        <div>
          <p className="text-neutral-800 dark:text-neutral-200 text-md md:text-lg whitespace-prewrap font-bold font-sans text-xs">
            {`UX/UI Designer and Mobile Application Developer`}
          </p>
          <p className="text-neutral-800 dark:text-neutral-400 text-xs md:text-md mb-8 whitespace-prewrap font-sans">
            Thai Pet Industrial Company LTD., Bangkok, Thailand
          </p>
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
    //         <Image
    //           src="https://assets.aceternity.com/pro/hero-sections.png"
    //           alt="hero template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <Image
    //           src="https://assets.aceternity.com/features-section.png"
    //           alt="feature template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <Image
    //           src="https://assets.aceternity.com/pro/bento-grids.png"
    //           alt="bento template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <Image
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
    //         <Image
    //           src="https://assets.aceternity.com/pro/hero-sections.png"
    //           alt="hero template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <Image
    //           src="https://assets.aceternity.com/features-section.png"
    //           alt="feature template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <Image
    //           src="https://assets.aceternity.com/pro/bento-grids.png"
    //           alt="bento template"
    //           width={500}
    //           height={500}
    //           className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
    //         />
    //         <Image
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
  return <Timeline data={data} />;
}

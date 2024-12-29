import React from "react";
import { Timeline } from "@/components/ui/timeline";
import ParsonsIcon from "@/public/logos/educations/parsons.png";
import HalIcon from "@/public/logos/educations/hal.png";
import ChulaIcon from "@/public/logos/educations/chula.png";
import BCCIcon from "@/public/logos/educations/bcc.png";
import { useBreakpoint } from "@/hooks/tailwind";
import { Separator } from "@/components/ui/separator";

export function EducationTimelineSection() {
  const data = [
    {
      title: "2017-2019",
      position: "Parsons School of Design - The New School",
      location: "Master of Fine Arts, Design and Technology",
      logo: ParsonsIcon.src,
      content: (
        <div className=" md:text-sm my-4 max-w-prose">
          <ul className="list-disc pl-6">
            <li className="my-2">AR fortune telling card system</li>
            <li className="my-2">
              {" "}
              Redesign NETFLEX website for better UX/UI for latter generations
            </li>
          </ul>

          <div className="flex  w-full gap-4">
            <div className="max-w-full ">
              <img
                className="rounded-xl min-h-48 object-cover"
                src="https://media.licdn.com/dms/image/v2/C562DAQEe3Ua0SWnWfA/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1597598463415?e=1735732800&v=beta&t=-uRhzg7SsEyIrljhEWKphaGS6lk0KtDXca82BkoIRbs"
                alt="zepths"
              />
            </div>
            <div className="max-w-full">
              <img
                className="rounded-xl min-h-48 object-cover"
                src="https://media.licdn.com/dms/image/v2/C562DAQHq_YwNP_coYg/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1597999364020?e=1735732800&v=beta&t=4v3SLL_33VBDN7NWL-sW8jjEnROqG7z4uOtv_-OO8FQ"
                alt="zepths"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2014-2015",
      position: "Tokyo HAL College of Technology & Design",
      location: "Diploma inDesign and Programming",
      logo: HalIcon.src,
      content: (
        <div>
          <div className=" md:text-sm my-4 max-w-prose ">
            <ul className="list-disc pl-6">
              <li className="my-2">
                Clairvoyance: An innovative project exploring predictive design
                technologies
              </li>
              <li className="my-2">
                After Life: A groundbreaking design exploration of digital
                afterlife experiences
              </li>
            </ul>
          </div>
          <div className="flex w-full gap-4">
            <div className="max-w-full">
              <img
                className="rounded-xl min-h-48 object-cover"
                src="https://media.licdn.com/dms/image/v2/C562DAQGGim4rLeIymw/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1602510623278?e=1735732800&v=beta&t=ok-yxKmXNUVukBqmyWs2Mx0oMkNJzaMVcIk8fMQ4XFw"
                alt="Clairvoyance"
              />
            </div>
            <div className="max-w-full">
              <img
                className="rounded-xl min-h-48 object-cover"
                src="https://media.licdn.com/dms/image/v2/C562DAQGsjFuZ9XD6yQ/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1598673910372?e=1735732800&v=beta&t=F5lNLTEzEuOf607t5zxe9CWILSbsmQrLnGh3XxQuwDY"
                alt="After Life"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2010-2013",
      position: "Chulalongkorn University",
      location: "Bachelor of Arts, Communication Design",
      logo: ChulaIcon.src,
      content: (
        <div>
          <div className=" md:text-sm my-4 max-w-prose ">
            <ul className="list-disc pl-6">
              <li className="my-2">Project Lead Designer</li>
              <li className="my-2">
                {" "}
                Illustrator, Poster, Typography, Infographic, Handcraft, Motion
                Graphic, Commercial Movie
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: "1997-2009",
      position: "Bangkok Chirstian College",
      location: "High school, Mathematics and Science curriculum",
      logo: BCCIcon.src,
      content: (
        <div>
          <div className=" md:text-sm my-4 max-w-prose ">
            <ul className="list-disc pl-6">
              <li className="my-2">
                Video Editor for Jaturamid Harmony Soccer League promotional
                video
              </li>
              <li className="my-2">Science-Mathematics Curriculum</li>
            </ul>
          </div>
        </div>
      ),
    },
  ];

  const isDesktop = useBreakpoint("sm");
  const header = (
    <div id={"Education"} className="max-w-7xl mx-auto py-10">
      <h2 className="text-2xl font-bold md:font-normal md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
        Education
      </h2>
      {!isDesktop && <Separator gradient />}
      {isDesktop && (
        <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base max-w-sm">
          I have a Bachelor's degree in Communication Design from Chulalongkorn
          University (2010-2013) and a Master's degree in Design and Technology
          from The New School (2017-2019).
        </p>
      )}
    </div>
  );

  return <Timeline data={data} header={header} />;
}

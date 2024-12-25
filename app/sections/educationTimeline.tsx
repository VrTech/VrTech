import React from "react";
import { Timeline } from "@/components/ui/timeline";
import ParsonsIcon from "@/public/logos/educations/parsons.png";
import HalIcon from "@/public/logos/educations/hal.png";
import ChulaIcon from "@/public/logos/educations/chula.png";
import BCCIcon from "@/public/logos/educations/bcc.png";

export function EducationTimelineSection() {
  const data = [
    {
      title: "2017-2019",
      position: "Parsons School of Design - The New School",
      location: "Master of Fine Arts, Design and Technology",
      logo: ParsonsIcon.src,
      content: (
        <div className=" md:text-sm my-4 max-w-prose">
          {/* <ul className="list-disc pl-6">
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
          </ul> */}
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
          {/* <div className=" md:text-sm my-4 max-w-prose ">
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
              <img
                className="rounded-xl"
                src="https://media.licdn.com/dms/image/v2/D562DAQGgmVJZDMVICg/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1702552425173?e=1735506000&v=beta&t=o3JsVvL7IzA0qU7SVHsNHQTei7dg3ZeFR7dtvApH8aw"
                alt="zepths"
              />
            </div>
            <div className="max-w-full">
              <img
                className="rounded-xl"
                src="https://media.licdn.com/dms/image/v2/D562DAQFkcCYNVumxlg/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1702552110583?e=1735506000&v=beta&t=37GizxFooFmbiQumqAvJKsdlNNF95IIrhnedtWaPz3g"
                alt="zepths"
              />
            </div>
          </div> */}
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
          {/* <div className=" md:text-sm my-4 max-w-prose ">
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
              <img
                className="rounded-xl"
                src="https://media.licdn.com/dms/image/v2/D562DAQGgmVJZDMVICg/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1702552425173?e=1735506000&v=beta&t=o3JsVvL7IzA0qU7SVHsNHQTei7dg3ZeFR7dtvApH8aw"
                alt="zepths"
              />
            </div>
            <div className="max-w-full">
              <img
                className="rounded-xl"
                src="https://media.licdn.com/dms/image/v2/D562DAQFkcCYNVumxlg/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1702552110583?e=1735506000&v=beta&t=37GizxFooFmbiQumqAvJKsdlNNF95IIrhnedtWaPz3g"
                alt="zepths"
              />
            </div>
          </div> */}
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
          {/* <div className=" md:text-sm my-4 max-w-prose ">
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
              <img
                className="rounded-xl"
                src="https://media.licdn.com/dms/image/v2/D562DAQGgmVJZDMVICg/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1702552425173?e=1735506000&v=beta&t=o3JsVvL7IzA0qU7SVHsNHQTei7dg3ZeFR7dtvApH8aw"
                alt="zepths"
              />
            </div>
            <div className="max-w-full">
              <img
                className="rounded-xl"
                src="https://media.licdn.com/dms/image/v2/D562DAQFkcCYNVumxlg/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1702552110583?e=1735506000&v=beta&t=37GizxFooFmbiQumqAvJKsdlNNF95IIrhnedtWaPz3g"
                alt="zepths"
              />
            </div>
          </div> */}
        </div>
      ),
    },
  ];

  const header = (
    <div className="max-w-7xl mx-auto py-10">
      <h2 className="text-4lg md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
        Education
      </h2>
      <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base max-w-sm">
        I have a Bachelor's degree in Communication Design from Chulalongkorn
        University (2010-2013) and a Master's degree in Design and Technology
        from The New School (2017-2019).
      </p>
    </div>
  );

  return <Timeline data={data} header={header} />;
}

import { cn } from "@/lib/utils";
import {
  IconBrandFacebook,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import { v2Copy } from "./v2copy";

const Profile = {
  name: "Neil V.",
  fullname: "Varapong Techapanichgul",
  position: "Principal Product Engineer & Interaction Design Lead",
  email: "v.techapanichgul@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/neilvtechapanichgul/",
    facebook: "https://www.facebook.com/VrTech",
  },
};

export default function ProfileSection({ v2 }: { v2?: boolean }) {
  return (
    <CardWithGridEllipsis>
      <div className="md:flex-row flex-col md:flex justify-between w-full px-4">
        <div className="flex text-4xl row-span-4 mb-8">Let's keep in touch! 👋</div>
      <div className="flex flex-col">

      <div>
          <h2 className="text-xl font-bold">{Profile.name}</h2>
          <p className="text-md">{Profile.fullname}</p>
          <p className="text-md">{v2 ? v2Copy.position : Profile.position}</p>
          <div
            className={cn(
              "rounded-full my-4 w-full h-[1px] bg-gradient-to-r from-transparent dark:from-zinc-800 dark:to-zinc-400 to-zinc-500"
            )}
          />
        </div>
        <div className="flex justify-start gap-2 col-start-2 col-span-2">
        <a
          href={v2 ? v2Copy.linkedin : Profile.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconBrandLinkedin className="h-8 w-8" />
        </a>
        <a
          href={Profile.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconBrandFacebook className="h-8 w-8" />
        </a>
        <a
          href={`mailto:${Profile.email}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconMail className="h-8 w-8" />
        </a>
      </div>

      </div>
      </div>
      
    </CardWithGridEllipsis>
  );
}

export const CardWithGridEllipsis = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className="md:mt-60 py-20 rounded-xl relative border w-full overflow-hidden dark:border-zinc-900 bg-zinc-950 p-1">
      <div
        className={`size-full bg-[url(/svg/circle-ellipsis.svg)] bg-repeat bg-[length:30px_30px]`}
      >
        <div className="size-full bg-gradient-to-tr from-zinc-950 via-zinc-950/80 to-zinc-900/10">
          <div className="flex flex-col items-center p-4">{children}</div>
        </div>
      </div>
    </div>
  );
};

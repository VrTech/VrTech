import { cn } from "@/lib/utils";
import ShineBorder from "./shine-border";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
  highlight,
  isVideo,
  link,
  shineColor = ["#A07CFE", "#FE8FB5", "#FFBE7B"],
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  highlight?: boolean;
  isVideo?: boolean;
  link?: string;
  shineColor?: string | string[];
}) => {
  // using Cols "md:col-span-1", "md:col-span-2", "md:col-span-3", "md:col-span-4"

  const baseClasses = cn(
    className,
    `size-full flex flex-col items-start rounded-lg center bg-zinc-200 dark:bg-zinc-900 bg-opacity-50 dark:bg-opacity-50

    ${isVideo ? "p-0" : "p-4"} ${isVideo ? "space-y-0" : "space-y-4"}
    hover:translate-y-[-6px] transition duration-700 ease-out`
  );

  const highlightClasses = cn(
    baseClasses,
    "hover:shadow-xl transition duration-700 shadow-input dark:shadow-none"
  );

  const renderContent = () => (
    <>
      {header}
      {(title || description) && (
        <div
          className={`group-hover/bento:translate-x-2 transition duration-200  ${
            isVideo ? "p-4" : "p-0"
          }`}
        >
          {icon}
          <div className="font-sans font-bold text-neutral-600 dark:text-neutral-200 mb-2 mt-2">
            {title}
          </div>
          <div className="font-sans font-normal text-neutral-600 text-xs dark:text-neutral-300">
            {description}
          </div>
        </div>
      )}
    </>
  );

  if (highlight) {
    return (
      <ShineBorder
        className={highlightClasses}
        borderWidth={2}
        color={shineColor}
      >
        {renderContent()}
      </ShineBorder>
    );
  }

  return <div className={baseClasses}>{renderContent()}</div>;
};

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
        "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto ",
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
  shineColor = ["#A07CFE", "#FE8FB5", "#FFBE7B"],
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  highlight?: boolean;
  isVideo?: boolean;
  shineColor?: string | string[];
}) => {
  // using Cols "md:col-span-1", "md:col-span-2", "md:col-span-3", "md:col-span-4"
  const baseClasses = cn(
    `row-span-1 rounded-xl group/bento 
    hover:shadow-xl transition duration-200 
    shadow-input dark:shadow-none ${isVideo ? "p-0" : "p-4"}
    dark:bg-black dark:border-white/[0.2]
    bg-white border border-transparent justify-between
    flex flex-col ${isVideo ? "space-y-0" : "space-y-4"}`,
    className
  );

  const highlightClasses = cn(
    baseClasses,
    "hover:shadow-xl transition duration-200 shadow-input dark:shadow-none"
  );

  const renderContent = () => (
    <>
      {header}
      <div
        className={`group-hover/bento:translate-x-2 transition duration-200 ${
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
    </>
  );

  if (highlight) {
    return (
      <ShineBorder color={shineColor} className={highlightClasses}>
        {renderContent()}
      </ShineBorder>
    );
  }

  return <div className={baseClasses}>{renderContent()}</div>;
};

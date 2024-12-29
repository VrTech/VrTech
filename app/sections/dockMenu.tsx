import { Dock } from "@/components/ui/dock";
import { useBreakpoint } from "@/hooks/tailwind";
import { useEffect, useState } from "react";

export default function DockMenu() {
  const [selected, setSelected] = useState("");
  const [isScrollingUp, setIsScrollingUp] = useState(false);

  let lastScrollPosition = 0;
  function handleScroll() {
    const scrollPosition = window.scrollY;
    if (scrollPosition < lastScrollPosition) {
      setIsScrollingUp(true);
    } else {
      setIsScrollingUp(false);
    }
    lastScrollPosition = scrollPosition;
  }
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isDesktop = useBreakpoint("sm");

  if (!isDesktop) return <></>;

  return (
    <div
      className={`w-full fixed bottom-10 left-1/2 transform -translate-x-1/2 z-10 transition-all duration-1000 
        ${isScrollingUp ? "" : "translate-y-[100vh]"}
      `}
    >
      <Dock>
        <div
          className={`cursor-pointer hover:text-sky-400 ${
            selected === "Highlights" ? "text-sky-400" : ""
          }`}
          onClick={() => {
            setSelected("Highlights");
            const targetElement = document.getElementById("Highlights");
            if (targetElement) {
              targetElement.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          Highlights
        </div>
        <div>|</div>
        <div
          className={`cursor-pointer hover:text-sky-400 ${
            selected === "Experiences" ? "text-sky-400" : ""
          }`}
          onClick={() => {
            setSelected("Experiences");
            const targetElement = document.getElementById("Experiences");
            if (targetElement) {
              targetElement.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          Experiences
        </div>
        <div>|</div>
        <div
          className={`cursor-pointer hover:text-sky-400 ${
            selected === "Skills" ? "text-sky-400" : ""
          }`}
          onClick={() => {
            setSelected("Skills");
            const targetElement = document.getElementById("Skills");
            if (targetElement) {
              targetElement.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          Skills
        </div>
        <div>|</div>
        <div
          className={`cursor-pointer hover:text-sky-400 ${
            selected === "Education" ? "text-sky-400" : ""
          }`}
          onClick={() => {
            setSelected("Education");
            const targetElement = document.getElementById("Education");
            if (targetElement) {
              targetElement.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          Education
        </div>
      </Dock>
    </div>
  );
}

import type { Metadata } from "next";
import HomePage from "./Homepage";

export const metadata: Metadata = {
  title: "Neil V. Techapanichgul — AI Engineer, LLM agents in production (Bangkok)",
  description:
    "AI engineer with 10+ years in product engineering. I design, build and operate LLM agents that businesses depend on every day, and the interfaces their teams work in.",
};

// the home page is the AI-roles version (the wording in sections/v2copy.tsx). /v2 shows the same page.
// To go back to the earlier homepage, drop the v2 prop.
export default function Page() {
  return <HomePage theme="dark" v2 />;
}

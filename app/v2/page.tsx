import type { Metadata } from "next";
import HomePage from "../Homepage";

export const metadata: Metadata = {
  title: "Neil V. Techapanichgul — AI Engineer, LLM agents in production (Bangkok)",
  description:
    "Product engineer, 10+ years. I build LLM agents that real shops run every day, and the interfaces people use them through.",
};

// the original homepage design, with the wording from sections/v2copy.tsx
export default function Page() {
  return <HomePage theme="dark" v2 />;
}

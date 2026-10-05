import type { Metadata } from "next";
import { StoryView } from "@/components/story/story-view";

export const metadata: Metadata = {
  title: "The Story of Hajj — From a Valley and a Command to Fourteen Centuries",
  description:
    "How the Kaaba was raised on an empty ridge, why it stood empty for centuries, how the first revelation included a command to proclaim Hajj, and what that means for your own journey — read for Hajj or for Umrah.",
  keywords: [
    "story of Hajj",
    "history of Hajj",
    "Kaaba history",
    "Hajar and Zamzam",
    "Ibrahim and Isma'il",
    "Laylat al-Qadr Kaaba",
    "concept of Hajj",
    "why do we go to Hajj",
  ],
};

export default function StoryPage() {
  return <StoryView />;
}
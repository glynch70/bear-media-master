import Library from "./library";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Free AI prompt library for small businesses | Bear Media",
  description:
    "Practical prompts for enquiries, quotes, client updates and marketing. Choose a task and copy a prompt for ChatGPT or Copilot.",
  path: "/training/prompts",
  image: "/assets/brand/training-share.jpg",
  imageAlt: "Bear Media practical AI prompt library for small businesses",
});

export default function Page() {
  return <Library />;
}

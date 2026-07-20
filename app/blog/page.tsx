import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on AI, cybersecurity, software, and building an inclusive tech economy across Africa.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        breadcrumb="Insights"
        eyebrow="Insights & ideas"
        title="Thinking out loud about tech and opportunity"
        intro="Practical perspectives on AI, security, and building a more inclusive technology economy across the continent."
      />
      <BlogPreview showCta={false} />
      <ContactCta
        title="Want these in your inbox?"
        intro="Get in touch and we’ll add you to our occasional newsletter; no spam, just useful ideas."
      />
    </>
  );
}

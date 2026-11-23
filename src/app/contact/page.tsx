import { ContactCTA } from "@/components/home/ContactCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Contact",
  "Every idea starts somewhere. Get in touch with Aditya Prakash about ideas, projects, or anything interesting.",
  "/contact",
);

export default function ContactPage() {
  return (
    <div className="-mt-36 pt-[var(--nav-h)] md:-mt-56">
      <ContactCTA index="06" as="h1" />
    </div>
  );
}

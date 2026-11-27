import { notFound } from "next/navigation";

// The brochure site has no CMS catalogue or event registration.
export default function UnavailableEvent() {
  notFound();
}

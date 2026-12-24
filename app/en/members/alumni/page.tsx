import { pageMetadata } from "@/data/siteMetadata";
import MembersDirectory from "@/components/MembersDirectory";

export const metadata = pageMetadata("en", "/members/alumni/");

export default function AlumniPage() {
  return <MembersDirectory locale="en" alumni />;
}

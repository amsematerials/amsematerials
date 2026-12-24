import { pageMetadata } from "@/data/siteMetadata";
import MembersDirectory from "@/components/MembersDirectory";

export const metadata = pageMetadata("en", "/members/");

export default function MembersPage() {
  return <MembersDirectory locale="en" />;
}

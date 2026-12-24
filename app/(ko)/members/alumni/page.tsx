import { pageMetadata } from "@/data/siteMetadata";
import MembersDirectory from "@/components/MembersDirectory";

export const metadata = pageMetadata("ko", "/members/alumni/");

export default function AlumniPage() {
  return <MembersDirectory locale="ko" alumni />;
}

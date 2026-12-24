import { pageMetadata } from "@/data/siteMetadata";
import MembersDirectory from "@/components/MembersDirectory";

export const metadata = pageMetadata("ko", "/members/");

export default function MembersPage() {
  return <MembersDirectory locale="ko" />;
}

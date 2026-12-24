import SiteLayout from "@/components/SiteLayout";
import { rootMetadata } from "@/data/siteMetadata";

export const metadata = rootMetadata("ko");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="ko">{children}</SiteLayout>;
}

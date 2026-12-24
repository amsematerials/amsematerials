"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BrandLogos({ header = false }: { header?: boolean }) {
  const pathname = usePathname();
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");

  return (
    <div className="flex w-fit shrink-0 items-center gap-3 sm:gap-4">
      <Link href={isEnglish ? "/en" : "/"}>
        {/* The visible AMSE mark is 370 of its 419 pixels high; its center sits 4.5px above the image center. */}
        <Image
          src="/logo-amse-s.png"
          alt="AMSE"
          width={1739}
          height={419}
          preload={header}
          className="h-[22px] w-auto translate-y-[0.25px] opacity-90 sm:h-[26px]"
        />
      </Link>
      <a
        href="https://www.changwon.ac.kr/intro/kor/index.html"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          src="/logo-cwnu_en.png"
          alt={isEnglish ? "Changwon National University" : "국립창원대학교"}
          width={815}
          height={227}
          className="h-5 w-auto opacity-90 sm:h-6"
        />
      </a>
    </div>
  );
}

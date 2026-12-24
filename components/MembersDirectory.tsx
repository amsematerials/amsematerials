import Image from "next/image";
import PageEnter from "./PageEnter";
import SectionStatic from "./SectionStatic";
import { studentGroups, type Biography as BiographyData, type Member } from "@/data/memberGroups";
import * as koMembers from "@/data/members";
import * as enMembers from "@/data/members.en";

type Locale = "ko" | "en";

function MemberCard({ member, children }: { member: Member; children?: React.ReactNode }) {
  const name = member.nameEn || member.nameKr;

  return (
    <article className="flex flex-wrap items-start gap-6 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
      <div className="relative aspect-[3/4] w-28 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:w-44">
        <Image
          src={member.photo ?? "/members/default.jpg"}
          alt=""
          fill
          className="object-cover"
          sizes="(min-width: 640px) 176px, 112px"
        />
      </div>

      <div className="min-w-0 flex-1 basis-36">
        {name && (
          <h3 className="text-lg font-semibold text-white">
            {name}
            {member.nameEn && member.nameKr && (
              <span className="block font-normal text-white/60">
                {member.nameKr}
              </span>
            )}
          </h3>
        )}
        {member.role && <p className="mt-1 text-sm text-teal-300/80">{member.role}</p>}
        {member.info.length > 0 && (
          <dl className="mt-4 space-y-2 text-sm text-white/75">
            {member.info.map(({ label, value }) => (
              <div key={label} className="space-y-1">
                <dt className="text-xs uppercase tracking-wide text-white/40">{label}</dt>
                <dd className="leading-relaxed text-white/80">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {children}
    </article>
  );
}

function MemberGrid({ members }: { members: Member[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {members.map((member) => <MemberCard key={member.id} member={member} />)}
    </div>
  );
}

function Biography({ locale, data }: { locale: Locale; data: BiographyData }) {
  const { biography, career } = data;
  const sections: Record<string, string[]> = locale === "ko"
    ? { "주요경력": biography, "현재 주요 직책": career }
    : { "Professional Experience": biography,  "Current Appointments": career };

  return (
    <div className="w-full space-y-4 border-t border-white/10 pt-4 lg:w-auto lg:basis-[45%] lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
      {Object.entries(sections).map(([label, entries]) => (
        <div key={label}>
          <h4 className="text-xs font-medium uppercase tracking-wide text-white/60">{label}</h4>
          {entries.length > 0 && (
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {entries.map((entry) => {
                const [year, ...details] = entry.split(" · ");

               return (
                  <li key={entry} className="flex items-start gap-3">
                   <span className="w-28 shrink-0 text-white/50 tabular-nums">
                     {year}
                    </span>
                   <span className="min-w-0 flex-1">
                     {details.join(" · ")}
                   </span>
                 </li>
               );
              })}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default function MembersDirectory({
  locale,
  alumni = false,
}: {
  locale: Locale;
  alumni?: boolean;
}) {
  const profiles = locale === "ko" ? koMembers : enMembers;

  return (
    <div className="min-h-screen bg-black">
      <PageEnter>
        <SectionStatic light>
          <h1 className="mb-6 text-2xl font-semibold leading-tight md:text-4xl">{alumni ? "Alumni" : "Members"}</h1>
          {alumni ? (
            <MemberGrid members={profiles.alumni} />
          ) : (
            <div className="space-y-12">
              <section>
                <h2 className="mb-5 text-2xl font-semibold">PI</h2>
                <MemberCard member={profiles.professor}>
                  {profiles.professor.biography && <Biography locale={locale} data={profiles.professor.biography} />}
                </MemberCard>
              </section>

              <section className="border-t border-white/10 pt-8">
                <h2 className="mb-5 text-2xl font-semibold">STAFF</h2>
                <MemberGrid members={profiles.staff} />
              </section>

              <section className="space-y-8 border-t border-white/10 pt-8">
                <h2 className="text-2xl font-semibold">STUDENT</h2>
                {studentGroups.map(({ key, title }) => (
                  <section key={key} aria-label={title[locale]}>
                    <h3 className="mb-4 text-base font-medium text-white/65">{title[locale]}</h3>
                    <MemberGrid members={profiles.students[key]} />
                  </section>
                ))}
              </section>
            </div>
          )}
        </SectionStatic>
      </PageEnter>
    </div>
  );
}

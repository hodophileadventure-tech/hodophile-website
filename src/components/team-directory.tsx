import Image from "next/image";

type TeamMember = { name: string; role: string; image?: string };

const leaders: readonly TeamMember[] = [
  { name: "Sana Masood", role: "Chief Executive Officer" },
  { name: "Masood Ahmed", role: "Managing Director", image: "/images/team/portrait-masood-ahmed.webp" },
  { name: "Israr Ahmed Siddiqui", role: "Director Corporate", image: "/images/team/portrait-israr.webp" },
];

const team: readonly TeamMember[] = [
  { name: "Altamash Ali", role: "Travel Consultant", image: "/images/team/portrait-altamash.webp" },
  { name: "Sikandar Abbas", role: "Tour Manager", image: "/images/team/portrait-sikandar.webp" },
  { name: "Emraan Nadeem", role: "Tour Manager", image: "/images/team/portrait-emraan.webp" },
  { name: "Maaz Ahmed Siddiqui", role: "Operations Executive", image: "/images/team/portrait-maaz.webp" },
  { name: "Yashar Ahmed Siddiqui", role: "HR" },
  { name: "Qasim Ateeque", role: "Software Engineer", image: "/images/team/portrait-qasim.webp" },
  { name: "Sameer Khan", role: "Video Editor", image: "/images/team/portrait-sameer.webp" },
  { name: "Areeba Siddique", role: "Content Creator", image: "/images/team/portrait-areeba.webp" },
];

const facts = [
  [String(leaders.length + team.length), "people on the team"],
  ["5436", "Tourism License No."],
  ["TAAP, PATO", "industry memberships"],
];

function initials(name: string) {
  const words = name.split(" ");
  return `${words[0][0]}${words[words.length - 1][0]}`;
}

function MemberCard({ member, sizes, className = "" }: { member: TeamMember; sizes: string; className?: string }) {
  return (
    <li className={`team-portrait theme-preserve-dark ${className}`}>
      {member.image ? (
        <span className="team-portrait-photo">
          <Image src={member.image} alt={member.name} fill sizes={sizes} className="object-contain object-bottom" />
        </span>
      ) : (
        <span aria-hidden="true" className="team-portrait-initials">{initials(member.name)}</span>
      )}
      <div className="team-portrait-text">
        <h3>{member.name}</h3>
        <p>{member.role}</p>
      </div>
    </li>
  );
}

export function TeamDirectory() {
  return (
    <>
      <section className="site-section-gap grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2>One team, from your first call to your last day</h2>
          <p className="mt-4 max-w-xl text-base text-stone-700">
            Your trip is planned in our Karachi office by people you can speak to. The same people stay in touch until you are home.
          </p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5 border-t border-stone-300 pt-6">
            {facts.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm text-stone-600">{label}</dt>
                <dd className="text-2xl font-bold text-stone-950 sm:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="team-office">
          <div className="team-office-main">
            <Image src="/images/team/office-meeting.webp" alt="The Hodophile team in a planning meeting" fill sizes="(max-width: 1024px) 80vw, 40vw" className="object-cover" />
          </div>
          <div className="team-office-inset">
            <Image src="/images/team/office-desk.webp" alt="A visitor being welcomed at the Hodophile office" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="site-full-bleed site-section-gap theme-preserve-dark bg-[#101010] px-6 py-12 text-white lg:px-16 lg:py-20">
        <div className="mx-auto max-w-[96rem]">
          <h2 className="text-white">Leadership</h2>
          <p className="mt-3 max-w-xl text-base text-white/75">The people who set our standards and answer for them.</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            {leaders.map((member, index) => (
              <MemberCard key={member.name} member={member} sizes="(max-width: 640px) 50vw, 33vw" className={index === 0 ? "team-portrait-lead" : ""} />
            ))}
          </ul>
        </div>
      </section>

      <section className="site-section-gap">
        <h2>The people behind your trip</h2>
        <p className="mt-3 max-w-xl text-base text-stone-700">They plan the route, run the tour and tell its story.</p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {team.map((member) => <MemberCard key={member.name} member={member} sizes="(max-width: 1024px) 50vw, 25vw" />)}
        </ul>
      </section>
    </>
  );
}

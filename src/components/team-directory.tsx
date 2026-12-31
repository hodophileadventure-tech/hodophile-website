import Image from "next/image";

type TeamMember = { name: string; role: string; image?: string };

const leaders: readonly TeamMember[] = [
  { name: "Sana Masood", role: "Chief Executive Officer" },
  { name: "Masood Ahmed", role: "Managing Director", image: "/images/team/portrait-masood-ahmed-md.webp" },
  { name: "Israr Ahmed Siddiqui", role: "Director Corporate", image: "/images/team/portrait-israr.webp" },
];

const team: readonly TeamMember[] = [
  { name: "Yashar Ahmed Siddiqui", role: "HR and Media Head", image: "/images/team/portrait-yashar.webp" },
  { name: "Emraan Nadeem", role: "Regional Manager", image: "/images/team/portrait-emraan.webp" },
  { name: "Mamoon Ul Rasheed", role: "Umrah Consultant", image: "/images/team/portrait-mamoon.webp" },
  { name: "Muhammad Akhtar Jan", role: "Tour Manager", image: "/images/team/portrait-akhtar.webp" },
  { name: "Muhammad Abbas", role: "Tour Manager", image: "/images/team/portrait-muhammad-abbas.webp" },
  { name: "Sikandar Abbas", role: "Photographer and Videographer", image: "/images/team/portrait-sikandar-abbas.webp" },
  { name: "Qasim Ateeque", role: "Software Engineer", image: "/images/team/portrait-qasim.webp" },
  { name: "Areeba Siddique", role: "Media Coordinator", image: "/images/team/portrait-areeba.webp" },
  { name: "Sameer Khan", role: "Video Editor", image: "/images/team/portrait-sameer.webp" },
  { name: "Muhammad Kashan Mudassir", role: "Graphic Designer", image: "/images/team/portrait-kashan.webp" },
  { name: "Faryha Salman", role: "Travel Consultant", image: "/images/team/portrait-faryha-salman.webp" },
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

function MemberCard({ member, sizes }: { member: TeamMember; sizes: string }) {
  return (
    <li className="team-portrait theme-preserve-dark">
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

      <section className="site-full-bleed site-section-gap bg-[#f6f0e4] py-12 lg:py-16">
        <div className="team-leadership mx-auto site-container-wide site-gutter-wide">
          <div>
            <h2>Leadership</h2>
            <p className="mt-3 max-w-sm text-balance text-base text-stone-700">The people who set our standards and answer for them.</p>
          </div>
          <ul className="team-leaders">
            {leaders.map((member) => <MemberCard key={member.name} member={member} sizes="(max-width: 639px) 40vw, 240px" />)}
          </ul>
        </div>
      </section>

      <section className="site-section-gap">
        <h2>The people behind your trip</h2>
        <p className="mt-3 max-w-xl text-base text-stone-700">They plan the route, run the tour and tell its story.</p>
        <ul className="team-row mt-8">
          {team.map((member) => <MemberCard key={member.name} member={member} sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 20vw" />)}
        </ul>
      </section>
    </>
  );
}

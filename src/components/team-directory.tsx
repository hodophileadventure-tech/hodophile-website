import Image from "next/image";

type TeamMember = { name: string; role: string; image?: string };

const teamGroups: readonly { title: string; text: string; members: readonly TeamMember[] }[] = [
  {
    title: "Leadership",
    text: "Sets the direction of the company and looks after our corporate clients.",
    members: [
      { name: "Sana Masood", role: "Chief Executive Officer" },
      { name: "Masood Ahmed", role: "Managing Director" },
      { name: "Israr Ahmed Siddiqui", role: "Director Corporate", image: "/images/team/portrait-israr.webp" },
    ],
  },
  {
    title: "Travel planning and tours",
    text: "Plans your trip with you and looks after your group on the road.",
    members: [
      { name: "Altamash Ali", role: "Travel Consultant", image: "/images/team/portrait-altamash.webp" },
      { name: "Sikandar Abbas", role: "Tour Manager", image: "/images/team/portrait-sikandar.webp" },
      { name: "Emraan Nadeem", role: "Tour Manager", image: "/images/team/portrait-emraan.webp" },
    ],
  },
  {
    title: "People and operations",
    text: "Keeps the office and daily tour arrangements running.",
    members: [
      { name: "Maaz Ahmed Siddiqui", role: "Operations Executive", image: "/images/team/portrait-maaz.webp" },
      { name: "Yashar Ahmed Siddiqui", role: "HR" },
    ],
  },
  {
    title: "Technology and creative",
    text: "Builds our website and makes our videos and content.",
    members: [
      { name: "Qasim Ateeque", role: "Software Engineer", image: "/images/team/portrait-qasim.webp" },
      { name: "Sameer Khan", role: "Video Editor", image: "/images/team/portrait-sameer.webp" },
      { name: "Areeba Siddique", role: "Content Creator", image: "/images/team/portrait-areeba.webp" },
    ],
  },
];

function initials(name: string) {
  const words = name.split(" ");
  return `${words[0][0]}${words[words.length - 1][0]}`;
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <li>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#ece6da]">
        {member.image ? (
          <Image src={member.image} alt={member.name} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover object-bottom" />
        ) : (
          <span aria-hidden="true" className="flex h-full items-center justify-center text-4xl font-bold text-stone-500 sm:text-5xl">{initials(member.name)}</span>
        )}
      </div>
      <h3 className="mt-3 text-base font-bold leading-snug text-stone-950 sm:text-xl">{member.name}</h3>
      <p className="mt-1! text-sm text-stone-600 sm:text-base">{member.role}</p>
    </li>
  );
}

export function TeamDirectory() {
  return (
    <div>
      {teamGroups.map((group) => (
        <section key={group.title} className="grid gap-5 border-t border-stone-200 py-10 first:border-t-0 first:pt-0 lg:grid-cols-[1fr_3fr] lg:gap-12 lg:py-14">
          <div>
            <h2>{group.title}</h2>
            <p className="mt-3 max-w-md text-base text-stone-600">{group.text}</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-5">
            {group.members.map((member) => <MemberCard key={member.name} member={member} />)}
          </ul>
        </section>
      ))}
    </div>
  );
}

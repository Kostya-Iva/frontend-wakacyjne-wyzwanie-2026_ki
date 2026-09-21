import TeamMemberCard from "@/components/TeamMemberCard";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-green-50 p-4">
      <TeamMemberCard
        name="Kostiantyn Ivanov"
        role="Inżynier Mikrosystemów Mechatronicznych"
        bio="Inżynierowie go nienawidzą!"
        skills={["Niezwykłość", "Wybitność", "Niesamowitość", "..."]}
      />
    </main>
  );
}
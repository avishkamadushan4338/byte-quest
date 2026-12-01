import { BecomeMentor } from "./become-mentor";
import { MentorsHero } from "./hero";
import { Team } from "./team";

export const Mentors = () => (
  <main className="bg-ink">
    <MentorsHero />
    <Team />
    <BecomeMentor />
  </main>
);

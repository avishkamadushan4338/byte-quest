export interface TeamMember {
  name: string;
  /** Position held outside BYTE QUEST, when relevant. */
  designation?: string;
  /** Role within BYTE QUEST, shown as the card badge. */
  badge: string;
  photo: string;
}

export interface TeamGroup {
  id: string;
  kicker: string;
  title: string;
  /** Each inner array is one line of cards. */
  rows: TeamMember[][];
}

export interface MentorContribution {
  n: string;
  title: string;
  description: string;
}

export const teamGroups: TeamGroup[] = [
  {
    id: "mentors",
    kicker: "MENTORS",
    title: "Advisors to BYTE QUEST",
    rows: [
      [
        {
          name: "Mr. A.J.P Pubudu Samapath",
          designation: "Principal | President of OBA",
          badge: "Chief Advisor",
          photo: "/assets/mentors/pubudu-sampath.webp",
        },
        {
          name: "Mr. Harsha Demaiyan",
          designation: "Secretary of OBA",
          badge: "Chief Advisor",
          photo: "/assets/mentors/harsha-demaiyan.webp",
        },
        {
          name: "Mr. Mohomad Sajjed",
          designation: "Technical & IT, OBA",
          badge: "Advisor",
          photo: "/assets/mentors/mohomad-sajjed.webp",
        },
      ],
    ],
  },
  {
    id: "organising-committee",
    kicker: "ORGANISING COMMITTEE",
    title: "The team behind the programme",
    rows: [
      [
        {
          name: "Mr. Avishka Madushan",
          badge: "Project Chairman",
          photo: "/assets/mentors/avishka-madushan.webp",
        },
        {
          name: "Mr. Anas Hussaindeen",
          badge: "Co-Chair",
          photo: "/assets/mentors/anas-hussaindeen.webp",
        },
        {
          name: "Mr. Janindu Dulsara Wijesooriya",
          badge: "Co-Chair",
          photo: "/assets/mentors/janindu-wijesooriya.webp",
        },
        {
          name: "Mr. Andun Sameera Liyanagunawardana",
          designation: "Judging & Lecture Coordinator",
          badge: "Coordinator",
          photo: "/assets/mentors/andun-liyanagunawardana.webp",
        },
      ],
      [
        {
          name: "Mr. Susampath Madarasinghe",
          designation: "Mentor & Technical Coordinator",
          badge: "Coordinator",
          photo: "/assets/mentors/susampath-madarasinghe.webp",
        },
        {
          name: "Mr. Risly Ahamed",
          designation: "Competition & Technical Coordinator",
          badge: "Coordinator",
          photo: "/assets/mentors/risly-ahamed.svg",
        },
      ],
    ],
  },
];

export const mentorshipMailto =
  "mailto:?subject=BYTE%20QUEST%20Mentorship%20Enquiry";

export const becomeMentor = {
  kicker: "BECOME A MENTOR",
  title: "Share what you know. Shape what comes next.",
  body: "We welcome professionals and academics in technology, design, AI, entrepreneurship, innovation and the SDGs.",
  action: "Express interest →",
};

export const contributions: MentorContribution[] = [
  {
    n: "01",
    title: "Workshops",
    description: "Lead sessions on design thinking, coding, UI/UX or pitching.",
  },
  {
    n: "02",
    title: "Team guidance",
    description: "Support teams during development and refinement.",
  },
  {
    n: "03",
    title: "Reviews",
    description: "Give feedback at mentor and prototype reviews.",
  },
  {
    n: "04",
    title: "Expo",
    description: "Engage with finalists at the Innovation Expo.",
  },
];

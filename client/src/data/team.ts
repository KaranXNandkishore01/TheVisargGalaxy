export interface TeamMemberItem {
  id: string;
  name: string;
  designation: string;
  thought: string;
  photoUrl?: string;
  isPlaceholder?: boolean;
}

export const DEFAULT_TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: 'team-founder',
    name: 'Karan Prajapati',
    designation: 'Founder & CEO',
    thought:
      'At The Visarg Galaxy, we believe technology is most powerful when it carries human imagination at its core. Our vision is to unite visual craftsmanship, full-stack engineering, and applied AI so bold ideas become meaningful, scalable realities.',
    photoUrl: '/assets/ceo-karan.jpg',
    isPlaceholder: false,
  },
  {
    id: 'team-sketch-artist',
    name: 'Palak Prajapati',
    designation: 'Sketch Artist',
    thought:
      'Every iconic brand and digital universe begins with a single line on paper. Through sketching and visual exploration, we capture raw emotion, proportion, and character before a single pixel or line of code is written.',
    photoUrl: '/assets/sketch-palak.png',
    isPlaceholder: false,
  },
  {
    id: 'team-core-head',
    name: 'Rohit Lovevanshi',
    designation: 'Core Team Head',
    thought:
      'Great vision demands disciplined execution. My focus is keeping our engineering, design, and delivery teams aligned—turning complex challenges into clean, dependable systems built to perform in the real world.',
    photoUrl: '/assets/core-rohit.png',
    isPlaceholder: false,
  },
];

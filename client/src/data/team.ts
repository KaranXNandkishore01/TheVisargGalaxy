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
    name: 'Founder Name (Update in Dashboard)',
    designation: 'Founder & CEO',
    thought:
      'Add your personal vision and leadership thought here from the Management Dashboard.',
    photoUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'team-sketch-artist',
    name: 'Sketch Artist Name (Update in Dashboard)',
    designation: 'Sketch Artist',
    thought:
      'Add your creative philosophy and visual storytelling thought here from the Management Dashboard.',
    photoUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'team-core-head',
    name: 'Core Team Head Name (Update in Dashboard)',
    designation: 'Core Team Head',
    thought:
      'Add your engineering and execution thought here from the Management Dashboard.',
    photoUrl: '',
    isPlaceholder: true,
  },
];

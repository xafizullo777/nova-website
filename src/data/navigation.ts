export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const SUBJECT_LINKS: NavItem[] = [
  {
    label: "Mathematics",
    href: "/subjects/mathematics",
    description: "Algebra, geometry, combinatorics, and number theory",
  },
  {
    label: "Physics",
    href: "/subjects/physics",
    description: "Mechanics, electromagnetism, optics, and experimental analysis",
  },
  {
    label: "English",
    href: "/subjects/english",
    description: "Academic writing, critical reading, and global discourse",
  },
  {
    label: "Programming",
    href: "/subjects/programming",
    description: "Algorithms, data structures, AI, and software architecture",
  },
];

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Departments", href: "/departments" },
  { label: "Olympiads", href: "/olympiads" },
  { label: "Research", href: "/research" },
  { label: "Events", href: "/events" },
  { label: "Membership", href: "/membership" },
  { label: "Contact", href: "/contact" },
];

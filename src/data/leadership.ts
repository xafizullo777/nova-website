import type { LeadershipPosition } from "@/types";

/**
 * Official NOVA Science & Olympiad Society organizational structure.
 * Per institutional policy, names, photographs, credentials, and achievements
 * are only published once formally approved by the society.
 */
export const LEADERSHIP_POSITIONS: LeadershipPosition[] = [
  {
    id: "role-president",
    roleTitle: "President",
    division: "Executive Leadership",
    mandate:
      "Leads institutional vision, strategic partnerships, and overall academic governance of NOVA Science & Olympiad Society.",
    responsibilities: [
      "Sets annual strategic direction across all departments",
      "Represents NOVA in inter-school and international initiatives",
      "Chairs Executive Council and Academic Board sessions",
    ],
    holderName: null,
    statusLabel: "Official Profile Pending Approval",
    isEditablePlaceholder: true,
  },
  {
    id: "role-vice-president",
    roleTitle: "Vice President",
    division: "Executive Leadership",
    mandate:
      "Coordinates cross-departmental operations, membership governance, and internal institutional standards.",
    responsibilities: [
      "Oversees operational alignment across academic and research divisions",
      "Coordinates student membership reviews and society bylaws",
      "Supports executive planning and quarterly performance reviews",
    ],
    holderName: null,
    statusLabel: "Official Profile Pending Approval",
    isEditablePlaceholder: true,
  },
  {
    id: "role-olympiad-director",
    roleTitle: "Olympiad Director",
    division: "Olympiad Division",
    mandate:
      "Designs fair, rigorous olympiad structures across Mathematics, Physics, English, and Programming for Grades 5–11.",
    responsibilities: [
      "Establishes olympiad rules, schedules, and grading rubrics",
      "Coordinates problem-setting committees and review panels",
      "Maintains transparent results, rankings, and certificate verification",
    ],
    holderName: null,
    statusLabel: "Official Profile Pending Approval",
    isEditablePlaceholder: true,
  },
  {
    id: "role-academic-director",
    roleTitle: "Academic Director",
    division: "Academic Curriculum",
    mandate:
      "Leads curriculum architecture, seminars, masterclasses, and grade-tiered academic preparation pathways.",
    responsibilities: [
      "Curates structured syllabi for Grades 5–6, 7–8, and 9–11",
      "Organizes seminars, workshops, and logic sessions",
      "Oversees the open academic resource library",
    ],
    holderName: null,
    statusLabel: "Official Profile Pending Approval",
    isEditablePlaceholder: true,
  },
  {
    id: "role-research-director",
    roleTitle: "Research Director",
    division: "Research & Discovery",
    mandate:
      "Guides student scientific research, academic writing standards, and faculty-mentored inquiry projects.",
    responsibilities: [
      "Matches student researchers with mentors and faculty advisors",
      "Reviews research proposals, papers, and academic integrity",
      "Organizes NOVA Research Symposia and poster defenses",
    ],
    holderName: null,
    statusLabel: "Official Profile Pending Approval",
    isEditablePlaceholder: true,
  },
  {
    id: "role-technology-director",
    roleTitle: "Technology Director",
    division: "Technology & Innovation",
    mandate:
      "Architects the NOVA digital platform, software engineering initiatives, AI labs, and student hackathons.",
    responsibilities: [
      "Leads engineering and security of the NOVA web platform",
      "Coordinates software, AI, and computational physics projects",
      "Directs seasonal hackathons and engineering workshops",
    ],
    holderName: null,
    statusLabel: "Official Profile Pending Approval",
    isEditablePlaceholder: true,
  },
  {
    id: "role-events-director",
    roleTitle: "Events & Communications Director",
    division: "Events & Outreach",
    mandate:
      "Manages institutional announcements, inter-school collaborations, and the annual NOVA events calendar.",
    responsibilities: [
      "Plans open lectures, inter-school cups, and award ceremonies",
      "Coordinates international competition information sessions",
      "Maintains clear communication with students, parents, and partner schools",
    ],
    holderName: null,
    statusLabel: "Official Profile Pending Approval",
    isEditablePlaceholder: true,
  },
  {
    id: "role-advisory-board",
    roleTitle: "Teacher Advisory Board",
    division: "Faculty Governance",
    mandate:
      "Provides senior faculty oversight, academic quality assurance, and ethical mentorship across all NOVA programs.",
    responsibilities: [
      "Audits olympiad papers and research ethics standards",
      "Advises student leaders on academic pedagogy",
      "Supports institutional partnerships with schools and universities",
    ],
    holderName: null,
    statusLabel: "Faculty Roster Pending Publication",
    isEditablePlaceholder: true,
  },
];

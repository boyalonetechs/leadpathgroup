export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "IFEANYI OKO",
    role: "CEO & FOUNDER",
    bio: "Visionary leader building transformative career and business solutions that empower individuals and organizations across Africa.",
    imageUrl: "https://ui-avatars.com/api/?name=Ifeanyi+Oko&background=003B46&color=fff&size=256",
  },
  {
    id: 2,
    name: "BLESSING IGWE",
    role: "CREATIVE DESIGNER",
    bio: "Crafts intuitive digital experiences that bridge complex consulting frameworks with user-friendly interfaces and seamless interactions.",
    imageUrl: "https://ui-avatars.com/api/?name=Blessing+Igwe&background=003B46&color=fff&size=256",
  },
  {
    id: 3,
    name: "ONYEMA PROMISE",
    role: "DIRECTOR",
    bio: "Drives strategic direction and operational excellence across all consulting divisions and client engagements.",
    imageUrl: "https://ui-avatars.com/api/?name=Onyema+Promise&background=003B46&color=fff&size=256",
  },
  {
    id: 4,
    name: "OLUMIDE FALEYE",
    role: "SENIOR ANALYST",
    bio: "Delivers data-driven insights and analytical solutions that inform high-impact business strategies and decisions.",
    imageUrl: "https://ui-avatars.com/api/?name=Olumide+Faleye&background=003B46&color=fff&size=256",
  },
  {
    id: 5,
    name: "MIRACLE CHIDIEBERE",
    role: "DIRECTOR",
    bio: "Leads cross-functional teams to deliver transformative programs that build capacity and drive measurable growth.",
    imageUrl: "https://ui-avatars.com/api/?name=Miracle+Chidiebere&background=003B46&color=fff&size=256",
  },
  {
    id: 6,
    name: "CHIDIMA C.G",
    role: "FINANCIAL ANALYST",
    bio: "Provides financial analysis and strategic guidance to ensure sustainable growth and sound investment decisions.",
    imageUrl: "https://ui-avatars.com/api/?name=Chidima+CG&background=003B46&color=fff&size=256",
  },
];

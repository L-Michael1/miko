import type { IconType } from "react-icons";
import { AiOutlineHtml5 } from "react-icons/ai";
import {
  BiGitBranch,
  BiLogoCss3,
  BiLogoDocker,
  BiLogoGithub,
  BiLogoGitlab,
  BiLogoGoLang,
  BiLogoGraphql,
  BiLogoJava,
  BiLogoNodejs,
  BiLogoPython,
  BiLogoReact,
  BiLogoTailwindCss,
} from "react-icons/bi";
import { BsFiletypeSql } from "react-icons/bs";
import {
  SiAnsible,
  SiCircleci,
  SiClaude,
  SiCloudflare,
  SiCplusplus,
  SiDigitalocean,
  SiExpo,
  SiExpress,
  SiGooglecloud,
  SiGrafana,
  SiJira,
  SiKubernetes,
  SiPrisma,
  SiSupabase,
  SiTrpc,
  SiVercel,
  SiVitest,
} from "react-icons/si";
import {
  TbBrandAws,
  TbBrandNextjs,
  TbBrandTypescript,
  TbServer2,
} from "react-icons/tb";
import type { IconName } from "~/components/icons";

export type Grade = "day" | "night";
export const DAY_START_HOUR = 5;
export const NIGHT_START_HOUR = 17;

export function gradeForHour(hour: number): Grade {
  return hour >= DAY_START_HOUR && hour < NIGHT_START_HOUR ? "day" : "night";
}

export type Segment =
  | { kind: "text"; text: string }
  | { kind: "accent"; text: string }
  | { kind: "chip"; label: string; href: string; iconSrc: string };

export const profile = {
  name: "Michael Lam",
  first: "Michael",
  handle: "miko",
  email: "m.lam08@outlook.com",
} as const;

export const navLinks: readonly {
  label: string;
  href: "/" | "/experience" | "/projects" | "/skills";
}[] = [
  { label: "About", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
];

export const socials: readonly {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
}[] = [
  { id: "github", label: "L-Michael1", href: "https://github.com/L-Michael1" },
  {
    id: "linkedin",
    label: "mlam11",
    href: "https://www.linkedin.com/in/mlam11/",
  },
  { id: "email", label: "Email", href: `mailto:${profile.email}` },
];

export const license = {
  label: "MIT",
  href: "https://opensource.org/license/mit/",
} as const;

export const home = {
  title: "miko",
  description:
    "Michael Lam, a software developer from Guelph building PRpals, a mobile workout app.",
  headline: ["Hey, I’m Michael.", "I build software", "that helps people."],
  lead: [
    { kind: "text", text: "I’m a software developer from " },
    { kind: "accent", text: "Guelph" },
    {
      kind: "text",
      text: " and a recent Computer Science grad. I love ",
    },
    { kind: "accent", text: "full-stack" },
    { kind: "text", text: " work, and lately I’ve been building " },
    {
      kind: "chip",
      label: "PRpals",
      href: "https://prpalsapp.com/",
      iconSrc: "/prpals-icon.png",
    },
    {
      kind: "text",
      text: ", a mobile app that tracks your workouts and connects you with your ",
    },
    { kind: "accent", text: "favourite" },
    { kind: "text", text: " fitness influencers." },
  ] satisfies readonly Segment[],
  now: {
    tag: "Now building",
    caption: "PRpals, in development",
    note: ["track", "plan", "lift", "PR"],
    label: "What I’m into",
    status: "Open to entry-level SWE roles",
    copy: "Copy",
    copied: "Copied. Talk soon.",
    copyFailed: "Couldn’t copy. Select the address instead.",
    sayHi: "Say hi",
  },
} as const;

export const interests: readonly {
  name: string;
  detail: string;
  icon: IconName;
}[] = [
  { name: "Lifting", detail: "Chasing PRs", icon: "lifting" },
  { name: "Hoops", detail: "Basketball & volleyball", icon: "hoops" },
  { name: "Reading", detail: "Not stopping soon", icon: "reading" },
];

export const experiencePage = {
  title: "miko / experience",
  description:
    "Where Michael Lam has worked: cloud engineering at Sun Life, deployment at Brock Solutions and backend work at Tulip.",
  label: "Experience",
  headline: ["From backend", "to deployment", "to the cloud."],
  listLabel: "Roles",
} as const;

export type YearMonth = { year: number; month?: number };

export type Role = {
  company: string;
  title: string;
  start: YearMonth;
  end: YearMonth | "present";
};

export const roles: readonly Role[] = [
  {
    company: "Sun Life",
    title: "Cloud Engineer",
    start: { year: 2026, month: 11 },
    end: "present",
  },
  {
    company: "Brock Solutions",
    title: "Deployment Engineer",
    start: { year: 2025, month: 11 },
    end: { year: 2026 },
  },
  {
    company: "Tulip",
    title: "Backend Software Engineer",
    start: { year: 2021, month: 9 },
    end: { year: 2021, month: 12 },
  },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function formatYearMonth({ year, month }: YearMonth): string {
  return month ? `${MONTHS[month - 1]} ${year}` : String(year);
}

export function formatTenure(
  start: YearMonth,
  end: YearMonth | "present",
): string {
  const until = end === "present" ? "Present" : formatYearMonth(end);
  return `${formatYearMonth(start)} – ${until}`;
}

export const projectsPage = {
  title: "miko / projects",
  description:
    "Michael Lam’s side projects, school projects and PRpals, the big one.",
  label: "Projects",
  headline: ["Side projects,", "school projects", "and one big one."],
  featuredTag: "WIP",
  featuredCaption: "prpalsapp.com",
  featuredAction: "Visit prpalsapp.com",
  moreLabel: "More projects",
} as const;

export const featuredProject: {
  title: string;
  description: string;
  href: string;
  logoSrc: string;
} = {
  title: "PRpals",
  description: "An all-in-one mobile workout app for tracking and planning.",
  href: "https://prpalsapp.com/",
  logoSrc: "/prpals-logo.png",
};

export const featuredLogoSize = { width: 512, height: 529 } as const;

export const projects: readonly {
  slug: string;
  title: string;
  description: string;
  href: string;
  icon: IconName;
}[] = [
  {
    slug: "droprr",
    title: "droprr",
    description: "Amazon price-drop alerts",
    href: "https://github.com/L-Michael1/droprr",
    icon: "priceDrop",
  },
  {
    slug: "clinote",
    title: "clinote",
    description: "TUI notes manager",
    href: "https://github.com/L-Michael1/clinote",
    icon: "terminal",
  },
  {
    slug: "miko",
    title: "miko",
    description: "This site",
    href: "https://github.com/L-Michael1/miko",
    icon: "miko",
  },
  {
    slug: "courseclub",
    title: "CourseClub",
    description: "Guelph course scheduler",
    href: "https://github.com/L-Michael1/CourseClub",
    icon: "calendarCheck",
  },
  {
    slug: "m-bot",
    title: "m-bot",
    description: "A fun little Discord bot",
    href: "https://github.com/L-Michael1/m-bot",
    icon: "chatEyes",
  },
  {
    slug: "dogedex",
    title: "Dogedex",
    description: "Dog breeds from a photo",
    href: "https://github.com/L-Michael1/Dogedex",
    icon: "paw",
  },
];

export const skillsPage = {
  title: "miko / skills",
  description:
    "The languages, frameworks, tooling and cloud platforms Michael Lam reaches for when building things.",
  label: "Skills",
  headline: ["Tools I reach", "for when I’m", "building things."],
} as const;

export type Skill = { name: string; short: string; icon: IconType };

export const skillGroups: readonly {
  id: "languages" | "frameworks" | "tooling" | "cloud";
  title: string;
  skills: readonly Skill[];
}[] = [
  {
    id: "languages",
    title: "Languages",
    skills: [
      { name: "TypeScript", short: "TypeScript", icon: TbBrandTypescript },
      { name: "Go", short: "Go", icon: BiLogoGoLang },
      { name: "Python", short: "Python", icon: BiLogoPython },
      { name: "C", short: "C", icon: SiCplusplus },
      { name: "Java", short: "Java", icon: BiLogoJava },
      { name: "SQL", short: "SQL", icon: BsFiletypeSql },
      { name: "HTML", short: "HTML", icon: AiOutlineHtml5 },
      { name: "CSS", short: "CSS", icon: BiLogoCss3 },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & libraries",
    skills: [
      { name: "React & React Native", short: "React", icon: BiLogoReact },
      { name: "GraphQL", short: "GraphQL", icon: BiLogoGraphql },
      { name: "Expo", short: "Expo", icon: SiExpo },
      { name: "Tailwind CSS", short: "Tailwind", icon: BiLogoTailwindCss },
      { name: "Next.js", short: "Next.js", icon: TbBrandNextjs },
      { name: "Node.js", short: "Node.js", icon: BiLogoNodejs },
      { name: "Express.js", short: "Express", icon: SiExpress },
      { name: "Prisma", short: "Prisma", icon: SiPrisma },
      { name: "tRPC", short: "tRPC", icon: SiTrpc },
      { name: "Vitest", short: "Vitest", icon: SiVitest },
    ],
  },
  {
    id: "tooling",
    title: "Tooling",
    skills: [
      { name: "Git", short: "Git", icon: BiGitBranch },
      { name: "Docker", short: "Docker", icon: BiLogoDocker },
      { name: "GitHub Actions", short: "Actions", icon: BiLogoGithub },
      { name: "CircleCI", short: "CircleCI", icon: SiCircleci },
      { name: "GitLab", short: "GitLab", icon: BiLogoGitlab },
      { name: "Grafana", short: "Grafana", icon: SiGrafana },
      { name: "Vercel", short: "Vercel", icon: SiVercel },
      { name: "Jira", short: "Jira", icon: SiJira },
      { name: "Claude", short: "Claude", icon: SiClaude },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & infra",
    skills: [
      { name: "AWS", short: "AWS", icon: TbBrandAws },
      { name: "Amazon EKS", short: "EKS", icon: SiKubernetes },
      { name: "Amazon EC2", short: "EC2", icon: TbServer2 },
      { name: "Google Cloud", short: "GCP", icon: SiGooglecloud },
      { name: "Ansible", short: "Ansible", icon: SiAnsible },
      { name: "DigitalOcean", short: "DO", icon: SiDigitalocean },
      { name: "Supabase", short: "Supabase", icon: SiSupabase },
      { name: "Cloudflare R2", short: "R2", icon: SiCloudflare },
    ],
  },
];

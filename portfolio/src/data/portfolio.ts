// ============================================================
// CENTRAL DATA FILE — edit everything here, components render it.
// Replace the placeholders (YOUR_*) below with your real info.
// ============================================================

export interface EducationItem {
  degree: string;
  school: string;
  location: string;
  period: string;
  detail?: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface SkillGroup {
  category: string;
  icon: "code" | "brain" | "toolbox";
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
}

export interface JourneyStep {
  label: string;
  detail: string;
}

export interface Project {
  id: string;
  title: string;
  category: "ai-ml" | "gen-ai" | "data-science";
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  github: string | null;
  liveDemo: string | null;
  featured: boolean;
  responsibleAI?: boolean;
  visual: string;
  architecture: string[];
  flow?: "linear" | "medical";
}

export interface Certification {
  name: string;
  issuer: string;
  note?: string;
}

export interface Achievement {
  title: string;
  event: string;
  detail: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  headline: string;
  roles: string[];
  tagline: string;
  intro: string;
  location: string;
  email: string; // TODO: replace with your real email
  phone: string; // TODO: replace with your real phone or leave empty
  github: string; // TODO: replace with your GitHub username
  linkedin: string; // TODO: replace with your LinkedIn profile URL
  resumeUrl: string;
  stats: Stat[];
  education: EducationItem[];
}

export const profile: Profile = {
  name: "P CHAITHANYA",
  firstName: "P",
  lastName: "CHAITHANYA",
  initials: "PC",
  headline: "AI/ML Engineer | Data Science Enthusiast | Generative AI Developer",
  roles: ["AI/ML Engineer", "Data Science Enthusiast", "Generative AI Developer"],
  tagline:
    "Building practical AI-powered applications with Machine Learning, Deep Learning, Generative AI, NLP, Computer Vision, and modern web technologies.",
  intro:
    "I am a Computer Science (Artificial Intelligence) student at Vemu Institute of Technology with a CGPA of 9.31/10. I am deeply interested in Artificial Intelligence, Machine Learning, Deep Learning, NLP, Generative AI, Data Science, and Computer Vision. I enjoy turning AI and ML concepts into usable software and building practical, AI-powered applications that solve real problems — from machine learning models to full-stack generative AI products.",
  location: "Chittoor, Andhra Pradesh, India",
  email: "pchaithanya810@gmail.com",
  phone: "7780363118",
  github: "pchaithanya-debug",
  linkedin: "https://www.linkedin.com/in/p-chaithanya-112aa335b/",
  resumeUrl: "/resume.pdf", // TODO: drop your resume as public/resume.pdf
  stats: [
    { label: "CGPA", value: "9.31 / 10" },
    { label: "Graduation", value: "Mar 2027" },
    { label: "Internships", value: "3" },
    { label: "Projects", value: "5" },
  ],
  education: [
    {
      degree: "B.Tech — Computer Science (Artificial Intelligence)",
      school: "Vemu Institute of Technology",
      location: "Chittoor, Andhra Pradesh",
      period: "Expected Graduation: March 2027",
      detail: "CGPA: 9.31 / 10",
    },
    {
      degree: "Intermediate — MPC",
      school: "Vijayam Junior College",
      location: "Chittoor, Andhra Pradesh",
      period: "Completed",
      detail: "98%",
    },
    {
      degree: "SSC",
      school: "Sri Vinayaka Vidya Mandir",
      location: "Chittoor, Andhra Pradesh",
      period: "Completed",
      detail: "99.8%",
    },
  ],
};

// ------------------------------------------------------------
// SKILLS
// ------------------------------------------------------------
export const skills: SkillGroup[] = [
  {
    category: "Programming",
    icon: "code",
    items: ["Python", "Java", "C", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    category: "AI / ML",
    icon: "brain",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Generative AI",
      "Computer Vision",
      "Data Science",
    ],
  },
  {
    category: "Libraries, Frameworks & Tools",
    icon: "toolbox",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Flask",
      "FastAPI",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "MySQL",
      "Git",
      "GitHub",
      "VS Code",
      "Google Cloud Platform",
      "Android Studio",
    ],
  },
];

// ------------------------------------------------------------
// EXPERIENCE (internships & programs)
// ------------------------------------------------------------
export const experience: ExperienceItem[] = [
  {
    role: "Python Developer Intern",
    company: "Cognifyz Technologies",
    period: "June 2025 – July 2025",
    type: "Internship",
    description:
      "Completed a Python development internship, gaining hands-on experience building software with Python and strengthening core programming fundamentals.",
  },
  {
    role: "Data Analytics Job Simulation",
    company: "ServiceNow University Virtual Internship Program",
    period: "March 2026 – April 2026",
    type: "Virtual Program",
    description:
      "Completed a data analytics job simulation covering data-driven problem solving and analytics workflows.",
  },
  {
    role: "Machine Learning Using Python",
    company: "APSSDC",
    period: "May 2026 – July 2026",
    type: "Summer Online Internship",
    description:
      "Completed a summer online internship focused on machine learning using Python, including ML workflows and hands-on practice.",
  },
];

// ------------------------------------------------------------
// JOURNEY — visual progression (no invented dates)
// ------------------------------------------------------------
export const journey: JourneyStep[] = [
  { label: "Education", detail: "B.Tech CSE (AI) — Vemu Institute of Technology" },
  { label: "Python Development", detail: "Python Developer Intern — Cognifyz Technologies" },
  { label: "Data Analytics", detail: "Data Analytics Job Simulation — ServiceNow University" },
  { label: "Machine Learning", detail: "ML Using Python — APSSDC Summer Internship" },
  { label: "AI/ML Projects", detail: "RainVision AI, Zoom Attendance System" },
  { label: "Generative AI Projects", detail: "AI Chatbot, Resume Analyzer, Medical Assistant" },
  { label: "Current Focus", detail: "Machine Learning, Deep Learning, Generative AI & Data Science" },
];

// ------------------------------------------------------------
// PROJECTS
// github: use the full repository URL, or null to hide the button.
// liveDemo: use the deployed URL, or null to hide the button.
// ------------------------------------------------------------
const GITHUB_BASE = `https://github.com/${profile.github}`;

export const projects: Project[] = [
  {
    id: "ai-chatbot",
    title: "AI Chatbot",
    category: "gen-ai",
    tagline: "A full-stack AI assistant with a FastAPI backend, React frontend, and Gemini-powered responses.",
    description:
      "An AI chat application that answers questions using the Gemini API, retrieves answers from a knowledge base, and tracks conversations and analytics.",
    problem:
      "Websites and organizations need a smart, always-available assistant, but a raw LLM alone can hallucinate and is not grounded in the organization's own information.",
    solution:
      "A FastAPI backend calls the Gemini API for responses while a knowledge base with FAQ retrieval grounds the answers. Authentication protects users, conversations are saved, and analytics surface unanswered questions so the knowledge base keeps improving.",
    keyFeatures: [
      "AI chat with Gemini-powered responses",
      "FAQ retrieval from the knowledge base",
      "User authentication",
      "Conversation management & history",
      "Analytics dashboard",
      "Unanswered-question tracking",
    ],
    technologies: ["Python", "FastAPI", "React", "Gemini API", "MongoDB", "Authentication"],
    github: `${GITHUB_BASE}/ai-chatbot`, // TODO: replace with the real repo URL
    liveDemo: null,
    featured: true,
    visual: "chatbot",
    architecture: ["User", "React Frontend", "FastAPI Backend / API", "Gemini API + Knowledge Base", "Response"],
  },
  {
    id: "resume-analyzer",
    title: "AI Resume Analyzer",
    category: "ai-ml",
    tagline: "A transparent resume analysis app that compares your resume against a job description.",
    description:
      "A transparent resume analysis application that detects skills in both a resume and a job description, computes the overlap, and gives specific improvement suggestions with a clear reason for every result.",
    problem:
      "It is hard to tell why a resume is not getting responses. Recruiters and ATS systems scan for keywords and skills, but candidates rarely get feedback on what is missing.",
    solution:
      "An explainable analyzer extracts skills from both the resume and the job description, scores the overlap, and explains every result — for example, 'Your resume contains 4 of the 7 skills detected in the job description.'",
    keyFeatures: [
      "Skill detection",
      "Job description skill extraction",
      "Resume skill extraction",
      "Skill overlap scoring",
      "ATS-style analysis",
      "Resume health checks",
      "Action verb detection",
      "Contact information checks",
      "Quantified achievement checks",
      "Specific improvement suggestions",
    ],
    technologies: ["Python", "NLP", "Text Analytics", "Skill Matching"],
    github: `${GITHUB_BASE}/resume-analyzer`, // TODO: replace with the real repo URL
    liveDemo: null,
    featured: true,
    visual: "resume",
    architecture: [
      "Resume + Job Description",
      "Skill Extraction",
      "Overlap Scoring",
      "Explainable Report & Suggestions",
    ],
  },
  {
    id: "medical-assistant",
    title: "Medical Assistant — Responsible AI",
    category: "gen-ai",
    tagline: "An educational demo showing how AI applications can prioritize safety.",
    description:
      "A demonstration of Responsible AI in health education. Every user input passes through a rule-based safety gate that checks for emergency red flags before Gemini is asked to generate educational content.",
    problem:
      "AI chatbots in health contexts can be risky: they may miss emergencies and produce responses that feel like medical advice. Building safety in from the start is a core Responsible AI principle.",
    solution:
      "A rule-based safety gate sits before the AI. If emergency red flags are detected, the user receives urgent guidance and the AI is never invoked. Otherwise, Gemini generates an educational explanation. The app never diagnoses and never prescribes.",
    keyFeatures: [
      "Emergency red-flag detection",
      "Rule-based safety gate",
      "Gemini-powered educational explanations",
      "No diagnosis, no prescriptions",
      "Safety disclaimers throughout",
      "Responsible AI principles",
    ],
    technologies: ["Python", "FastAPI", "Gemini API", "Responsible AI"],
    github: `${GITHUB_BASE}/medical-assistant`, // TODO: replace with the real repo URL
    liveDemo: null,
    featured: true,
    responsibleAI: true,
    visual: "medical",
    architecture: [
      "User Input",
      "Rule-Based Safety Gate",
      "Emergency detected?",
      "Urgent Guidance (Yes) / Gemini Education (No)",
      "Safety disclaimers always shown",
    ],
    flow: "medical",
  },
  {
    id: "rainvision",
    title: "RainVision AI",
    category: "ai-ml",
    tagline: "A machine learning project for predicting rainfall using scikit-learn.",
    description:
      "An AI/ML project focused on predicting rainfall using machine learning techniques, with a clean data pipeline built on Pandas and NumPy.",
    problem:
      "Rainfall prediction supports agriculture and planning, but many models are treated as black boxes with little transparency about the data and evaluation process.",
    solution:
      "RainVision applies supervised machine learning to a rainfall dataset. Pandas and NumPy handle cleaning and exploration, and scikit-learn is used to train and evaluate predictive models.",
    keyFeatures: [
      "Data cleaning & preprocessing",
      "Exploratory data analysis",
      "Machine learning model training",
      "Model evaluation",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    github: `${GITHUB_BASE}/rainvision-ai`, // TODO: replace with the real repo URL
    liveDemo: null,
    featured: false,
    visual: "rainvision",
    architecture: ["Raw Data", "Preprocessing (Pandas / NumPy)", "ML Model (Scikit-learn)", "Rainfall Prediction"],
  },
  {
    id: "zoom-attendance",
    title: "Zoom Attendance Certification System",
    category: "data-science",
    tagline: "A system for managing and analyzing Zoom session attendance and supporting attendance certification.",
    description:
      "Processes and analyzes Zoom session attendance data to support attendance tracking, session analytics, and the attendance certification workflow.",
    problem:
      "Manually tracking who attended Zoom sessions and verifying attendance for certification is time-consuming and error-prone.",
    solution:
      "A system that ingests attendance data, analyzes session participation using Pandas, and supports the attendance certification workflow.",
    keyFeatures: [
      "Attendance data processing",
      "Session participation analysis",
      "Attendance certification support",
    ],
    technologies: ["Python", "Pandas", "Data Processing", "Data Analytics"],
    github: `${GITHUB_BASE}/zoom-attendance-system`, // TODO: replace with the real repo URL
    liveDemo: null,
    featured: false,
    visual: "zoom",
    architecture: ["Zoom Attendance Data", "Data Processing (Pandas)", "Session Analysis", "Certification Support"],
  },
];

// Categories shown in the filter bar — derived from the projects above.
export const projectCategories = [
  { id: "all", label: "All" },
  { id: "ai-ml", label: "AI/ML" },
  { id: "gen-ai", label: "Generative AI" },
  { id: "data-science", label: "Data Science" },
] as const;

export const categoryLabels: Record<Project["category"], string> = {
  "ai-ml": "AI/ML",
  "gen-ai": "Generative AI",
  "data-science": "Data Science",
};

// ------------------------------------------------------------
// CERTIFICATIONS
// ------------------------------------------------------------
export const certifications: Certification[] = [
  { name: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services" },
  { name: "Responsive Web Design", issuer: "freeCodeCamp" },
];

// ------------------------------------------------------------
// ACHIEVEMENTS
// ------------------------------------------------------------
export const achievements: Achievement[] = [
  {
    title: "1st Place — Technical Quiz",
    event: "Pragna 2K26",
    detail: "Secured first place in the technical quiz at Pragna 2K26.",
  },
  {
    title: "1st Place — Code Buzz",
    event: "Coding Competition",
    detail: "Secured first place in Code Buzz, a coding competition.",
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: "work" | "education" | "leadership";
  /** Employment type for work roles (Internship, Part-time, Full-time). */
  employmentType?: string;
  points: string[];
  tags?: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Quality Assurance Tester",
    company: "CardChirp",
    employmentType: "Part-time",
    location: "Miami, Florida, United States (Remote)",
    period: "Sep 2026 to Present",
    type: "work",
    points: [
      "Test product features before release and report bugs with clear steps to reproduce.",
      "Check that new changes work as expected and flag quality issues to the development team.",
    ],
    tags: ["Test Assurance", "Software Quality"],
  },
  {
    role: "Full Stack Engineer",
    company: "FlipMeet",
    employmentType: "Full-time",
    location: "Hyderabad, Sindh, Pakistan (Remote)",
    period: "Sep 2026 to Present",
    type: "work",
    points: [
      "Build and maintain features across the frontend and backend of the product.",
      "Find and fix bugs to keep the app smooth and reliable for users.",
    ],
    tags: ["Full-Stack Development"],
  },
  {
    role: "MERN Stack Developer",
    company: "Falcon Solutions (Pvt) Ltd",
    employmentType: "Internship",
    location: "Lahore, Punjab, Pakistan (Remote)",
    period: "Oct 2026 to Nov 2026",
    type: "work",
    points: [
      "Built web application features with the MERN stack (MongoDB, Express, React, Node.js).",
      "Worked remotely with the team on frontend components and backend APIs.",
    ],
    tags: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    role: "Software Developer",
    company: "Center for Advanced Research in Engineering, CARE",
    employmentType: "Internship",
    location: "Punjab, Pakistan (Hybrid)",
    period: "Jun 2025 to Aug 2025",
    type: "work",
    points: [
      "Developed smart contracts and decentralized applications on Ethereum, implementing secure transaction logic and access control.",
      "Integrated IPFS for decentralized storage, ensuring data immutability and distributed access.",
      "Conducted security audits and gas optimization on smart contracts, reducing transaction costs by 25%.",
    ],
    tags: ["Solidity", "Ethereum", "IPFS", "Hardhat"],
  },
  {
    role: "Full Stack Developer",
    company: "Zapply",
    employmentType: "Internship",
    location: "United States (Remote)",
    period: "Jun 2025 to Aug 2025",
    type: "work",
    points: [
      "Architected and deployed end-to-end web applications and Chrome extensions, handling both frontend integration and backend API development.",
      "Implemented CI/CD pipelines using DevOps best practices, reducing deployment time by 40% and improving code quality through automated testing.",
      "Optimized application performance through database query optimization and caching, improving load times by 35%.",
      "Collaborated asynchronously across time zones using Git workflows, code reviews, and agile methodologies.",
    ],
    tags: ["React", "Node.js", "CI/CD", "Chrome Extensions"],
  },
  {
    role: "Python Developer",
    company: "CodeAlpha",
    employmentType: "Internship",
    location: "Remote",
    period: "Jul 2024 to Aug 2024",
    type: "work",
    points: [
      "Built Python-based automation tools and an NLP-powered chatbot with conversation-flow management and context handling.",
      "Optimized data-processing pipelines using pandas and NumPy, reducing execution time by 30% via vectorization.",
      "Delivered clean, maintainable code following PEP 8 with comprehensive documentation and unit tests.",
    ],
    tags: ["Python", "NLP", "pandas", "Automation"],
  },
];

export const education: ExperienceItem[] = [
  {
    role: "B.E. Computer Engineering",
    company: "National University of Sciences and Technology (NUST EME)",
    location: "Islamabad, Pakistan",
    period: "2022 to 2026",
    type: "education",
    points: [
      "Relevant coursework: Machine Learning, Deep Learning, Digital Image Processing, Database Systems, Data Structures & Algorithms, Computer Architecture, Embedded Systems.",
    ],
    tags: ["ML", "Deep Learning", "Computer Architecture", "DSA"],
  },
  {
    role: "FSc Pre-Engineering",
    company: "Punjab Group of Colleges",
    location: "Rawalpindi, Pakistan",
    period: "2020 to 2022",
    type: "education",
    points: ["Pre-engineering foundation in mathematics, physics, and computing."],
  },
];

export const leadership: ExperienceItem[] = [
  {
    role: "Director of Security & Protocols",
    company: "COMPPEC, NUST",
    location: "Islamabad, Pakistan",
    period: "2025",
    type: "leadership",
    points: [
      "Led security operations for a 500+ participant technical competition, coordinating 20+ team members and managing event logistics and protocol enforcement.",
    ],
  },
  {
    role: "Deputy Director of Promotions",
    company: "COMPPEC, NUST",
    location: "Islamabad, Pakistan",
    period: "2024",
    type: "leadership",
    points: [
      "Managed event promotions through digital campaigns, campus outreach, and coordination with design and media teams to maximize registrations.",
    ],
  },
  {
    role: "Deputy Director of Media Coverage",
    company: "EME Media Club, NUST",
    location: "Islamabad, Pakistan",
    period: "2023 to 2024",
    type: "leadership",
    points: [
      "Organized and led media coverage for university events: photography, videography, and content publishing for professional documentation.",
    ],
  },
];

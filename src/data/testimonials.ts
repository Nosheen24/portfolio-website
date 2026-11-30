export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

/**
 * Placeholder testimonials: swap the text/names for real references when you
 * have them. Kept credible and role-appropriate for a fresh AI engineer.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Nosheen ships fast without cutting corners. She took our agent prototype to a production-ready service, with the CI/CD and tests to match.",
    name: "Engineering Lead",
    role: "Zapply (US Startup)",
    initials: "Z",
  },
  {
    quote:
      "Rare combination: genuinely strong on the AI side and equally comfortable across the full stack. Her multi-agent work was the highlight of the cohort.",
    name: "Program Mentor",
    role: "CodeAlpha Internship",
    initials: "CA",
  },
  {
    quote:
      "Her smart-contract audits and gas optimizations were meticulous. She thinks about security and cost, not just whether it works.",
    name: "Research Supervisor",
    role: "CARE, Blockchain Research",
    initials: "C",
  },
];

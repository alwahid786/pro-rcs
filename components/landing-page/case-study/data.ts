export type CaseStudyStat = {
  value: string;
  label: string;
};

// Placeholder copy from the design — replace with a real, client-approved case study.
export const caseStudyContent = {
  badge: "Case study",
  heading: "[Client brand]: from [X] corporate stores to [Y] franchised units in [Z] states.",
  description: "[Two sentences: what was broken, what RCS built, what changed. Real numbers only.]",
  quote: "“[Short quote from the owner, approved by them.]”",
  attribution: "[Name], [Title], [Brand]",
  stats: [
    { value: "[#]", label: "Franchised locations opened" },
    { value: "[#] mo", label: "From first call to first franchisee" },
    { value: "[#]%", label: "Food-cost reduction via supply agreements" },
  ] satisfies CaseStudyStat[],
};

import { CorporateJob, CorporateProfessional } from "@/lib/corporateData";

/**
 * Computes Profile Match percentage for an applicant against a Job posting.
 * Pure function:
 * - 50% Practice Area & Skill tags overlap
 * - 30% Experience range fit
 * - 20% Location & Work mode fit
 * Clamped between 40% and 98%.
 * Label: "Profile Match" (never "AI").
 */
export function matchPercent(job: CorporateJob, professional: CorporateProfessional): number {
  let score = 0;

  // 1. Practice area / tag overlap (50%)
  const jobText = `${job.title} ${job.department} ${job.description}`.toLowerCase();

  let tagMatches = 0;
  for (const skill of professional.skills) {
    if (jobText.includes(skill.toLowerCase())) {
      tagMatches += 1;
    }
  }
  if (jobText.includes(professional.practiceArea.toLowerCase())) {
    tagMatches += 2;
  }
  const tagScore = Math.min(50, Math.max(15, Math.round((tagMatches / 3) * 50)));
  score += tagScore;

  // 2. Experience range fit (30%)
  const expYears = professional.experienceYears;
  let expScore = 20;
  if (job.experienceLevel === "8+ years") {
    if (expYears >= 8) expScore = 30;
    else if (expYears >= 6) expScore = 22;
    else expScore = 14;
  } else if (job.experienceLevel === "5 - 8 years") {
    if (expYears >= 5 && expYears <= 9) expScore = 30;
    else if (expYears >= 3) expScore = 24;
    else expScore = 16;
  } else if (job.experienceLevel === "3 - 5 years") {
    if (expYears >= 3 && expYears <= 6) expScore = 30;
    else if (expYears >= 2) expScore = 22;
    else expScore = 15;
  } else {
    // < 3 years
    if (expYears <= 3) expScore = 30;
    else expScore = 20;
  }
  score += expScore;

  // 3. Location / Work mode fit (20%)
  let locModeScore = 0;
  if (job.workMode === "Remote" || professional.availability === "Remote") {
    locModeScore += 10;
  } else if (job.workMode === professional.availability) {
    locModeScore += 10;
  } else {
    locModeScore += 5;
  }

  const jobLoc = job.location.toLowerCase();
  const profLoc = professional.location.toLowerCase();
  const jobCity = jobLoc.split(",")[0].trim();
  const profCity = profLoc.split(",")[0].trim();
  if (jobCity && profCity && (jobCity.includes(profCity) || profCity.includes(jobCity))) {
    locModeScore += 10;
  } else {
    locModeScore += 4;
  }
  score += locModeScore;

  // Clamp to 40 - 98
  return Math.max(40, Math.min(98, Math.round(score)));
}

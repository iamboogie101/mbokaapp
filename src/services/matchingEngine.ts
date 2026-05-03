import type { Worker, Job } from '../types';

const BOOST_DAYS = 14;
const BOOST_MULTIPLIER = 1.5;

export function calculateVisibilityScore(worker: Worker, jobLocation: string): number {
  // Reliability (40%) - assumed 0-100
  const reliabilityScore = worker.reliability * 0.40;

  // Rating (20%) - 0-5 scaled to 0-100
  const ratingScore = (worker.rating * 20) * 0.20;

  // Response Speed (15%) - 0-100
  const responseSpeedScore = worker.responseSpeed * 0.15;

  // Job History (15%) - cap at 100 jobs for max score
  const historyScore = Math.min(worker.jobHistoryCount, 100) * 0.15;

  // Proximity (10%) - simple boolean check for MVP
  const proximityScore = (worker.location.toLowerCase() === jobLocation.toLowerCase() ? 100 : 0) * 0.10;

  let baseScore = reliabilityScore + ratingScore + responseSpeedScore + historyScore + proximityScore;

  // Apply Boost for New Workers
  const joinDate = new Date(worker.joinDate);
  const now = new Date();
  const daysSinceJoin = (now.getTime() - joinDate.getTime()) / (1000 * 3600 * 24);

  if (daysSinceJoin <= BOOST_DAYS) {
    baseScore = Math.min(baseScore * BOOST_MULTIPLIER, 100); // Cap at 100
  }

  return Math.round(baseScore);
}

export function dispatchJobToWorkers(job: Job, allWorkers: Worker[]): Worker[] {
  // 1. Filter by service type and verified status
  const eligibleWorkers = allWorkers.filter(w => 
    w.verified && w.serviceTypes.includes(job.serviceType)
  );

  // 2. Calculate scores
  const scoredWorkers = eligibleWorkers.map(w => ({
    ...w,
    visibilityScore: calculateVisibilityScore(w, job.location)
  }));

  // 3. Sort descending by score
  scoredWorkers.sort((a, b) => (b.visibilityScore || 0) - (a.visibilityScore || 0));

  // 4. Return top 3-5 (we'll just use 3 for MVP)
  return scoredWorkers.slice(0, 3);
}

export type SpamLikeliness = 'low' | 'mid' | 'high';
export type SpamAssessment = { likeliness: SpamLikeliness };

// getSpamLikeliness maps scores classified as spam by the existing review flow into display bands.
export function getSpamLikeliness(score: number | null | undefined): SpamLikeliness | null {
  if (score == null || score <= 60) return null;
  if (score <= 73) return 'low';
  if (score <= 86) return 'mid';
  return 'high';
}

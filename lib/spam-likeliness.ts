export type SpamLikeliness = 'low' | 'mid' | 'high';
export type SpamAssessment = { likeliness: SpamLikeliness };

// getSpamAssessment classifies scams using both scores and maps the computed scam level to a display band.
export function getSpamAssessment(spamLikelihood: number | null | undefined, truthfulness: number | null | undefined): SpamAssessment | null {
  if (spamLikelihood == null || truthfulness == null || spamLikelihood <= 40 || truthfulness >= 60) return null;

  const scamLevel = spamLikelihood + (100 - truthfulness) / 2;
  if (scamLevel <= 60) return { likeliness: 'low' };
  if (scamLevel <= 80) return { likeliness: 'mid' };
  return { likeliness: 'high' };
}

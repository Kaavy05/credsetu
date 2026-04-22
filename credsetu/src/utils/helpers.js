import T from '../tokens.js';

export const tierColor = (tier) => ({ GREEN: T.green, YELLOW: T.yellow, ORANGE: T.orange, RED: T.red }[tier] || T.slate);
export const tierBg = (tier) => ({ GREEN: T.greenBg, YELLOW: T.yellowBg, ORANGE: T.orangeBg, RED: T.redBg }[tier] || "#f8fafc");
export const statusColor = (s) => ({
  "Submitted": T.slate, "Under Review": T.teal, "More Info Required": T.saffron,
  "Approved": T.green, "Rejected": T.red,
}[s] || T.slate);

export function ScoreColor(score) {
  if (score >= 720) return T.green;
  if (score >= 650) return T.yellow;
  if (score >= 580) return T.orange;
  return T.red;
}

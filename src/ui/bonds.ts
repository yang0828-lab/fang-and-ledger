export function bondLine(name: string, score: number): string {
  if (score >= 8) return `${name} is in deeper than he meant to get.`;
  if (score >= 4) return `${name} has let you closer than is wise.`;
  if (score >= 1) return `${name} is interested, and trying not to show it.`;
  if (score >= 0) return `${name} is still deciding what you are to him.`;
  if (score >= -3) return `${name} is keeping a careful distance.`;
  return `${name} does not trust the reason you came.`;
}

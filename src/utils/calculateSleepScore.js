export function calculateSleepScore(phases) {
  return (
    phases.deep * 1.2 +
    phases.light * 0.8 +
    phases.rem * 1.1 -
    phases.awake * 0.5
  );
}

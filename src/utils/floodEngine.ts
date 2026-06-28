

export function getFloodScore(
  currentWL: number,
  dangerWL: number
) {
  const diff =
    currentWL - dangerWL;

  if (diff >= 0)
    return 100;

  if (diff >= -0.5)
    return 75;

  if (diff >= -1)
    return 50;

  return 25;
}

export function getHighestThreat(
  gauges: any[]
) {
  return gauges.reduce(
    (highest, current) => {
      const currentScore =
        getFloodScore(
          current.currentWL,
          current.dangerWL
        );

      const highestScore =
        getFloodScore(
          highest.currentWL,
          highest.dangerWL
        );

      return currentScore >
        highestScore
        ? current
        : highest;
    }
  );
}

export function getAverageFloodScore(
  gauges: any[]
) {
  const total =
    gauges.reduce(
      (sum, gauge) =>
        sum +
        getFloodScore(
          gauge.currentWL,
          gauge.dangerWL
        ),
      0
    );

  return Math.round(
    total / gauges.length
  );
}
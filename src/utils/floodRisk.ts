export function getFloodStatus(
  currentWL: number,
  dangerWL: number
) {
  const diff =
    currentWL - dangerWL;

  if (diff >= 0)
    return "CRITICAL";

  if (diff >= -0.5)
    return "ALERT";

  if (diff >= -1)
    return "WATCH";

  return "NORMAL";
}
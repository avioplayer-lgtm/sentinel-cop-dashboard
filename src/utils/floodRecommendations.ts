export function getFloodRecommendations(
  status: string,
  hoursToDanger: number | null
): string[] {

  if (status === "Already Above DL") {
    return [
      "Deploy Boat Team",
      "Activate Relief Camp",
      "Alert Civil Administration",
      "Prepare Evacuation",
    ];
  }

  if (
    hoursToDanger !== null &&
    hoursToDanger <= 6
  ) {
    return [
      "Pre-position Rescue Teams",
      "Warn Vulnerable Villages",
      "Keep Boats Ready",
      "Monitor Hourly",
    ];
  }

  if (
    hoursToDanger !== null &&
    hoursToDanger <= 24
  ) {
    return [
      "Increase Monitoring",
      "Prepare Relief Stores",
      "Coordinate with SDRF",
    ];
  }

  return [
    "Routine Monitoring",
  ];
}
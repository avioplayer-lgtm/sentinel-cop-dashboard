export function calculateOverallRisk(
floodRisk: number,
civilRisk: number,
routeRisk: number
) {
return Math.round(
(floodRisk +
civilRisk +
routeRisk) / 3
);
}

export function getRiskStatus(
score: number
) {
if (score <= 25)
return "Normal";

if (score <= 50)
return "Watch";

if (score <= 75)
return "Alert";

return "Critical";
}

export function getRiskColor(
score: number
) {
if (score <= 25)
return "text-green-400";

if (score <= 50)
return "text-yellow-400";

if (score <= 75)
return "text-orange-400";

return "text-red-400";
}

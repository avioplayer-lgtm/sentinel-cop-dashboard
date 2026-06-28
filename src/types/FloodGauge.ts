export interface FloodGauge {
  id: number;
  name: string;
  district: string;
  aorId: number;

  lat: number;
  lng: number;

  currentWL: number;
  previousWL: number;
  dangerWL: number;
}
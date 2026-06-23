export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface RouteStats {
  distanceMeters: number;
  estimatedMinutes: number;
  pointCount: number;
}

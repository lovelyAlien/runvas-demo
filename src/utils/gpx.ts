import { Coordinate } from '../types';

export function buildGpxString(coordinates: Coordinate[], routeName = 'Runvas Route'): string {
  const now = new Date().toISOString();

  const trackPoints = coordinates
    .map(
      ({ latitude, longitude }) =>
        `    <trkpt lat="${latitude}" lon="${longitude}"><time>${now}</time></trkpt>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Runvas"
  xmlns="http://www.topografix.com/GPX/1/1"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.topografix.com/GPX/1/1
    http://www.topografix.com/GPX/1/1/gpx.xsd">
  <metadata>
    <name>${routeName}</name>
    <time>${now}</time>
  </metadata>
  <trk>
    <name>${routeName}</name>
    <trkseg>
${trackPoints}
    </trkseg>
  </trk>
</gpx>`;
}

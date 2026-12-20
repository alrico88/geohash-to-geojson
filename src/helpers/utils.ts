import CheapRuler from 'cheap-ruler';
import type { Feature, GeoJsonProperties, Polygon, Position } from 'geojson';
import { getGeohashAsLatLon } from './geohash.ts';
import { polygon } from './geojson.ts';

export interface RulerLike {
  distance(a: [number, number], b: [number, number]): number;
  destination(p: [number, number], dist: number, bearing: number): [number, number];
}

const defaultCircleSteps = 32;
const minCircleSteps = 3;
const startBearing = -360;

export function createCheapRuler(latitude: number): RulerLike {
  return new CheapRuler(latitude, 'meters');
}

/**
 * Gets distance between points in meters
 *
 * @param  {Position} pointA First point
 * @param  {Position} pointB Second point
 * @return {number} Distance in meters
 */
export function getDistance(pointA: Position, pointB: Position, ruler: RulerLike): number {
  return ruler.distance(pointA as [number, number], pointB as [number, number]);
}

/**
 * Creates a circle polygon Feature from a Geohash
 *
 * @param  {string} geohash Geohash to turn into circle
 * @param  {number} radius Radius of the circle
 * @param  {GeoJsonProperties} [properties={}] GeoJSON properties to embed in the resulting Feature
 * @param  {number} steps Number of coordinates for the circle
 * @return {Feature<Polygon>} The geohash as a circle
 */
export function createCircleFromGeohash(
  geohash: string,
  radius: number,
  properties: GeoJsonProperties = {},
  steps = defaultCircleSteps,
  ruler?: RulerLike
): Feature<Polygon> {
  if (!Number.isInteger(steps) || steps < minCircleSteps) {
    throw new RangeError(`Circle steps must be an integer >= ${minCircleSteps}`);
  }

  const { latitude, longitude } = getGeohashAsLatLon(geohash);

  const rulerToUse = ruler ?? createCheapRuler(latitude);

  const coords: Position[] = [];

  for (let i = 0; i < steps; i++) {
    const bearing = (i * startBearing) / steps;
    coords.push(rulerToUse.destination([longitude, latitude], radius, bearing));
  }

  coords.push(coords[0]);

  return polygon([coords], properties);
}

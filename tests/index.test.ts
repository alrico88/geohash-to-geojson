import bbox from '@turf/bbox';
import { describe, expect, it } from 'vitest';
import CheapRuler from 'cheap-ruler';
import {
  geohashesToFeatureCollection,
  geohashToCircleFeature,
  geohashToCircleGeometry,
  geohashToPointFeature,
  geohashToPolygonFeature,
  geohashToPolygonGeometry,
} from '../src/index.ts';
import { getGeohashAsBBox } from '../src/helpers/geohash.ts';
import { createCircleFromGeohash } from '../src/helpers/utils.ts';

describe('Geohash to polygon shapes methods', () => {
  it('Same geohash should always return same GeoJSON Feature', () => {
    expect(geohashToPolygonFeature('ezjmgwm')).toEqual({
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-3.706512451171875, 40.420074462890625],
            [-3.70513916015625, 40.420074462890625],
            [-3.70513916015625, 40.42144775390625],
            [-3.706512451171875, 40.42144775390625],
            [-3.706512451171875, 40.420074462890625],
          ],
        ],
      },
    });
  });

  it('Same geohash should always return same GeoJSON Point Feature', () => {
    expect(geohashToPointFeature('ezjmgwm')).toEqual({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [-3.7058258056640625, 40.42076110839844],
      },
      properties: {
        geohash: 'ezjmgwm',
      },
    });
  });

  it('Same geohash should always return same GeoJSON Geometry', () => {
    expect(geohashToPolygonGeometry('ezjmgwm')).toEqual({
      type: 'Polygon',
      coordinates: [
        [
          [-3.706512451171875, 40.420074462890625],
          [-3.70513916015625, 40.420074462890625],
          [-3.70513916015625, 40.42144775390625],
          [-3.706512451171875, 40.42144775390625],
          [-3.706512451171875, 40.420074462890625],
        ],
      ],
    });
  });

  it('Same array of geohashes should always return same GeoJSON FeatureCollection', () => {
    expect(geohashesToFeatureCollection(['ezjmgwm', 'ezjmgwn'])).toEqual({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [-3.706512451171875, 40.420074462890625],
                [-3.70513916015625, 40.420074462890625],
                [-3.70513916015625, 40.42144775390625],
                [-3.706512451171875, 40.42144775390625],
                [-3.706512451171875, 40.420074462890625],
              ],
            ],
          },
        },
        {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [-3.70513916015625, 40.418701171875],
                [-3.703765869140625, 40.418701171875],
                [-3.703765869140625, 40.420074462890625],
                [-3.70513916015625, 40.420074462890625],
                [-3.70513916015625, 40.418701171875],
              ],
            ],
          },
        },
      ],
    });
  });
});

describe('Geohash to circle shape methods', () => {
  const testHash = 'ezjmgwm';
  const geohashAsBBox = getGeohashAsBBox(testHash);
  const [minHashLon, minHashLat, maxHashLon, maxHashLat] = geohashAsBBox;

  it('Asking for a circle inside of a geohash, with a percentage less than 100, should not exceed the BBox of the geohash', () => {
    const geohashAsCircle = geohashToCircleFeature(testHash, 80);
    const [minCircleLon, minCircleLat, maxCircleLon, maxCircleLat] = bbox(geohashAsCircle);
    const conditions = [
      minCircleLon > minHashLon,
      minCircleLat > minHashLat,
      maxCircleLon < maxHashLon,
      maxCircleLat < maxHashLat,
    ];
    expect(conditions.includes(false)).toBe(false);
  });

  it('geohashToCircleGeometry should return a valid Polygon Geometry', () => {
    const geometry = geohashToCircleGeometry(testHash, 80);
    expect(geometry.type).toBe('Polygon');
    expect(geometry.coordinates[0].length).toBeGreaterThan(3);
  });

  it('geohashToCircleFeature should accept custom ruler and steps options', () => {
    const ruler = new CheapRuler(40.42, 'meters');
    const circle = geohashToCircleFeature(testHash, 50, {}, { ruler, steps: 64 });
    expect(circle.type).toBe('Feature');
    expect(circle.geometry.type).toBe('Polygon');
    expect(circle.geometry.coordinates[0].length).toBe(65);
  });

  it('geohashToCircleGeometry should forward options instead of using them as properties', () => {
    const geometry = geohashToCircleGeometry(testHash, 50, { steps: 16 });
    expect(geometry.type).toBe('Polygon');
    expect(geometry.coordinates[0].length).toBe(17);
  });

  it('geohashToCircleFeature should reject invalid steps values', () => {
    expect(() => geohashToCircleFeature(testHash, 50, {}, { steps: 2 })).toThrow(RangeError);
    expect(() => geohashToCircleFeature(testHash, 50, {}, { steps: 0 })).toThrow(RangeError);
    expect(() => geohashToCircleFeature(testHash, 50, {}, { steps: 4.5 })).toThrow(RangeError);
  });

  it('createCircleFromGeohash should create a default CheapRuler when omitted', () => {
    const circle = createCircleFromGeohash(testHash, 50);
    expect(circle.type).toBe('Feature');
    expect(circle.geometry.type).toBe('Polygon');
    expect(circle.geometry.coordinates[0].length).toBe(33);
  });

  it('geohashToPointFeature should not allow caller properties to overwrite geohash', () => {
    const feature = geohashToPointFeature(testHash, {
      geohash: 'wrong',
      label: 'ok',
    });
    expect(feature.properties).toEqual({
      geohash: testHash,
      label: 'ok',
    });
  });
});

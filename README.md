# geohash-to-geojson

Convert geohashes into GeoJSON polygon, point, and circle features, geometries, or a FeatureCollection.

## Installation

```bash
npm i geohash-to-geojson
```

Supports both ESM and CommonJS. Requires Node.js `>=22`.

## Usage

### ESM

```ts
import { geohashToPolygonFeature } from 'geohash-to-geojson';

const feature = geohashToPolygonFeature('ezjmgz');
```

### CommonJS

```js
const { geohashToPolygonFeature } = require('geohash-to-geojson');

const feature = geohashToPolygonFeature('ezjmgz');
```

## API

### Types

#### `CircleOptions`

```ts
type CircleOptions = {
  ruler?: CheapRuler;
  steps?: number;
};
```

- `ruler`: Optional `CheapRuler` instance (in `'meters'`) to reuse when computing distances and circle coordinates.
- `steps`: Number of vertices used to approximate the circle polygon (default: `32`). Must be an integer `>= 3` or a `RangeError` is thrown.

### Functions

#### `geohashToPolygonFeature(geohash, properties?)`

Converts a geohash string to a GeoJSON `Feature<Polygon>` (counter-clockwise ring order).

| Parameter    | Type                | Default | Description                                  |
| ------------ | ------------------- | ------- | -------------------------------------------- |
| `geohash`    | `string`            | —       | Geohash to convert                           |
| `properties` | `GeoJsonProperties` | `{}`    | Properties to embed in the resulting Feature |

Returns `Feature<Polygon>`.

#### `geohashToPolygonGeometry(geohash)`

Converts a geohash string to a GeoJSON `Polygon` geometry.

| Parameter | Type     | Description        |
| --------- | -------- | ------------------ |
| `geohash` | `string` | Geohash to convert |

Returns `Polygon`.

#### `geohashToPointFeature(geohash, properties?)`

Converts a geohash string to a GeoJSON `Feature<Point>` at the geohash centroid. The computed `geohash` property is always preserved (caller properties are spread before `geohash`).

| Parameter    | Type                | Default | Description                                             |
| ------------ | ------------------- | ------- | ------------------------------------------------------- |
| `geohash`    | `string`            | —       | Geohash to convert                                      |
| `properties` | `GeoJsonProperties` | `{}`    | Additional properties to embed in the resulting Feature |

Returns `Feature<Point>`.

#### `geohashToCircleFeature(geohash, percentage, properties?, options?)`

Converts a geohash string to a circular GeoJSON `Feature<Polygon>` covering `percentage`% of the smallest side of the geohash bounding box. Uses a `CheapRuler` initialized at the geohash centroid latitude unless `options.ruler` is provided.

| Parameter    | Type                | Default     | Description                                  |
| ------------ | ------------------- | ----------- | -------------------------------------------- |
| `geohash`    | `string`            | —           | Geohash to convert                           |
| `percentage` | `number`            | —           | Percentage of the geohash size to cover      |
| `properties` | `GeoJsonProperties` | `{}`        | Properties to embed in the resulting Feature |
| `options`    | `CircleOptions`     | `undefined` | Optional `ruler` and `steps` settings        |

Returns `Feature<Polygon>`. Throws `RangeError` if `options.steps` is not an integer `>= 3`.

#### `geohashToCircleGeometry(geohash, percentage, options?)`

Converts a geohash string to a circular GeoJSON `Polygon` geometry.

| Parameter    | Type            | Default     | Description                             |
| ------------ | --------------- | ----------- | --------------------------------------- |
| `geohash`    | `string`        | —           | Geohash to convert                      |
| `percentage` | `number`        | —           | Percentage of the geohash size to cover |
| `options`    | `CircleOptions` | `undefined` | Optional `ruler` and `steps` settings   |

Returns `Polygon`.

#### `wrapAsFeatureCollection(featuresArray)`

Wraps an array of GeoJSON `Feature` objects in a `FeatureCollection`.

| Parameter       | Type        | Description      |
| --------------- | ----------- | ---------------- |
| `featuresArray` | `Feature[]` | Features to wrap |

Returns `FeatureCollection`.

#### `geohashesToFeatureCollection(hashes)`

Converts an array of geohashes into a `FeatureCollection` of polygon features.

| Parameter | Type       | Description          |
| --------- | ---------- | -------------------- |
| `hashes`  | `string[]` | Geohashes to convert |

Returns `FeatureCollection`.

## Development

```bash
bun install
bun run check
bun run coverage
bun run build
```

## License

MIT

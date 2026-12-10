declare module '@svg-maps/brazil' {
  export interface SvgMapLocation {
    name: string;
    id: string;
    path: string;
  }
  export interface SvgMapData {
    label: string;
    viewBox: string;
    locations: SvgMapLocation[];
  }
  const brazilMap: SvgMapData;
  export default brazilMap;
}

declare module 'world-atlas/countries-110m.json' {
  import type { Topology, GeometryCollection } from 'topojson-specification';
  const topology: Topology<{
    countries: GeometryCollection<{ name: string }>;
  }>;
  export default topology;
}

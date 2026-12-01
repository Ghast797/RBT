// Klocek „dron” (M3, M6): wspólna część aplikacji drona — aktywacja, ładunek, plan miasta z decyzją, lot.
// Zob. docs/scenario-engine.md, sekcja 6. Część po przylocie dostarcza misja (`renderArrived`).

export { DroneFlight, DroneGlyph, DroneActionButton, type DroneFlightProps } from './DroneFlight';
export { DroneMap, type DroneMapProps } from './DroneMap';
export * from './droneFlightLogic';
export * from './types';

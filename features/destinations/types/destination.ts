export type Destination = {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  population?: number;
  timezone?: string;
};

export type DestinationSearchResponse = {
  destination: Destination;
};

export interface EventVenue {
  id: string;
  name: string;
  city: string;
  street: string | null;
  house: string | null;
  formatted_address: string | null;
  district_code: string | null;
  latitude: number;
  longitude: number;
  capacity: number | null;
}

export interface EventArtist {
  id: string;
  name: string;
}

export interface EventProperties {
  id: string;
  title: string;
  description: string | null;
  starts_at: string;
  ends_at: string | null;
  price_rub: number | null;
  age_rating: number | null;
  genre_code: string | null;
  status: string;
  sold_tickets: number;
  available_tickets: number;
  occupancy_percent: number;
  venue: EventVenue;
  artist?: EventArtist | null;
}

export interface EventFeature {
  type: 'Feature';
  id: string;
  geometry: {
    type: 'Point';
    coordinates: [number, number];
  };
  properties: EventProperties;
}

export interface EventsGeoJSON {
  type: 'FeatureCollection';
  features: EventFeature[];
}

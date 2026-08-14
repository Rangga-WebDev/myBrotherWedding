/** @format */

export type Person = {
  firstName: string;
  fullName: string;
  childOrder: string;
  father: string;
  mother: string;
};

export type WeddingEvent = {
  title: string;
  eyebrow: string;
  date: string;
  time: string;
  description: string;
};

export type Venue = {
  name: string;
  address: string;
  city: string;
  country: string;

  coordinates: {
    latitude: string;
    longitude: string;
  };

  mapsUrl: string;
};

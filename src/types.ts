export type PropertyType = 'Plot' | 'Shed' | 'Retail Store' | 'Apartment' | 'Villa' | 'Other';

export interface Property {
  id: number;
  name: string;
  type: PropertyType;
  price: number; // in USD
  location: string;
  description: string;
  imageUrl?: string;
  coordinates?: { lat: number; lng: number };
}



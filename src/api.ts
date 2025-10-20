import { Property } from './types';

const BASE = '/api';

export async function fetchProperties(): Promise<Property[]> {
  const res = await fetch(`${BASE}/properties`);
  if (!res.ok) throw new Error('Failed to fetch properties');
  return res.json();
}

export async function createProperty(input: Omit<Property, 'id'>): Promise<Property> {
  const res = await fetch(`${BASE}/properties`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input)
  });
  if (!res.ok) throw new Error('Failed to create property');
  return res.json();
}



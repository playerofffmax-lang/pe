export interface GeocodingResult {
  lat: number;
  lon: number;
  display_name: string;
}

export async function geocodeAddress(address: string): Promise<GeocodingResult | null> {
  try {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const searchQueries = [
      `${address}, India`,
      address,
      address.split(',').slice(-3).join(',') + ', India'
    ];

    for (const query of searchQueries) {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=3&countrycodes=in`,
        {
          headers: {
            'User-Agent': 'MobileLocationFinder/1.0'
          }
        }
      );

      if (!response.ok) continue;

      const data = await response.json();

      if (data && data.length > 0) {
        const bestResult = data.find((r: any) =>
          r.type !== 'country' && r.importance > 0.3
        ) || data[0];

        return {
          lat: parseFloat(bestResult.lat),
          lon: parseFloat(bestResult.lon),
          display_name: bestResult.display_name
        };
      }

      await new Promise(resolve => setTimeout(resolve, 500));
    }

    return null;
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
}

export function extractLocationFromResponse(data: any): string {
  // Try to extract location information from the API response
  // Prefer cleaned address first, then fall back to other fields
  if (data.address) {
    return data.address;
  }

  const locationParts: string[] = [];
  if (data.city) locationParts.push(data.city);
  if (data.circle) locationParts.push(data.circle);
  if (data.state) locationParts.push(data.state);

  return locationParts.length > 0 ? locationParts.join(', ') : 'India';
}

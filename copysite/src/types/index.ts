export interface LocationData {
  mobile: string;
  operator: string;
  circle: string;
  state: string;
  city?: string;
  address?: string;
  [key: string]: any;
}

export interface SearchResult {
  data: LocationData | null;
  error: string | null;
  loading: boolean;
}

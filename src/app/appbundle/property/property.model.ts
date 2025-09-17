export interface Property {
  propertyId: number;
  sellerId: number;
  title: string;
  location: string;
  price: number;
  type: string;
  size: number;
  bedrooms: number;
  bathrooms: number;
  status: string;
  images: string[];
  propertyID?: number;
  sellerID?: number;
}

export interface SearchFilters {
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  type?: string;
  minBedrooms?: number;
} 
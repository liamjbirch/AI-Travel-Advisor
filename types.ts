
export interface SearchFormData {
  cityOrAirport: string;
  budget: string;
  dateFrom: string;
  dateTo: string;
  distance: number;
  experienceLevel: number;
  limitations: string;
}

export interface Experience {
  category: string;
  title: string;
  description: string;
  bookingLinks: string;
}

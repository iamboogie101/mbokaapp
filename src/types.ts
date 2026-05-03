export type Role = 'Customer' | 'Worker' | 'Admin';

export type ServiceType = 'Plumber' | 'Electrician' | 'Mama Fua' | 'Delivery Rider' | 'Tutor' | 'Graphic Designer' | 'Water Refill' | 'Laundromat';

export interface User {
  id: string;
  name: string;
  role: Role;
  phone: string;
}

export interface Worker extends User {
  role: 'Worker';
  serviceTypes: ServiceType[];
  reliability: number; // 0-100
  rating: number; // 0-5
  responseSpeed: number; // 0-100 (higher is faster)
  jobHistoryCount: number;
  location: string; // Simplification of proximity
  joinDate: string; // ISO string
  verified: boolean;
  visibilityScore?: number; // Calculated dynamically
}

export interface Customer extends User {
  role: 'Customer';
}

export type JobStatus = 'Pending' | 'Dispatched' | 'Accepted' | 'Completed';
export type PriceType = 'Fixed' | 'Quote';

export interface Job {
  id: string;
  customerId: string;
  serviceType: ServiceType;
  location: string;
  description: string;
  priceType: PriceType;
  priceAmount?: number; // If fixed
  status: JobStatus;
  createdAt: string;
  dispatchedTo: string[]; // Worker IDs
  acceptedBy?: string; // Worker ID
  quotes?: Quote[];
}

export interface Quote {
  workerId: string;
  amount: number;
  status: 'Pending' | 'Accepted' | 'Rejected';
}

export interface Review {
  id: string;
  jobId: string;
  workerId: string;
  customerId: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

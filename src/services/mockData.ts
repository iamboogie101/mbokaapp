import type { Customer, Worker, Job, Review } from '../types';

export const mockCustomers: Customer[] = [
  { id: 'c1', name: 'Wanjiku Customer', role: 'Customer', phone: '0712345678' },
  { id: 'c2', name: 'Ochieng Customer', role: 'Customer', phone: '0723456789' }
];

const today = new Date();
const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
const lastMonth = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

export const mockWorkers: Worker[] = [
  {
    id: 'w1', name: 'Kamau Plumber (Veteran)', role: 'Worker', phone: '0734567890',
    serviceTypes: ['Plumber'], reliability: 95, rating: 4.8, responseSpeed: 90,
    jobHistoryCount: 150, location: 'Nairobi', joinDate: lastMonth.toISOString(), verified: true
  },
  {
    id: 'w2', name: 'Otieno Plumber (Average)', role: 'Worker', phone: '0745678901',
    serviceTypes: ['Plumber'], reliability: 70, rating: 3.5, responseSpeed: 50,
    jobHistoryCount: 20, location: 'Nairobi', joinDate: lastMonth.toISOString(), verified: true
  },
  {
    id: 'w3', name: 'Njoroge Plumber (Newbie Boosted)', role: 'Worker', phone: '0756789012',
    serviceTypes: ['Plumber'], reliability: 80, rating: 0, responseSpeed: 100, // No rating yet, fast response
    jobHistoryCount: 0, location: 'Nairobi', joinDate: lastWeek.toISOString(), verified: true
  },
  {
    id: 'w4', name: 'Achieng Mama Fua', role: 'Worker', phone: '0767890123',
    serviceTypes: ['Mama Fua'], reliability: 98, rating: 4.9, responseSpeed: 85,
    jobHistoryCount: 200, location: 'Nairobi', joinDate: lastMonth.toISOString(), verified: true
  },
  {
    id: 'w5', name: 'Karanja Rider', role: 'Worker', phone: '0778901234',
    serviceTypes: ['Delivery Rider'], reliability: 85, rating: 4.2, responseSpeed: 95,
    jobHistoryCount: 45, location: 'Nairobi', joinDate: lastMonth.toISOString(), verified: true
  }
];

export const mockJobs: Job[] = [
  {
    id: 'j1', customerId: 'c1', serviceType: 'Plumber', location: 'Nairobi',
    description: 'Fix leaking pipe under the sink', priceType: 'Fixed', priceAmount: 1500,
    status: 'Pending', createdAt: new Date().toISOString(), dispatchedTo: []
  }
];

export const mockReviews: Review[] = [];

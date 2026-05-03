import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Customer, Worker, Job, Review, User } from './types';
import { mockCustomers, mockWorkers, mockJobs, mockReviews } from './services/mockData';
import { dispatchJobToWorkers } from './services/matchingEngine';

interface StoreState {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  customers: Customer[];
  workers: Worker[];
  jobs: Job[];
  reviews: Review[];
  postJob: (job: Omit<Job, 'id' | 'status' | 'createdAt' | 'dispatchedTo'>) => void;
  acceptJob: (jobId: string, workerId: string) => void;
  completeJob: (jobId: string, rating?: number) => void;
  rejectJob: (jobId: string, workerId: string) => void;
}

const StoreContext = createContext<StoreState | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(mockCustomers[0]);
  const [customers] = useState<Customer[]>(mockCustomers);
  const [workers, setWorkers] = useState<Worker[]>(mockWorkers);
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [reviews, setReviews] = useState<Review[]>(mockReviews);

  const postJob = (newJob: Omit<Job, 'id' | 'status' | 'createdAt' | 'dispatchedTo'>) => {
    const job: Job = {
      ...newJob,
      id: `j${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      dispatchedTo: []
    };

    // Trigger Matching Engine
    const topWorkers = dispatchJobToWorkers(job, workers);
    job.dispatchedTo = topWorkers.map(w => w.id);

    
    // If it's dispatched, update status
    if (job.dispatchedTo.length > 0) {
      job.status = 'Dispatched';
    }

    setJobs(prev => [job, ...prev]);
  };

  const acceptJob = (jobId: string, workerId: string) => {
    setJobs(prev => prev.map(j => {
      if (j.id === jobId && (j.status === 'Pending' || j.status === 'Dispatched')) {
        return { ...j, status: 'Accepted', acceptedBy: workerId };
      }
      return j;
    }));
  };

  const completeJob = (jobId: string, rating?: number) => {
    let completedJob: Job | undefined;
    setJobs(prev => prev.map(j => {
      if (j.id === jobId && j.status === 'Accepted') {
        completedJob = { ...j, status: 'Completed' };
        return completedJob;
      }
      return j;
    }));

    if (completedJob && completedJob.acceptedBy && rating !== undefined) {
      // Update worker stats dynamically
      setWorkers(prev => prev.map(w => {
        if (w.id === completedJob!.acceptedBy) {
          const newHistoryCount = w.jobHistoryCount + 1;
          const newRating = ((w.rating * w.jobHistoryCount) + rating) / newHistoryCount;
          const newReliability = Math.min(w.reliability + 2, 100); // Small boost to reliability
          return { ...w, rating: Number(newRating.toFixed(1)), jobHistoryCount: newHistoryCount, reliability: newReliability };
        }
        return w;
      }));
    }
  };

  const rejectJob = (jobId: string, workerId: string) => {
    setJobs(prev => prev.map(j => {
      if (j.id === jobId && (j.status === 'Pending' || j.status === 'Dispatched')) {
        // Remove worker from dispatchedTo
        const newDispatchedTo = j.dispatchedTo.filter(id => id !== workerId);
        return { ...j, dispatchedTo: newDispatchedTo, status: newDispatchedTo.length === 0 ? 'Pending' : j.status };
      }
      return j;
    }));

    // Penalty for rejecting
    setWorkers(prev => prev.map(w => {
      if (w.id === workerId) {
        return { ...w, reliability: Math.max(w.reliability - 5, 0) }; // Reliability drops
      }
      return w;
    }));
  };

  return (
    <StoreContext.Provider value={{
      currentUser, setCurrentUser, customers, workers, jobs, reviews, postJob, acceptJob, completeJob, rejectJob
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};

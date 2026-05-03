import React from 'react';
import { useStore } from '../store';

const WorkerDashboard: React.FC = () => {
  const { currentUser, jobs, acceptJob, rejectJob } = useStore();

  if (!currentUser || currentUser.role !== 'Worker') return null;

  // Jobs that were dispatched to this worker
  const myDispatchedJobs = jobs.filter(j => j.dispatchedTo.includes(currentUser.id) && (j.status === 'Dispatched' || j.status === 'Pending'));
  const myAcceptedJobs = jobs.filter(j => j.acceptedBy === currentUser.id && j.status === 'Accepted');
  const myCompletedJobs = jobs.filter(j => j.acceptedBy === currentUser.id && j.status === 'Completed');

  return (
    <div>
      <div className="card chat-bubble-other" style={{ marginBottom: '20px' }}>
        <h3>Worker Profile</h3>
        <p><strong>Name:</strong> {currentUser.name}</p>
        <p><strong>Rating:</strong> {currentUser.rating} ⭐</p>
        <p><strong>Reliability:</strong> {currentUser.reliability}%</p>
        {/* We can show Visibility Score here if we calculate it on the fly, but for MVP it's computed during dispatch */}
      </div>

      <h3 style={{ marginBottom: '10px' }}>Incoming Job Requests</h3>
      {myDispatchedJobs.length === 0 && <p style={{ fontSize: '14px', color: 'gray' }}>No new requests at the moment.</p>}
      
      {myDispatchedJobs.map(job => (
        <div key={job.id} className="card chat-bubble-other" style={{ marginBottom: '15px', borderLeft: '4px solid var(--wa-green-light)' }}>
          <h4>New {job.serviceType} Request</h4>
          <p>{job.description}</p>
          <p><strong>Location:</strong> {job.location}</p>
          <p><strong>Offer:</strong> {job.priceType === 'Fixed' ? `KES ${job.priceAmount}` : 'Quote Requested'}</p>
          
          <div className="flex-gap" style={{ marginTop: '15px' }}>
            {job.priceType === 'Fixed' ? (
              <button className="btn" onClick={() => acceptJob(job.id, currentUser.id)}>Accept Job</button>
            ) : (
              <button className="btn">Send Quote</button>
            )}
            <button className="btn btn-secondary" onClick={() => rejectJob(job.id, currentUser.id)}>Reject</button>
          </div>
        </div>
      ))}

      {myAcceptedJobs.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3 style={{ marginBottom: '10px' }}>Active Jobs</h3>
          {myAcceptedJobs.map(job => (
            <div key={job.id} className="card chat-bubble-other" style={{ marginBottom: '15px' }}>
              <span className="badge">In Progress</span>
              <h4>{job.serviceType}</h4>
              <p>{job.description}</p>
              <p className="status-badge" style={{ marginTop: '10px' }}>Waiting for customer to complete.</p>
            </div>
          ))}
        </div>
      )}

      {myCompletedJobs.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3 style={{ marginBottom: '10px' }}>Recent Payouts</h3>
          {myCompletedJobs.map(job => (
            <div key={job.id} className="card chat-bubble-other" style={{ marginBottom: '15px', opacity: 0.8 }}>
              <h4>{job.serviceType}</h4>
              <p>Completed on: {new Date().toLocaleDateString()}</p>
              <p><strong>Paid:</strong> KES {job.priceAmount || 'Agreed Quote'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkerDashboard;

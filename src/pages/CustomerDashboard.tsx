import React, { useState } from 'react';
import { useStore } from '../store';
import type { ServiceType, PriceType } from '../types';

const CustomerDashboard: React.FC = () => {
  const { currentUser, jobs, postJob, completeJob } = useStore();
  const [serviceType, setServiceType] = useState<ServiceType>('Plumber');
  const [description, setDescription] = useState('');
  const [priceType, setPriceType] = useState<PriceType>('Fixed');
  const [priceAmount, setPriceAmount] = useState('');

  if (!currentUser || currentUser.role !== 'Customer') return null;

  const myJobs = jobs.filter(j => j.customerId === currentUser.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    postJob({
      customerId: currentUser.id,
      serviceType,
      location: 'Nairobi', // hardcoded for MVP
      description,
      priceType,
      priceAmount: priceType === 'Fixed' ? Number(priceAmount) : undefined,
    });
    setDescription('');
    setPriceAmount('');
  };

  return (
    <div>
      <div className="card chat-bubble-other">
        <h3>Need a service, {currentUser.name.split(' ')[0]}?</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Service Type</label>
            <select value={serviceType} onChange={e => setServiceType(e.target.value as ServiceType)}>
              <option value="Plumber">Plumber</option>
              <option value="Electrician">Electrician</option>
              <option value="Mama Fua">Mama Fua</option>
              <option value="Delivery Rider">Delivery Rider</option>
            </select>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea 
              rows={2} 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              required 
              placeholder="e.g. My tap is leaking..."
            />
          </div>
          <div className="form-group">
            <label>Pricing</label>
            <select value={priceType} onChange={e => setPriceType(e.target.value as PriceType)}>
              <option value="Fixed">Fixed Price</option>
              <option value="Quote">Ask for Quotes</option>
            </select>
          </div>
          {priceType === 'Fixed' && (
            <div className="form-group">
              <label>Amount (KES)</label>
              <input 
                type="number" 
                value={priceAmount} 
                onChange={e => setPriceAmount(e.target.value)} 
                required 
                placeholder="e.g. 1500"
              />
            </div>
          )}
          <button type="submit" className="btn" style={{ marginTop: '10px' }}>Post Job</button>
        </form>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h3 style={{ marginBottom: '10px' }}>Your Jobs</h3>
        {myJobs.length === 0 && <p style={{ fontSize: '14px', color: 'gray' }}>No jobs posted yet.</p>}
        {myJobs.map(job => (
          <div key={job.id} className="card chat-bubble-me" style={{ marginBottom: '15px' }}>
            <span className="badge">{job.status}</span>
            <h4>{job.serviceType}</h4>
            <p>{job.description}</p>
            <p><strong>Price:</strong> {job.priceType === 'Fixed' ? `KES ${job.priceAmount}` : 'Open to Quotes'}</p>
            
            {job.status === 'Accepted' && (
              <div style={{ marginTop: '10px' }}>
                <p className="status-badge">Worker is on the way!</p>
                <div className="form-group" style={{ marginTop: '10px' }}>
                  <label>Rate Worker</label>
                  <select id={`rating-${job.id}`} defaultValue="5">
                    <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                    <option value="4">⭐⭐⭐⭐ (4/5)</option>
                    <option value="3">⭐⭐⭐ (3/5)</option>
                    <option value="2">⭐⭐ (2/5)</option>
                    <option value="1">⭐ (1/5)</option>
                  </select>
                </div>
                <button 
                  className="btn" 
                  style={{ marginTop: '10px' }} 
                  onClick={() => {
                    const ratingSelect = document.getElementById(`rating-${job.id}`) as HTMLSelectElement;
                    completeJob(job.id, Number(ratingSelect.value));
                  }}
                >
                  Mark Completed & Pay
                </button>
              </div>
            )}
            
            {job.status === 'Completed' && (
              <div style={{ marginTop: '10px' }}>
                <p className="status-badge" style={{ color: 'var(--wa-green-darker)' }}>Job Finished</p>
                {/* Mock rating system */}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerDashboard;

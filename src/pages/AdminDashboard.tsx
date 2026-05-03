import React from 'react';
import { useStore } from '../store';
import { calculateVisibilityScore } from '../services/matchingEngine';

const AdminDashboard: React.FC = () => {
  const { workers, jobs } = useStore();

  return (
    <div>
      <div className="card chat-bubble-other" style={{ marginBottom: '20px' }}>
        <h3>System Overview</h3>
        <p>Total Workers: {workers.length}</p>
        <p>Total Jobs: {jobs.length}</p>
      </div>

      <h3 style={{ marginBottom: '10px' }}>Worker Rankings (Visibility Score)</h3>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', background: 'white', borderRadius: '8px', overflow: 'hidden' }}>
          <thead style={{ background: 'var(--wa-green-dark)', color: 'white' }}>
            <tr>
              <th style={{ padding: '10px', textAlign: 'left' }}>Worker</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Service</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Score</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Details</th>
            </tr>
          </thead>
          <tbody>
            {workers.map(w => {
              const score = calculateVisibilityScore(w, 'Nairobi');
              const isNew = ((new Date().getTime() - new Date(w.joinDate).getTime()) / (1000 * 3600 * 24)) <= 14;
              return (
                <tr key={w.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>
                    {w.name} {isNew && <span style={{ fontSize: '10px', color: 'red', fontWeight: 'bold' }}>NEW</span>}
                  </td>
                  <td style={{ padding: '10px' }}>{w.serviceTypes.join(', ')}</td>
                  <td style={{ padding: '10px', fontWeight: 'bold' }}>{score}</td>
                  <td style={{ padding: '10px', fontSize: '12px' }}>
                    Rel:{w.reliability} | Rtg:{w.rating} | J:{w.jobHistoryCount}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h3 style={{ marginTop: '20px', marginBottom: '10px' }}>Recent Jobs</h3>
      {jobs.map(job => (
        <div key={job.id} className="card chat-bubble-other" style={{ marginBottom: '10px' }}>
          <p><strong>ID:</strong> {job.id}</p>
          <p><strong>Status:</strong> {job.status}</p>
          <p><strong>Dispatched to:</strong> {job.dispatchedTo.length} workers</p>
        </div>
      ))}
    </div>
  );
};

export default AdminDashboard;

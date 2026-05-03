import React from 'react';
import { useStore } from './store';
import CustomerDashboard from './pages/CustomerDashboard';
import WorkerDashboard from './pages/WorkerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { mockWorkers } from './services/mockData'; // For adding an admin mock

const App: React.FC = () => {
  const { currentUser, setCurrentUser, customers, workers } = useStore();

  const allUsers = [
    ...customers,
    ...workers,
    { id: 'admin1', name: 'System Admin', role: 'Admin', phone: '000' }
  ];

  return (
    <div className="app-container">
      <header className="header">
        <h2>TDN</h2>
        <select 
          value={currentUser?.id || ''} 
          onChange={(e) => {
            const user = allUsers.find(u => u.id === e.target.value);
            setCurrentUser(user || null);
          }}
        >
          {allUsers.map(u => (
            <option key={u.id} value={u.id}>
              {u.name} ({u.role})
            </option>
          ))}
        </select>
      </header>
      
      <main className="content">
        {currentUser?.role === 'Customer' && <CustomerDashboard />}
        {currentUser?.role === 'Worker' && <WorkerDashboard />}
        {currentUser?.role === 'Admin' && <AdminDashboard />}
      </main>
    </div>
  );
};

export default App;

import React from 'react';
import Timer from '../components/Timer';
import TaskList from '../components/TaskList';
import Profile from '../components/Profile';

function Dashboard() {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-6">
          <Timer />
          <TaskList />
        </div>
        <div className="col-md-6">
          <Profile />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
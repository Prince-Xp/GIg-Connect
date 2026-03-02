import React, { useEffect, useState } from 'react';
// import axios from 'axios';

const MyApplications = () => {
  const [applications, setApplications] = useState([
    // Mock data example - replace with API call
    { id: 1, jobTitle: "Fix Leaky Faucet", employer: "Eddie Brock", status: "pending", location: "Bengaluru" },
    { id: 2, jobTitle: "Drive a Car", employer: "Tony Stark", status: "accepted", location: "Mumbai" },
    { id: 3, jobTitle: "Garden Cleaning", employer: "Steve Rogers", status: "rejected", location: "Delhi" },
  ]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'accepted':
        return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Accepted</span>;
      case 'rejected':
        return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">Rejected</span>;
      default:
        return <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">Pending</span>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">My Job Applications</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead>
            <tr>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Job Details
              </th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Employer
              </th>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                  <div className="flex items-center">
                    <div>
                      <p className="text-gray-900 whitespace-no-wrap font-bold">{app.jobTitle}</p>
                      <p className="text-gray-500 text-xs">{app.location}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                  <p className="text-gray-900 whitespace-no-wrap">{app.employer}</p>
                </td>
                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                  {getStatusBadge(app.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyApplications;
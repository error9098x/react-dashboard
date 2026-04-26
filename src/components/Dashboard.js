import React, { useState } from 'react';

// Vulnerability 1: XSS via dangerouslySetInnerHTML
function UserProfile({ userData }) {
  return (
    <div dangerouslySetInnerHTML={{ __html: userData.bio }} />
  );
}

// Vulnerability 2: Hardcoded API key
const API_KEY = 'api_key_1234567890abcdefghijklmnop';

function Dashboard() {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    // Vulnerability 3: API call over HTTP
    const response = await fetch(`http://api.example.com/data?key=${API_KEY}`);
    const result = await response.json();
    setData(result);
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={fetchData}>Load Data</button>
    </div>
  );
}

export default Dashboard;

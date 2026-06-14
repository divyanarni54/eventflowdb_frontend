import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

const Dashboard = () => {

  const [events, setEvents] =
    useState([]);

  const [registrations,
    setRegistrations] =
    useState([]);

  useEffect(() => {

    loadData();

  }, []);

  const loadData = async () => {

    const eventRes =
      await axios.get(
        "http://localhost:8001/events/all"
      );

    const regRes =
      await axios.get(
        "http://localhost:8001/registrations"
      );

    setEvents(eventRes.data);
    setRegistrations(regRes.data);
  };

  return (

    <div className="dashboard-page">

      <h1>Dashboard</h1>

      <div className="dashboard-grid">

        <div className="dashboard-card">

          <h2>Total Events</h2>

          <p>{events.length}</p>

        </div>

        <div className="dashboard-card">

          <h2>Upcoming Events</h2>

          <p>
            {
              events.filter(
                (e) =>
                  new Date(
                    e.startTime
                  ) > new Date()
              ).length
            }
          </p>

        </div>

        <div className="dashboard-card">

          <h2>Registrations</h2>

          <p>
            {registrations.length}
          </p>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const MyRegistrations = () => {

  const [events, setEvents] = useState([]);

  useEffect(() => {

    fetchRegistrations();

  }, []);

  const fetchRegistrations = async () => {

    try {

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      if (!user) return;

      const registrationResponse =
        await axios.get(
          `http://localhost:8001/registrations/user/${user.id}`
        );

      const registrations =
        registrationResponse.data;

      const eventResponse =
        await axios.get(
          "http://localhost:8001/events/all"
        );

      const allEvents =
        eventResponse.data;

      const registeredEvents =
        allEvents.filter((event) =>
          registrations.some(
            (reg) =>
              reg.eventId === event.id
          )
        );

      setEvents(registeredEvents);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div>

      <Navbar />

      <Sidebar />

      <div className="page-content">

        <h1>My Registrations</h1>

        <div className="event-grid">

          {
            events.length > 0 ? (

              events.map((event) => (

                <div
                  className="event-card"
                  key={event.id}
                >

                  <h3>
                    {event.title}
                  </h3>

                  <p>
                    {event.description}
                  </p>

                  <p>
                    Category:
                    {" "}
                    {event.category}
                  </p>

                  <p>
                    Location:
                    {" "}
                    {event.location}
                  </p>

                  <p>
                    Date:
                    {" "}
                    {
                      new Date(
                        event.startTime
                      ).toLocaleDateString()
                    }
                  </p>

                  <p
                    style={{
                      color:
                        "lightgreen",
                      fontWeight:
                        "bold"
                    }}
                  >
                    Registered Successfully
                  </p>

                </div>

              ))

            ) : (

              <h2>
                No Registrations Found
              </h2>

            )
          }

        </div>

      </div>

    </div>

  );
};

export default MyRegistrations;
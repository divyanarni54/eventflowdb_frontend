import React, { useEffect, useState } from "react";
import axios from "axios";

const Events = () => {

  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8001/events/all"
      );

      setEvents(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  const registerEvent = async (eventId) => {

    try {

      await axios.post(
        "http://localhost:8001/registrations",
        {
          userId: user.id,
          eventId: eventId
        }
      );

      alert("Registered Successfully");

    } catch (err) {

      console.log(err);

      alert("Registration Failed");

    }
  };

  const filteredEvents = events.filter(
    (event) =>
      event.title
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (

    <div className="page-content">

      <h1>Events</h1>

      <input
        type="text"
        placeholder="Search Event..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="event-grid">

        {filteredEvents.map((event) => (

          <div
            key={event.id}
            className="event-card"
          >

            <h2>{event.title}</h2>

            <p>{event.category}</p>

            <p>{event.location}</p>

            <p>{event.description}</p>

            <button
              onClick={() =>
                registerEvent(event.id)
              }
            >
              Register
            </button>

          </div>

        ))}

      </div>

    </div>

  );
};

export default Events;
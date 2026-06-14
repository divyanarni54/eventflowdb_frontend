import { useEffect, useState } from "react";
import axios from "axios";

const SearchEvents = () => {

  const [events, setEvents] = useState([]);

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/events/all")

      .then((res) => {

        console.log("DATA:", res.data);

        setEvents([...res.data]);

      })

      .catch((err) => {

        console.log(err);

      });

  }, []);

  return (

    <div
      style={{
        padding: "40px",
        color: "white"
      }}
    >

      <h1>FastAPI Events</h1>

      <h2>Total Events: {events.length}</h2>

      {
        events.length > 0 &&

        events.map((event, index) => (

          <div
            key={index}

            style={{
              background: "#111827",
              padding: "20px",
              marginTop: "20px",
              borderRadius: "10px",
              border: "1px solid purple",
              width: "300px"
            }}
          >

            <h2>{event.title}</h2>

            <p>{event.category}</p>

            <p>{event.location}</p>

            <p>{event.description}</p>

          </div>
        ))
      }

    </div>
  );
};

export default SearchEvents;
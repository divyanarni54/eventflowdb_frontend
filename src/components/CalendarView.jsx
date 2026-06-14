import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import axios from "axios";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const CalendarView = () => {

  const [events, setEvents] = useState([]);

  useEffect(() => {

    loadEvents();

  }, []);

  const loadEvents = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8001/events/all"
      );

      setEvents(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const eventDates = events.map((event) =>
    new Date(event.startTime).toDateString()
  );

  return (
    <div>

      <Navbar />

      <Sidebar />

      <div
        style={{
          marginLeft: "250px",
          padding: "30px",
          minHeight: "100vh",
          background: "#020617",
          color: "white"
        }}
      >

        <h1
          style={{
            marginBottom: "20px"
          }}
        >
          Event Calendar
        </h1>

        <div className="calendar-container">

          <Calendar

            tileClassName={({ date }) => {

              if (
                eventDates.includes(
                  date.toDateString()
                )
              ) {

                return "event-date";

              }

              return null;
            }}

            tileContent={({ date }) => {

              const event = events.find(
                (e) =>
                  new Date(
                    e.startTime
                  ).toDateString() ===
                  date.toDateString()
              );

              return event ? (

                <div
                  style={{
                    fontSize: "10px",
                    color: "#9333ea",
                    fontWeight: "bold"
                  }}
                >
                  ●
                </div>

              ) : null;
            }}

          />

        </div>

      </div>

      <style>{`

      .calendar-container{

        width:500px;
        margin-top:20px;

      }

      .react-calendar{

        width:100%;
        background:#111827;
        border:none;
        border-radius:15px;
        padding:20px;
        color:white;
      }

      .react-calendar__navigation button{

        color:white;
        font-size:18px;
      }

      .react-calendar__month-view__weekdays{

        color:#c084fc;
        font-weight:bold;
      }

      .react-calendar__tile{

        color:white !important;
        font-size:16px;
        height:60px;
      }

      .react-calendar__tile:hover{

        background:#9333ea;
      }

      .react-calendar__tile--active{

        background:#7e22ce !important;
      }

      .event-date{

        background:#9333ea !important;
        color:white !important;
        border-radius:50%;
      }

      `}</style>

    </div>
  );
};

export default CalendarView;
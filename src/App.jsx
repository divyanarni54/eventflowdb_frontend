import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import CreateEvent from "./pages/CreateEvent";
import MyRegistrations from "./pages/MyRegistrations";
import SearchEvents from "./pages/SearchEvents";
import ActivityPage from "./pages/ActivityPage";

import CalendarView from "./components/CalendarView";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />

        <Route
          path="/login"
          element={
            <Layout>
              <Login />
            </Layout>
          }
        />

        <Route
          path="/register"
          element={
            <Layout>
              <Register />
            </Layout>
          }
        />

        <Route
          path="/activity"
          element={
            <Layout>
              <ActivityPage />
            </Layout>
          }
        />

        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/events"
          element={
            <Layout>
              <Events />
            </Layout>
          }
        />

        <Route
          path="/create-event"
          element={
            <Layout>
              <CreateEvent />
            </Layout>
          }
        />

        <Route
          path="/calendar"
          element={
            <Layout>
              <CalendarView />
            </Layout>
          }
        />

        <Route
          path="/my-registrations"
          element={
            <Layout>
              <MyRegistrations />
            </Layout>
          }
        />

        <Route
          path="/search-events"
          element={
            <Layout>
              <SearchEvents />
            </Layout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
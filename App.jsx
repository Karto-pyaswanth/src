// src/App.js (REFACTORED AND CLEANER)

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/LoginFlow/Login";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import Details from "./components/Dashboard/Details";
import MainLayout from "./Layouts/MainLayout";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/details" element={<Details />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
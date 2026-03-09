import { Routes, Route } from "react-router-dom";

import "tailwindcss";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Asteroids from "./pages/Asteroids";
import Earth from "./pages/Earth";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/asteroids" element={<Asteroids />} />
        <Route path="/earth" element={<Earth />} />
      </Routes>
    </>
  );
}
export default App;
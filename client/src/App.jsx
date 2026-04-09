import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { AppProvider, useApp } from "./context/AppContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Player from "./components/Player.jsx";
import Home from "./pages/Home.jsx";
import Swipe from "./pages/Swipe.jsx";
import Liked from "./pages/Liked.jsx";

function AppInner() {
  const { refreshLiked } = useApp();
  useEffect(() => {
    refreshLiked();
  }, [refreshLiked]);

  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/swipe" element={<Swipe />} />
        <Route path="/liked" element={<Liked />} />
      </Routes>
      <Player />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}

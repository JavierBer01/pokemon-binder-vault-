import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsRow from "./components/StatsRow";
import BinderGrid from "./components/BinderGrid";
import SetsSection from "./components/SetsSection";
import Features from "./components/Features";
import Footer from "./components/Footer";
import "./styles/global.css";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <StatsRow />
      <BinderGrid />
      <SetsSection />
      <Features />
      <Footer />
    </>
  );
}

export default App;

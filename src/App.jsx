import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components";
import { HomePage, AboutPage, WorkPage, ContactPage } from "./pages";
import Loader from "./components/Loader";
import ScrollToTop from "./components/ScrollToTop";
import Background3D from "./components/Background3D";
import MouseFollower from "./components/MouseFollower";
import { ThemeProvider } from "./contexts/ThemeContext";

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <Loader />
        <MouseFollower />
        <div className="relative z-0 bg-white dark:bg-black min-h-screen overflow-hidden transition-colors duration-300">
          <Background3D />
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
          <ScrollToTop />
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;

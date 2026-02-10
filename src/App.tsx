import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import Aftercare from "./components/Aftercare";
import Preschool from "./components/Preschool";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import "./App.css";

export default function App() {
  /* <Route path="/premises" element={<Premises />} /> */
  /* <Route path="/team" element={<Team />} /> */
  /* <Route path="/contact" element={<Contact />} /> */
  return (
    <HelmetProvider>
      <div className="App">
        <BrowserRouter basename="/">
          <ScrollToTop />
          <Header />
          <main className="body">
            <Routes>
              <Route
                path="/"
                element={<Navigate to="/home/welcome" replace />}
              />

              {/* Home default */}
              <Route
                path="/home"
                element={<Navigate to="/home/welcome" replace />}
              />
              <Route path="/home/:bookUrl" element={<Home />} />

              {/* Aftercare default */}
              <Route
                path="/aftercare"
                element={<Navigate to="/aftercare/general-info" replace />}
              />
              <Route path="/aftercare/:bookUrl" element={<Aftercare />} />

              {/* Preschool default */}
              <Route
                path="/preschool"
                element={<Navigate to="/preschool/general-info" replace />}
              />
              <Route path="/preschool/:bookUrl" element={<Preschool />} />

              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<h3>404 – Not found</h3>} />
            </Routes>
            <Footer />
          </main>
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

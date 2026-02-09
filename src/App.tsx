import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import Aftercare from "./components/Aftercare";
import Preschool from "./components/Preschool";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  /* <Route path="/premises" element={<Premises />} /> */
  /* <Route path="/team" element={<Team />} /> */
  /* <Route path="/contact" element={<Contact />} /> */
  return (
    <div className="App">
      <BrowserRouter basename="">
        <Header />
        <main className="body">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/home/:bookUrl" element={<Home />} />
            <Route path="/" element={<Home />} />
            <Route path="/aftercare" element={<Aftercare />} />
            <Route path="/aftercare/:bookUrl" element={<Aftercare />} />
            <Route path="/preschool/:bookUrl" element={<Preschool />} />
            <Route path="/preschool" element={<Preschool />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<h3>404 – Not found</h3>} />
          </Routes>
          <Footer />
        </main>
      </BrowserRouter>
    </div>
  );
}

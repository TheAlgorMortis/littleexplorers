import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import Aftercare from "./components/Aftercare";
import Preschool from "./components/Preschool";
import Contact from "./components/Contact";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <BrowserRouter basename="">
        <Header />
        <main className="body">
          <Routes>
            {/* Default route */}
            <Route path="/" element={<Navigate to="/home" replace />} />

            {/* Home collection */}
            <Route path="/home" element={<Home />} />
            <Route path="/home/:bookUrl" element={<Home />} />

            {/* Aftercare collection */}
            <Route path="/aftercare" element={<Aftercare />} />
            <Route path="/aftercare/:bookUrl" element={<Aftercare />} />

            {/* Preschool collection */}
            <Route path="/preschool" element={<Preschool />} />
            <Route path="/preschool/:bookUrl" element={<Preschool />} />

            {/* Contact collection */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact/:bookUrl" element={<Contact />} />

            {/* 404 */}
            <Route path="*" element={<h3>404 – Not found</h3>} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

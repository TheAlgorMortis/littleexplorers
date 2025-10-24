import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import "./App.css";

export default function App() {
  /* <Route path="/aftercare" element={<Aftercare />} /> */
  /* <Route path="/preschool" element={<Preschool />} /> */
  /* <Route path="/premises" element={<Premises />} /> */
  /* <Route path="/team" element={<Team />} /> */
  /* <Route path="/contact" element={<Contact />} /> */
  return (
    <div className="App">
      <BrowserRouter basename="">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<h1>404 – Not found</h1>} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

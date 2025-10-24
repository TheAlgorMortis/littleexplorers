import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import Aftercare from "./components/Aftercare";
import Preschool from "./components/Preschool";
import Premisis from "./components/Premisis";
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
            <Route path="/" element={<Home />} />
            <Route path="/aftercare" element={<Aftercare />} />
            <Route path="/preschool" element={<Preschool />} />
            <Route path="/preschool" element={<Preschool />} />
            <Route path="/premises" element={<Premisis />} />
            <Route path="*" element={<h3>404 – Not found</h3>} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

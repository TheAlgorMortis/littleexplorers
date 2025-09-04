import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";

export default function App() {
  /* <Route path="/aftercare" element={<Aftercare />} /> */
  /* <Route path="/preschool" element={<Preschool />} /> */
  /* <Route path="/premises" element={<Premises />} /> */
  /* <Route path="/team" element={<Team />} /> */
  /* <Route path="/contact" element={<Contact />} /> */
  return (
    <BrowserRouter basename="/littleexplorers">
      <Header />
      <main className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<h1>404 – Not found</h1>} />}
        </Routes>
      </main>
    </BrowserRouter>
  );
}

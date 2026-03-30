import { HashRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Contact from "./pages/Contact";
import Detail from "./pages/Detail";
import Layout from './composant/Layout';

function App() {
  return (
    <>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/apropos" element={<About />} />
            <Route path="/projets" element={<Experience />} />
            <Route path="/projets/:id" element={<Detail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </HashRouter>
    </>
  )
}

export default App


import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from "react-router-dom";
import Navbar from "./componentes/navbar";
import Home from "./paginas/Home";
import About from "./paginas/About";
import Coctail from "./paginas/Coctail";
import Error from "./paginas/Error";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Cocktail/:id" element={<Coctail />} />
        <Route path="/About" element={<About />} />
        { /* si la ruta no coincide, va a la pagina de error*/ }
        <Route path="*" element={<Error />} /> 
      </Routes>
    </>
  );
}

export default App;

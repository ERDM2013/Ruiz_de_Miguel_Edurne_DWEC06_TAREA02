// Esta es la pagina que nos enseña el diferente error, en caso de no encontrar la pagina o no encontrar el cocktel

import { Link } from "react-router-dom";
import { BrowserRouter } from 'react-router-dom';

const Error = () => {
  return (
    <>
      <section className="section error-page">
        <div className="section-title">
          <h5>Oups! Lo sentimos pero la página que busca no esta disponible.</h5>

          <Link to="/" className="btn btn-primary">
            BACK HOME
          </Link>
        </div>
      </section>
    </>
  );
};

export default Error;

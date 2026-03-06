// pagina principal

import { useEffect, useState } from "react";
import Loading from "../componentes/Loading";
import Cocktail_list from "../componentes/Cocktail_list";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [cocktails, setCocktails] = useState([]);

  useEffect(() => {
    const fetchCoctails = async () => {
      try {
        const url =
          "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita";

        const respuesta = await fetch(url);
        const data = await respuesta.json();

        if (data.drinks) {
          setCocktails(data.drinks);
        } else {
          setCocktails([]);
        }
      } catch (error) {
        console.log(error);
        setCocktails([]);
      }

      setLoading(false);
    };

    fetchCoctails();
  }, []); // ejecuta el fecth solo una vez al cargar la pagina


//para que se cargue el componente loading
if (loading) {
  return <Loading />;
}

// para que se pinten los cockteles

return (
  <>
    <Cocktail_list  cocktails = {cocktails} />
  </>
);

};
export default Home;

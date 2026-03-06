// Pagina de coctail
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "../componentes/Loading";

const Coctail = () => {
  const { id } = useParams(); // para leer el id en la URL
  console.log("ID:", id); // lo pongo para ver si se ha leido bien el id
  const [loading, setLoading] = useState(true); // para usar el componente Loading
  const [cocktail, setCocktail] = useState(null); // usa el componente Cocktail

  // llamo a la API, con una funcion asincrona para que me devuelva los cockteles 
  useEffect(() => {
    const fetchCocktail = async () => {
      try {
        const url =
          `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`;
        const respuesta = await fetch(url);
        const data = await respuesta.json();
        console.log("DATA:", data); // para ver si coge bien los datos 

        if (data.drinks) {
          setCocktail(data.drinks[0]);
        } else {
          setCocktail(null);
        }
      } catch (error) {
        console.log(error); // para ver el error
        setCocktail(null);
      }

      setLoading(false);
    };

    fetchCocktail();
  }, [id]); // ejecuta el fetch por el id de la URL

  // si loading es true, aparece el componente Loading
  if (loading) {
    return <Loading />;
  }

  // si el cocktel NO existe, aparece un error
  if (!cocktail) {
    return (
      <>
        <section className="section error-page">
          <div className="section-title">
            <h5>No disponemos de ese cocktail en la carta.</h5>
            <h5>Por favor elige alguno del menu.</h5>
          </div>
        </section>
      </>
    );
  }
  // para sacar un array con todos los ingredientes y poder pintarlos en la pagina web

  const ingredientes = [];
  for( let i = 1; i <= 15; i++){
    const ingrediente = cocktail[`strIngredient${i}`];
    if(ingrediente){
      ingredientes.push(ingrediente);
    }
  }

  // Si el cocktel SI existe
  return (
    <section className="section cocktail-section"><Link to="/" className="btn btn-primary">
            BACK HOME
          </Link>
            <h1 className="section-title">{cocktail.strDrink}</h1>
            <div className="drink">
              <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} className="drink-detail" />
                <div className="drink-info">
                    <p><span className="drink-data">name :</span> {cocktail.strDrink}</p>
                    <p><span className="drink-data">category :</span> {cocktail.strCategory}</p>
                    <p><span className="drink-data">info :</span> {cocktail.strAlcoholic}</p>
                    <p><span className="drink-data">glass :</span> {cocktail.strGlass}</p>
                    <p><span className="drink-data">instructons :</span> {cocktail.strInstructions}</p>
                    <p><span className="drink-data">ingredients :</span>{ingredientes.join(", ")}</p>
                </div>
            </div>
        </section>
  );
};

export default Coctail;

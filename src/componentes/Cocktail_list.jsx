// Componente para hacer la lista de cocktelees

import Cocktail from "./Cocktail";

const Cocktail_list = ({cocktails})=>{
    return(
        <section className="section">
                <h2 className="section-title">cocktails</h2>
                <div className="cocktails-center">
                    {cocktails.map((item)=>{
                        return <Cocktail key={item.idDrink} {...item}/>
                    })}
                </div>
                </section>
    );
};

export default Cocktail_list;



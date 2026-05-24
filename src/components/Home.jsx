import React from 'react'
import Header from './Header';
import CardPizza from './CardPizza';

const Home = () => {
  return (
    <div>
      <Header />
      <div className="container my-5">
        <div className="row g-4 justify-content-center">
          {/* Pizza 1: Napolitana */}
          <div className="col-12 col-md-4">
            <CardPizza
              name="Napolitana"
              price={5950}
              ingredients={["mozzarella", "tomates", "jamón", "orégano"]}
              img="../src/assets/img/Napolitana.jpg"
            />
          </div>

          {/* Pizza 2: Española */}
          <div className="col-12 col-md-4" >
            <CardPizza
              name="Española"
              price={6950}
              ingredients={["mozzarella", "gorgonzola", "parmesano", "provolone"]}
                img="../src/assets/img/espanola.jpg"/>
          </div>

          {/* Pizza 3: Pepperoni */}
          <div className="col-12 col-md-4">
            <CardPizza
              name="Pepperoni"
              price={6950}
              ingredients={["mozzarella", "pepperoni", "orégano"]}
              img="../src/assets/img/pepperoni.jpg"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

function ProductList() {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Purificadoras de Aire",
      plants: [
        { name: "Planta de Serpiente", image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bac?auto=format&fit=crop&w=400&q=80", cost: "$15", description: "Fácil cuidado, produce oxígeno por la noche." },
        { name: "Lirio de la Paz", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&w=400&q=80", cost: "$18", description: "Limpia el aire e ilumina cualquier rincón." },
        { name: "Planta de Araña", image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=400&q=80", cost: "$12", description: "Excelente filtrando impurezas del aire." },
        { name: "Pothos Dorado", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=80", cost: "$14", description: "Hojas vibrantes en forma de corazón." },
        { name: "Goma Elástica", image: "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=400&q=80", cost: "$22", description: "Hojas grandes y lustrosas." },
        { name: "Aloe Vera", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=400&q=80", cost: "$10", description: "Propiedades medicinales y purificadoras." }
      ]
    },
    {
      category: "Aromáticas",
      plants: [
        { name: "Lavanda", image: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=400&q=80", cost: "$16", description: "Aroma relajante y flores hermosas." },
        { name: "Menta", image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=400&q=80", cost: "$8", description: "Frescura instantánea para bebidas y alimentos." },
        { name: "Romero", image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=400&q=80", cost: "$11", description: "Fragancia distintiva ideal para la cocina." },
        { name: "Albahaca", image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=400&q=80", cost: "$9", description: "Esencial para amantes de la cocina." },
        { name: "Jazmín", image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=400&q=80", cost: "$20", description: "Flores dulce y aromáticas." },
        { name: "Tomillo", image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=400&q=80", cost: "$9", description: "Hierba versátil de gran aroma." }
      ]
    },
    {
      category: "Bajo Mantenimiento",
      plants: [
        { name: "Planta ZZ", image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=400&q=80", cost: "$25", description: "Tolerante a la poca luz y escasez de agua." },
        { name: "Cactus de Navidad", image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=400&q=80", cost: "$14", description: "Florece en invierno y requiere poco riego." },
        { name: "Suculenta Echeveria", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=400&q=80", cost: "$7", description: "Forma de roseta muy decorativa y resistente." },
        { name: "Jade", image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=400&q=80", cost: "$15", description: "Símbolo de buena suerte y muy duradera." },
        { name: "Cinta / Malamadre", image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=400&q=80", cost: "$10", description: "Súper resistente y rápida de propagar." },
        { name: "Bambú de la Suerte", image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=400&q=80", cost: "$12", description: "Crece perfectamente en agua." }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isAddedToCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  return (
    <div>
      <nav className="navbar">
        <h2>Paradise Nursery</h2>
        <div>
          <a href="#" onClick={(e) => { e.preventDefault(); setShowCart(false); }}>Plantas</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setShowCart(true); }}>
            🛒 Carrito ({totalQuantity})
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div style={{ padding: '20px' }}>
          {plantsArray.map((categoryObj, idx) => (
            <div key={idx}>
              <h2 style={{ textAlign: 'center', color: '#2e7d32', marginTop: '30px' }}>
                {categoryObj.category}
              </h2>
              <div className="product-grid">
                {categoryObj.plants.map((plant, pIdx) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <div className="product-card" key={pIdx}>
                      <img src={plant.image} alt={plant.name} />
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <p style={{ fontWeight: 'bold' }}>{plant.cost}</p>
                      <button
                        className={`get-started-btn ${added ? 'disabled-btn' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={added}
                      >
                        {added ? 'Agregado al Carrito' : 'Agregar al Carrito'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.cost.replace('$', ''));
      return total + price * item.quantity;
    }, 0).toFixed(2);
  };

  const calculateTotalCost = (item) => {
    const price = parseFloat(item.cost.replace('$', ''));
    return (price * item.quantity).toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckoutShopping = () => {
    alert('Próximamente: ¡La funcionalidad de pago estará disponible muy pronto!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '20px' }}>
  Total Carrito de Compras: ${calculateTotalAmount()}
</h2>
      {cart.length === 0 ? (
        <p style={{ textAlign: 'center' }}>El carrito está vacío.</p>
      ) : (
        cart.map(item => (
          <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #ccc', padding: '15px 0' }}>
            <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
            <div>
              <h3>{item.name}</h3>
              <p>Precio unitario: {item.cost}</p>
              <p>Subtotal: ${calculateTotalCost(item)}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button onClick={() => handleDecrement(item)} style={{ padding: '5px 12px', fontSize: '16px' }}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => handleIncrement(item)} style={{ padding: '5px 12px', fontSize: '16px' }}>+</button>
            </div>
            <button onClick={() => handleRemove(item)} style={{ backgroundColor: '#d32f2f', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}>
              Eliminar
            </button>
          </div>
        ))
      )}

      <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between' }}>
        <button className="get-started-btn" onClick={onContinueShopping}>
          Continuar Comprando
        </button>
        <button className="get-started-btn" style={{ backgroundColor: '#1976d2' }} onClick={handleCheckoutShopping}>
          Pagar (Próximamente)
        </button>
      </div>
    </div>
  );
};

export default CartItem;
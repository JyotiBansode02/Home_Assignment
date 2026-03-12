import { useCart, useCartDispatch } from "./CartContext";

export const ShoppingCart = () => {
  const cart = useCart();
  const dispatch = useCartDispatch();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ borderTop: '1px solid #ccc', marginTop: '20px' }}>
      <h2>Your Cart (Total: ${total})</h2>
      {cart.map(item => (
        <div key={item.id} style={{ marginBottom: '10px' }}>
          <span>{item.name} - ${item.price} x </span>
          <input 
            type="number" 
            value={item.quantity} 
            onChange={(e) => dispatch({ 
              type: 'UPDATE_QUANTITY', 
              payload: { id: item.id, quantity: parseInt(e.target.value) } 
            })}
            style={{ width: '40px' }}
          />
          <button onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}>Remove</button>
        </div>
      ))}
    </div>
  );
};

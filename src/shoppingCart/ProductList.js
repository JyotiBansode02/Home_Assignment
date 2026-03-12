import { useCartDispatch } from "./CartContext";

export const Products = () => {
  const dispatch = useCartDispatch();
  const items = [{ id: 1, name: 'Laptop', price: 999 }, { id: 2, name: 'Mouse', price: 25 }];

  return (
    <div>
      {items.map(product => (
        <button key={product.id} onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}>
          Add {product.name} (${product.price})
        </button>
      ))}
    </div>
  );
};

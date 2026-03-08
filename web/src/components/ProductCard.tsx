import type { Product } from '../types';

export const ProductCard = ({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: (product: Product) => void;
}) => {
  return (
    <article className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <small>
        {product.category} • ⭐ {product.rating}
      </small>
      <div className="price-row">
        <strong>₹{product.price}</strong>
        <button onClick={() => onAdd(product)}>Add to cart</button>
      </div>
    </article>
  );
};

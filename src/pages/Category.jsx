
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import "./Category.css";

function Category() {
  const { category } = useParams();

  const categoryName = category.toUpperCase();

  const categoryProducts = products.filter(
    (product) => product.category.toLowerCase() === category
  );

  return (
    <main className="category-page">
      <section className="category-header">
        <h1>{categoryName}</h1>
      </section>

      <section className="category-products">
        {categoryProducts.length > 0 ? (
          categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-products">No products found in this category.</p>
        )}
      </section>
    </main>
  );
}

export default Category;

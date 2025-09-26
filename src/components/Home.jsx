import { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get("https://api.escuelajs.co/api/v1/products");
        setProducts(response.data);
        console.log("Fetched products:", response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  if (loading) {
    return <h2 className="text-center mt-4">Loading products...</h2>;
  }

  return (
    <div className="container">
      <h1 className="mt-4 mb-4 text-center">Products</h1>
      <div className="row">
        {products.map((product) => (
          <div className="product col-lg-3 col-sm-6 col-12 mb-4" key={product.id}>
            <h3>{product.title}</h3>
            <img
              src={product.images?.[0] || "https://via.placeholder.com/150"}
              alt={product.title}
              className="img-fluid"
            />
            <p>{product.description}</p>
            <p><strong>${product.price}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

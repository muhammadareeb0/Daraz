import { useState, useEffect } from "react";
  function Product() {
    const [products, setProducts] = useState([]);
    useEffect(() => {
      fetch("https://fakestoreapi.com/products")
        .then((res) => res.json())
        .then((data) => setProducts(data))
        .catch((error) => console.error("Error fetching products:", error));
    }, []);
    return (
      <>
      <h1 className='text-center text-5xl font-semibold'>Products</h1>
        <div className="grid grid-cols-4 gap-4 p-4">
          {products.map((product) => (
            <div key={product.id} className="border p-4 rounded shadow-md">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-20 object-contain mb-4"
              />
              <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
              <p className="text-gray-700 mb-4">${product.price}</p>
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Add to Cart
              </button>
            </div>
          ))}
        </div>  
      </>
    );
  }
  export default Product;
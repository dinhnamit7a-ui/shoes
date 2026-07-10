import { useState } from "react";
import ProductList from "./ProductList";
import Modal from "./Modal";
import data from "./data.json";

export default function ShoesStore() {
  const [products, setProducts] = useState(data);
  const [productDetail, setProductDetail] = useState(null);

  const setStateModal = (product) => {
    setProductDetail(product);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-center text-3xl font-bold mb-6">Shoes shop</h1>

      <ProductList productsData={products} setStateModal={setStateModal} />

      {productDetail && (
        <Modal content={productDetail} onClose={() => setProductDetail(null)} />
      )}
    </div>
  );
}

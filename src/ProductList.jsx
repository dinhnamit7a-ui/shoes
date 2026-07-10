import ProductItem from "./ProductItem";

export default function ProductList(props) {
  const { productsData, setStateModal } = props;

  return (
    <div className="grid grid-cols-3 gap-4">
      {productsData.map((product) => (
        <ProductItem
          key={product.id}
          item={product}
          setStateModal={setStateModal}
        />
      ))}
    </div>
  );
}

export default function ProductItem(props) {
  const { item, setStateModal } = props;

  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h5 className="font-semibold text-lg mb-1">{item.name}</h5>
        <p className="text-gray-500 mb-3">{item.price} $</p>

        <button
          onClick={() => setStateModal(item)}
          className="bg-gray-800 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-gray-700"
        >
          add to cart 🛒
        </button>
      </div>
    </div>
  );
}

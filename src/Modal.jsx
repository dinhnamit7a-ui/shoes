export default function Modal(props) {
  const { content, onClose } = props;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl">
        <img
          src={content.image}
          alt={content.name}
          className="w-full h-56 object-cover rounded-lg mb-4"
        />

        <h2 className="text-2xl font-bold mb-2">{content.name}</h2>
        <p className="text-gray-500 text-lg mb-2">{content.price} $</p>
        <p className="text-gray-600 mb-4">{content.description}</p>

        <button
          onClick={onClose}
          className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
        >
          Đóng
        </button>
      </div>
    </div>
  );
}

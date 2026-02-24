export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-6 rounded-[2rem] border border-soft-pink shadow-sm">
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-48 object-cover rounded-2xl mb-4"
      />
      <h3 className="font-heading text-xl text-hot-pink">{product.name}</h3>
      <p className="text-doll-text/70 text-sm mb-4">{product.description}</p>
      <div className="flex justify-between items-center">
        <span className="font-bold text-hot-pink">${product.price}</span>
        <button className="bg-soft-pink text-hot-pink px-4 py-2 rounded-full text-sm font-bold">
          Add ✨
        </button>
      </div>
    </div>
  );
}

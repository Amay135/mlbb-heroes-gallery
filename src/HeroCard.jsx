export function HeroCard({ hero }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden border-4 border-gray-300 m-4 w-full max-w-xs">
      <div className="p-4 border-b-4 border-gray-300">
        <img src={hero.image} alt={hero.name} className="w-full h-64 object-cover rounded-md" />
      </div>
      <div className="p-4">
        <h2 className="text-xl font-bold mb-2 text-left">{hero.name}</h2>
        <p className="text-gray-600 text-left">{hero.description}</p>
      </div>
    </div>
  );
}
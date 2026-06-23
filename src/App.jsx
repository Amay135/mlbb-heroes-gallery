import { HeroCard } from "./HeroCard";
import { heroes } from "./data";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function MobileLegendsHeroes() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Mobile Legends Heroes</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 place-items-center">
        {heroes.slice(0, 3).map((hero, index) => (
          <HeroCard key={index} hero={hero} />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 place-items-center mt-6">
        {heroes.slice(3).map((hero, index) => (
          <HeroCard key={index + 3} hero={hero} />
        ))}
      </div>
    </div>
  );
}
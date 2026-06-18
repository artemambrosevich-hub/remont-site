import { trustCards } from "@/lib/data";

export default function InfoCards() {
  return (
    <div className="space-y-12 lg:space-y-14">
      {trustCards.map((card) => (
        <div key={card.title}>
          <h3 className="font-display text-xl font-medium text-graphite-900 sm:text-2xl">{card.title}</h3>
          <p className="mt-4 text-base leading-loose text-graphite-600">{card.description}</p>
        </div>
      ))}
    </div>
  );
}

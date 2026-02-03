import { useState } from "react";
import classNames from "classnames";
import "./index.css";

export default function App() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div className="min-h-screen p-8 space-y-10">
      <h1 className="text-4xl font-extrabold text-center">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map((id) => {
          const isActive =
            selectedCard === id || hoveredCard === id;

          return (
            <div
              key={id}
              onMouseEnter={() => setHoveredCard(id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedCard(id)}
              className={classNames(
                "card-base",
                isActive ? "card-active" : "card-inactive"
              )}
            >
              <h2 className="text-xl font-bold text-indigo-700">
                Mission {id}
              </h2>

              <p className="mt-3 text-gray-600">
                {selectedCard === id
                  ? "✅ Selected mission"
                  : hoveredCard === id
                  ? "✨ Hovering"
                  : "Hover or click to activate"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

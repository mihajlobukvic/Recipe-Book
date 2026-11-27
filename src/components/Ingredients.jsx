import { list } from "postcss";
import NewIngredient from "./NewIngredient";

export default function Ingredients({ ingredients, onAdd, onDelete }) {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Ingredients</h1>
      <NewIngredient onAdd={onAdd} />
      {ingredients.length === 0 && (
        <p className="my-4">This recipe does not have any ingredients yet.</p>
      )}
      {ingredients.length > 0 && (
        <ul className="mt-8 rounded-md border border-stone-300 divide-y divide-stone-200">
          {ingredients.map((ingredient) => (
            <li key={ingredient.id} className="flex items-center justify-between px-4 py-3">
              <span>{ingredient.text}</span>
              <button className="hover:text-red-600" onClick={() => onDelete (ingredient.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

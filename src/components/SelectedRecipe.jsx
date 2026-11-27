import Ingredients from "./Ingredients";

export default function SelectedRecipe({onDelete, recipe, onAddIngredient, onDeleteIngredient, ingredients}) {
  return (
    <div className="w-[35rem] mt-16">
      <header className="pb-4 mb-4 border-b border-stone-300">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">{recipe.title}</h1>
          <button onClick={onDelete} className="px-4 py-2 text-xs md:text-base rounded-md border border-stone-700 w-36 hover:bg-gray-300">Delete</button>
        </div>
        <p className="mb-4 mt-4 text-gray-500">{recipe.cookingTime} minutes</p>
        <p className="text-xl">{recipe.description}</p>
      </header>
      <Ingredients onAdd={onAddIngredient} onDelete={onDeleteIngredient} ingredients={ingredients}/>
    </div>
  );
}

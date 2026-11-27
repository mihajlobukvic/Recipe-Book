export default function Sidebar({
  onStartAddRecipe,
  recipes,
  onSelectRecipe,
  selectedRecipeId,
}) {
  return (
    <aside className="w-1/3 px-8 py-16 bg-gray-200 md:w-72">
      <h2 className="mb-8 font-bold text-xl">Your recipes</h2>
      <div>
        <button
          onClick={onStartAddRecipe}
          className="px-4 py-2 text-xs md:text-base rounded-md border border-stone-700 w-56 hover:bg-gray-300"
        >
          +Add recipe
        </button>
      </div>
      <ul className="mt-8">
        {recipes.map((recipe) => {
          return (
            <li key={recipe.id}>
              <button
                onClick={() => onSelectRecipe (recipe.id)}
                className="border-2 border-transparent w-full text-left px-2 py-1 rounded-sm my-1 hover:bg-blue-200 hover:border-2 hover:border-blue-400 rounded-lg"
              >
                {recipe.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

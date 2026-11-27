import noRecipeImage2 from "../assets/5527323-200.png";

export default function NoRecipeSelected({onStartAddRecipe}) {
  return (
    <div className="mt-24 text-center w-2/3">
      <img src={noRecipeImage2} alt="An empty recipe" className="w-1/4 h-1/4 object-contain mx-auto"/>
      <h2 className="text-xl font-bold my-4">No recipe selected</h2>
      <p className="text-gray-500 mb-4">Pick a recipe from the list or create a new one.</p>
      <p className="mt-4">
        <button onClick={onStartAddRecipe} className="border-2 border-transparent font-bold text-xl hover:border-2 hover:border-blue-400 hover:rounded-md hover:bg-blue-200 w-60 h-12">Create new recipe</button>
      </p>
    </div>
  );
}

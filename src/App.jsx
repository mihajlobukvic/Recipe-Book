import { useState } from "react";
import NewRecipe from "./components/NewRecipe";
import NoRecipeSelected from "./components/NoRecipeSelected";
import Sidebar from "./components/Sidebar";
import SelectedRecipe from "./components/SelectedRecipe";

function App() {
  const [recipesState, setRecipesState] = useState({
    selectedRecipeId: undefined,
    recipes: [],
    ingredients: [],
  });

  function handleAddIngredient(text) {
    setRecipesState((prevState) => {
      const ingredientId = Math.random();
      const newIngredient = {
        text: text,
        recipeId: prevState.selectedRecipeId,
        id: ingredientId,
      };
      return {
        ...prevState,
        ingredients: [newIngredient, ...prevState.ingredients]
      };
    });
  }

  function handleDeleteIngredient(id) {
     setRecipesState((prevState) => {
      return {
        ...prevState,
        ingredients: prevState.ingredients.filter((ingredient) => ingredient.id !== id),
      };
    });
  }

  function handleSelectRecipe(id) {
    setRecipesState((prevState) => {
      return {
        ...prevState,
        selectedRecipeId: id,
      };
    });
  }

  function handleDelete() {
    setRecipesState((prevState) => {
      return {
        ...prevState,
        selectedRecipeId: undefined,
        recipes: prevState.recipes.filter(
          (recipes) => recipes.id !== prevState.selectedRecipeId,
        ),
      };
    });
  }

  function handleStartAddRecipe() {
    setRecipesState((prevState) => {
      return {
        ...prevState,
        selectedRecipeId: null,
      };
    });
  }

  function handleCancelAddRecipe() {
    setRecipesState((prevState) => {
      return {
        ...prevState,
        selectedRecipeId: undefined,
      };
    });
  }

  function handleAddRecipe(recipeData) {
    setRecipesState((prevState) => {
      const recipeId = Math.random();
      const newRecipe = {
        ...recipeData,
        id: recipeId,
      };
      return {
        ...prevState,
        selectedRecipeId: undefined,
        recipes: [...prevState.recipes, newRecipe],
      };
    });
  }

  const recipeIngredients = recipesState.ingredients.filter(
    (ingredient) => ingredient.recipeId === recipesState.selectedRecipeId
  );

  const selectedRecipe = recipesState.recipes.find(
    (recipe) => recipe.id === recipesState.selectedRecipeId,
  );

  let content = (
    <SelectedRecipe
      onDelete={handleDelete}
      recipe={selectedRecipe}
      onAddIngredient={handleAddIngredient}
      onDeleteIngredient={handleDeleteIngredient}
      ingredients={recipeIngredients}
    />
  );

  if (recipesState.selectedRecipeId === null) {
    content = (
      <NewRecipe onAdd={handleAddRecipe} onCancel={handleCancelAddRecipe} />
    );
  } else if (recipesState.selectedRecipeId === undefined) {
    content = <NoRecipeSelected onStartAddRecipe={handleStartAddRecipe} />;
  }

  return (
    <main className="h-screen flex gap-8">
      <Sidebar
        onSelectRecipe={handleSelectRecipe}
        onStartAddRecipe={handleStartAddRecipe}
        recipes={recipesState.recipes}
      />
      {content}
    </main>
  );
}

export default App;

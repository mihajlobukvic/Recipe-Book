import { useState } from "react"

export default function NewIngredient({onAdd}){
    const[enteredIngredient, setEnteredIngredient] = useState();
    function handleChange(event){
        setEnteredIngredient(event.target.value);
    }
    function handleClick(){
        onAdd(enteredIngredient);
        setEnteredIngredient('');
    }
    return <div className="flex items-center gap-4">
        <input value={enteredIngredient} onChange={handleChange} className="border border-stone-700 w-64 px-2 py-1 rounded-md h-11" type="text" placeholder="e.g. 4 eggs"/>
        <button onClick={handleClick} className="px-4 py-2 text-xs md:text-base rounded-md border border-stone-700 w-36 hover:bg-gray-300">Add ingredient</button>
    </div>
}
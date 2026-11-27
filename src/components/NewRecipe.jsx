import { useRef } from "react";
import Input from "./Input";
import Modal from "./Modal";

export default function NewRecipe({ onAdd, onCancel }) {
  const modal = useRef();
  const title = useRef();
  const description = useRef();
  const cookingTime = useRef();

  function handleSave() {
    const enteredTitle = title.current.value;
    const enteredDescription = description.current.value;
    const enteredCookingTime = cookingTime.current.value;

    if (
      enteredTitle.trim() === "" ||
      enteredDescription.trim() === "" ||
      enteredCookingTime.trim() === ""
    ) {
      modal.current.open();
      return;
    }

    onAdd({
      title: enteredTitle,
      description: enteredDescription,
      cookingTime: enteredCookingTime,
    });
  }

  return (
    <>
      <Modal ref={modal} buttonCaption="Okay">
        <h2 className="font-bold text-xl mb-4">Invalid input.</h2>
        <p>
          Please fill in every field. Cooking time must be more than 0 minutes.
        </p>
      </Modal>
      <div className="w-[35rem] mt-20">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button onClick={onCancel} className="border-2 border-transparent text-xl hover:border-2 hover:border-blue-400 hover:rounded-md hover:bg-blue-200 w-32 h-12">
              Cancel
            </button>
          </li>
          <li>
            <button
              onClick={handleSave}
              className="border-2 border-transparent font-bold text-xl hover:border-2 hover:border-blue-400 hover:rounded-md hover:bg-blue-200 w-32 h-12"
            >
              Save
            </button>
          </li>
        </menu>
        <div>
          <Input type="text" ref={title} label="Title" />
          <Input ref={description} label="Description" textarea />
          <Input
            type="number"
            min="1"
            ref={cookingTime}
            label="Cooking time"
            className="rounded-md border border-gray-400 w-32"
          />
        </div>
      </div>
    </>
  );
}

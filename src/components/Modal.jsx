import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({ children, ref, buttonCaption }) {
  const dialog = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });
  return createPortal(
    <dialog ref={dialog} className="backdrop:bg-gray-500/50 p-4 rounded-md shadow-md">{children} 
    <form method="dialog" className="flex justify-end">
        <button className="border-2 border-transparent font-bold text-xl hover:border-2 hover:border-blue-400 hover:rounded-md hover:bg-blue-200 w-24 h-12 mt-2">{buttonCaption}</button>
    </form>
    </dialog>,
    document.getElementById("modal-root"),
  );
}

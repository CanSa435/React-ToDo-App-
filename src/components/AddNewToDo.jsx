import { useState } from "react";
import { addNewToDo } from "../redux/slices/toDoSlice";
import { useDispatch } from "react-redux";
const AddNewToDo = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  return (
    <div className="px-2 py-4 text-center mt-12.5">
      <input
        type="text"
        className="border border-gray-200 w-222.5 m-2.5 p-2.5 outline-none"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br />
      <button
        onClick={() => dispatch(addNewToDo(text))}
        className="w-37.25 h-15.75 bg-green-300 m-1.25 p-1.25 border border-gray-400 rounded-2xl"
      >
        Yeni Görev Ekle
      </button>
    </div>
  );
};

export default AddNewToDo;

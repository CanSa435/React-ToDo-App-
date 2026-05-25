import { useDispatch } from "react-redux";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { deleteToDo, updateToDo } from "../redux/slices/toDoSlice";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
const ToDoList = ({ todoItems }) => {
  const dispatch = useDispatch();
  const [selectedId, setSelectedId] = useState(null);
  const [editText, setEditText] = useState("");
  const selectItem = (id) => {
    const todo = todoItems.find((item) => item.id === id);
    setSelectedId(id);
    setEditText(todo.text);
  };
  const { id, text } = todoItems;
  return (
    <ul className="mx-2 my-4 mr-182.5 m-auto flex flex-col items-center justify-center">
      <li key={id} className="flex justify-between gap-x-6 py-5 ml-[175px]">
        {selectedId === id ? (
          <input
            type="text"
            className="border border-gray-200 rounded-2xl outline-none m-2.5 p-1.75"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
        ) : (
          <p className="font-sans text-[20px] mr-20">{text}</p>
        )}

        <div className="flex items-center justify-center">
          {selectedId === id ? (
            <FaCheckCircle
              onClick={() =>
                dispatch(
                  updateToDo({
                    id: selectedId,
                    text: editText,
                  }),
                )
              }
            />
          ) : (
            <FaEdit onClick={() => selectItem(id)} />
          )}{" "}
          <MdDelete onClick={() => dispatch(deleteToDo(id))} />
        </div>
      </li>
    </ul>
  );
};

export default ToDoList;

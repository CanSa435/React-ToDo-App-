import { useState } from "react";
import { useDispatch } from "react-redux";
import { filterToDo } from "../redux/slices/toDoSlice";
const FilterToDo = () => {
  const [filterText, setFiterText] = useState("");
  const dispatch = useDispatch();
  return (
    <div>
      <h1 className="ml-5">Görev arayınız</h1>
      <input
        type="text"
        className="border border-gray-200 w-225 m-2.5 p-2.5 outline-none rounded-full"
        value={filterText}
        onChange={(e) => {
          const value = e.target.value;
          setFiterText(value);
          dispatch(filterToDo(value));
        }}
      />
    </div>
  );
};

export default FilterToDo;

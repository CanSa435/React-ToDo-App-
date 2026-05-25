import { useSelector } from "react-redux";
import "./App.css";

import AddNewToDo from "./components/AddNewToDo";
import FilterToDo from "./components/FilterToDo";
import ToDoList from "./components/ToDoList";

function App() {
  const { todos } = useSelector((state) => state.todo);

  return (
    <div className="container mx-auto">
      <AddNewToDo />
      <div className="flex flex-col items-center justify-center">
        <FilterToDo />
        {todos.map((item) => {
          return <ToDoList key={item.id} todoItems={item} />;
        })}
      </div>
    </div>
  );
}

export default App;

import { createSlice } from "@reduxjs/toolkit";
const getListFromLocalStorage = () => {
  const toDoLocalStorage = localStorage.getItem("todos");
  if (toDoLocalStorage != null) {
    return JSON.parse(toDoLocalStorage);
  }
  return [];
};
const initialState = {
  todos: getListFromLocalStorage(),
};

export const toDoReducer = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addNewToDo(state, action) {
      state.todos.push({
        id: Math.floor(Math.random() * 999999),
        text: action.payload,
      });
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
    updateToDo(state, action) {
      const { id, text } = action.payload;
      state.todos = state.todos.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            text: text,
          };
        }
        return item;
      });
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
    deleteToDo(state, action) {
      state.todos.splice(action.payload.id, 1);
      localStorage.setItem("todos", JSON.stringify(state.todos));
    },
    filterToDo(state, action) {
      state.todos = state.todos.filter((item) =>
        item.text.toLowerCase().includes(action.payload.toLowerCase()),
      );
    },
  },
});
export const { addNewToDo, updateToDo, deleteToDo, findToDoById, filterToDo } =
  toDoReducer.actions;
export default toDoReducer.reducer;

import { useEffect, useState } from "react";
import {
  Pencil, Trash2, Plus, NotebookPen,
  ClipboardList, CircleCheck, Clock, Sun, Moon,
} from "lucide-react";

const TodoApp = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [editIndex, setEditIndex] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme : "light";
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const totalTodos = todos.length;

  const completeTodos = todos.filter(
    (todo) => todo.isCompleted === true,
  ).length;

  const pendingTodo = todos.filter((todo) => todo.isCompleted === false).length;

  function addTodo() {
    const trimedTask = task.trim()

    if(!trimedTask) return

     const validTask = /^[a-zA-Z][a-zA-Z0-9\s.,!?'-]*$/;

     if(!validTask.test(trimedTask)){
      alert("Please enter a valid todo taks...")
      return
     }
     setTodos([...todos, {text : trimedTask, isCompleted: false}])
     setTask("")
  }

  function editTodo(idx) {
    setTask(todos[idx].text);
    setEditIndex(idx);
  }

  function updatedTodo() {
    const trimmedTask = task.trim()

    if(!trimmedTask) return

    const validTask = /^[a-zA-Z][a-zA-Z0-9\s.,!?'-]*$/;

    if(!validTask.test(trimmedTask)){
      alert("Please enter a valid todo task...")
      return
    }
    const updatedTodos = [...todos]
    
    updatedTodos[editIndex] = {...updatedTodos[editIndex], text:trimmedTask}
    setTodos(updatedTodos)
    setTask("")
    setEditIndex(null)
  }

  function deleteTodo(idx) {
    const updatedTodos = todos.filter((todo, i) => i !== idx);
    setTodos(updatedTodos);
  }

  function toggleTodo(idx) {
    const updatedTodos = [...todos];
    updatedTodos[idx] = { ...updatedTodos[idx], isCompleted: !updatedTodos[idx].isCompleted, };
    setTodos(updatedTodos);
  }

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  const filteredTodos = todos.map((todo, idx) => ({ todo, idx, })).filter(({ todo }) => {
    if (filterStatus === "completed") {
      return todo.isCompleted;
    }
    if (filterStatus === "pending") {
      return !todo.isCompleted;
    }
    return true;
  });

  return (
    <div className={`min-h-screen p-6 transition-colors duration-300 
      ${theme === "light" 
        ? "bg-gray-100 text-gray-950"
        : "bg-gray-950 text-white"}`}>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-9">
        <h1 className="text-3xl font-bold">Todo App</h1>

        <button onClick={toggleTheme} className={`flex items-center gap-2 px-4 py-2 rounded-lg 
            font-medium transition-colors cursor-pointer ${theme === "light" 
            ? "bg-gray-900 text-white hover:bg-gray-700"
            : "bg-gray-100 text-gray-900 hover:bg-gray-300"}`}>
          {theme === "light" ? (
            <><Moon size={18} />Dark Mode</>) : (

            <><Sun size={18} />Light Mode</>)}</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-9 max-w-3xl mx-auto">
        <div className={`p-5 rounded-xl shadow-sm 
          ${theme === "light" ? "bg-white" : "bg-gray-900"}`}>
          <h3 className="text-2xl font-medium text-gray-600 flex items-center gap-2">
            <ClipboardList size={24} className="text-blue-500" />Total Tasks</h3>
          <p className="text-3xl font-bold mt-2">{totalTodos}</p>
        </div>

        <div className={`p-5 rounded-xl shadow-sm 
          ${theme === "light" ? "bg-white" : "bg-gray-900"}`}>
          <h3 className="text-2xl font-medium text-gray-600 flex items-center gap-2">
            <CircleCheck size={24} className="text-green-500" />
            Completed
          </h3>
          <p className="text-3xl font-bold mt-2">{completeTodos}</p>
        </div>

        <div className={`p-5 rounded-xl shadow-sm 
          ${theme === "light" ? "bg-white" : "bg-gray-900"}`}>
          <h3 className="text-2xl font-medium text-gray-600 flex items-center gap-2">
            <Clock size={24} className="text-orange-500" />
            Pending
          </h3>
          <p className="text-3xl font-bold mt-2">{pendingTodo}</p>
        </div>
      </div>

      <div className={`max-w-4xl mx-auto p-6 rounded-xl shadow-sm mb-9
         ${theme === "light" ? "bg-white" : "bg-gray-900"}`}>
        <h2 className="text-xl font-semibold mb-4">
          {editIndex === null ? "Add New Task" : "Update Task"}
        </h2>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <NotebookPen size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input type="text" placeholder="Enter your Todo..."
              value={task} onChange={(e) => setTask(e.target.value)}
              className={`w-full pl-11 pr-4 py-3 rounded-lg border outline-none 
                transition-colors ${theme === "light"
                  ? "bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500"
                  : "bg-gray-800 border-gray-700 text-white focus:border-blue-400"}`} />
          </div>

          {editIndex === null ? (
            <button onClick={addTodo}
              className="flex items-center justify-center gap-2 px-3 py-3 bg-blue-600 cursor-pointer
                    text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              <Plus size={20} />Add Todo</button>
          ) : (
            <button onClick={updatedTodo}
              className="px-6 py3 bg-green-600 text-white rounded-lg cursor-pointer
                     font-medium hover:bg-blue-700 transition-colors">Update Todo</button>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto mb-6">
        <div className={`flex flex-wrap sm:inline-flex p-1 rounded-lg gap-1 
          ${theme === "light" ? "bg-gray-200" : "bg-gray-900"}`}>

          <button onClick={() => setFilterStatus("all")}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer
               ${filterStatus === "all"
                ? "bg-blue-600 text-white shadow-sm"
                : theme === "light"
                  ? "text-gray-600 hover:text-gray-900"
                  : "text-gray-400 hover:text-white"}`}>All ({totalTodos})</button>

          <button onClick={() => setFilterStatus("completed")}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer
                ${filterStatus === "completed"
                ? "bg-blue-600 text-white shadow-sm"
                : theme === "light"
                  ? "text-gray-600 hover:text-gray-900"
                  : "text-gray-400 hover:text-white"}`}>Completed ({completeTodos})</button>

          <button onClick={() => setFilterStatus("pending")}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer
                ${filterStatus === "pending"
                ? "bg-blue-600 text-white shadow-sm"
                : theme === "light"
                  ? "text-gray-600 hover:text-gray-900"
                  : "text-gray-400 hover:text-white"}`}>Pending ({pendingTodo})</button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-3">
        {filteredTodos.length === 0 ? (
          <div className={`text-center p-10 rounded-xl 
          ${theme === "light" ? "bg-white" : "bg-gray-900"}`}>
            <ClipboardList size={45} className="mx-auto mb-3 text-gray-400" />

            <h3 className="text-xl font-semibold">No Tasks Found</h3>
            <p className="text-gray-500 mt-2">
              {filterStatus === "completed"
                ? "No completed tasks yet."
                : filterStatus === "pending"
                  ? "No pending tasks. Great job!"
                  : "Add your first task to get started"}</p></div>
        ) : (
          filteredTodos.map(({ todo, idx }) => (
            <div key={idx} className={`flex flex-col sm:flex-row 
              sm:items-center justify-between gap-4 p-4 rounded-xl shadow-sm
               transition-colors ${theme === "light" ? "bg-white" : "bg-gray-900"}`}>
              <div className="flex items-center gap-3 min-w0">

                <input type="checkbox" checked={todo.isCompleted}
                  onChange={() => toggleTodo(idx)}
                  className="h-5 w-5 shrink-0 cursor-pointer accent-blue-600" />

                <span onClick={() => toggleTodo(idx)}
                  className={`cursor-pointer wrap-break-word min-w-0 ${todo.isCompleted
                    ? "line-through text-gray-400" : ""}`}>{todo.text}</span>
              </div>

              <div className="flex shrink-0 gap-2">
                <button onClick={() => editTodo(idx)}
                  className="px-3 py-2 rounded-b-lg bg-amber-100 cursor-pointer
                 text-amber-700 hover:bg-amber-200 transition-colors
                  font-medium text-sm" title="Edit Todo">
                  <Pencil size={18} /></button>

                <button onClick={() => deleteTodo(idx)}
                  className="px-3 py-2 rounded-lg bg-red-100 cursor-pointer
                 text-red-700 hover:bg-red-200 transition-colors
                 font-medium text-sm" title="Delete Todo"><Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TodoApp;
import React, { useState } from "react";

const App = () => {
  const [todos, setTodos] = useState([]); // مصفوفة تحتوي على قائمة المهام
  const [input, setInput] = useState(""); // تخزين قيمة حقل الإدخال ضمن state

  // دالة إضافة المهمة
  const addTodo = () => {
    if (input === "") return; // إذا كان الحقل فارغ لا تفعل شيء
    {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput(""); // تفريغ حقل الإدخال
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-emerald-400">
      <div className="bg-white shadow-lg rounded-3xl p-16">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
          My React Todo List
        </h1>
        <div className="mb-4 flex">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Add a new todo"
            className="flex-grow px-3 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            // إضافة المهمة عند ضغط الزر
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex item-center p-3 rounded-lg bg-slate-100 border border-gray-200"
            >
              <span
                onClick={() =>
                  setTodos(
                    todos.map((t) =>
                      t.id === todo.id ? { ...t, completed: !t.completed } : t
                    )
                  )
                }
                className={`flex-grow cursor-pointer ${
                  todo.completed
                    ? "line-through text-gray-500" //وضع خط على المهمة الغير مكتملة
                    : "text-gray-800"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}
                className="ml-2 border-none p-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;

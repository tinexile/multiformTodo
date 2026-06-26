"use client";
import Link from "next/link";

import useTodoStore from "../todoStore/useTodoStore";
import { useRouter } from "next/navigation";

export default function TodoList() {
  const router = useRouter();
  const todos = useTodoStore((state) => state.todos);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);
  const editButton = useTodoStore((state) => state.editButton);

  const editClick = (todo) => {
    router.push("/todoform");
    editButton(todo);
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
      {/* Header and Filter Controls */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Your Tasks
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage, organize, and track your active workflow items.
          </p>
        </div>
        <Link href="/todoform">
          <button className="px-4 h-9 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm">
            + Add New
          </button>
        </Link>
      </div>

      {/* Todo List Container */}
      <div className="space-y-3">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`p-5 bg-white border rounded-2xl transition-all flex items-start gap-4 ${
              todo.completed
                ? "border-gray-100 opacity-60"
                : "border-gray-100 shadow-sm hover:border-gray-200"
            }`}
          >
            {/* Todo Text Content */}
            <div className="flex-1 min-w-0">
              <h3
                className={`text-base font-semibold text-gray-900 leading-snug wrap-break-word ${todo.completed ? "line-through text-gray-400" : ""}`}
              >
                {todo.title}
              </h3>
              {todo.desc && (
                <p
                  className={`text-sm mt-1 leading-relaxed max-w-2xl wrap-break-word ${todo.completed ? "text-gray-400" : "text-gray-600"}`}
                >
                  {todo.desc}
                </p>
              )}

              {/* Badges Footer */}
              <div className="flex items-center gap-x-3 mt-4">
                {/* Due Date */}
                <div className="flex items-center text-xs text-gray-400">
                  <svg
                    className="w-3.5 h-3.5 mr-1 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                    />
                  </svg>
                  {todo.dueDate}
                </div>

                {/* Priority Indicator */}
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border capitalize ${
                    todo.priority === "high"
                      ? "bg-red-50 text-red-700 border-red-100"
                      : todo.priority === "medium"
                        ? "bg-amber-50 text-amber-700 border-amber-100"
                        : "bg-gray-50 text-gray-600 border-gray-100"
                  }`}
                >
                  {todo.priority}
                </span>
              </div>
            </div>

            {/* Action Menu Buttons */}
            <div className="shrink-0 flex items-center gap-x-1 self-center">
              <button
                onClick={() => editClick(todo)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                  />
                </svg>
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m14.74 9-.34 9m-4.78 0L9 9m4.77-3.52 1.11-1.01a1.5 1.5 0 0 0-1.07-2.54h-3.32a1.5 1.5 0 0 0-1.07 2.54l1.11 1.01m7.42 0a48.667 48.667 0 0 0-7.36 0m7.36 0V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6.03m13.06 0a48.667 48.667 0 0 0-7.36 0"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
{
  /* Custom Checkbox UI */
}
{
  /* <div className="shrink-0 mt-0.5">
              <button 
                type="button" 
                className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                  todo.completed 
                    ? 'bg-blue-600 border-blue-600' 
                    : 'border-gray-300 hover:border-blue-500 bg-white'
                }`}
              >
                {todo.completed && (
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                )}
              </button>
            </div> */
}

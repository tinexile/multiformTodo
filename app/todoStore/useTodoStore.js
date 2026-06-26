// import { create } from "zustand";

// const useTodoStore = create((set, get) => ({
//   todos: [],
//   isEdit: false,
//   editTodoId: null,
//   formData: {
//     title: "",
//     desc: "",
//     dueDate: "",
//     priority: "none",
//   },

//   updateFormField: (value, name) =>
//     set((state) => ({
//       formData: { ...state.formData, [name]: value },
//     })),

//   addTodo: () => {
//     set((state) => {
//       const newTodo = {
//         ...state.formData,
//         id: crypto.randomUUID(), // Generates a reliable unique ID string
//         createdAt: new Date().toISOString(),
//       };

//       return {
//         todos: [...state.todos, newTodo], // Pushes the new todo to the array
//         // Clear the form fields back to empty after saving
//         formData: { title: "", desc: "", dueDate: "", priority: "none" },
//       };
//     });
//   },
//   cancelTodo: () => {
//     set((state) => ({
//       formData: { title: "", desc: "", dueDate: "", priority: "none" },
//     }));
//   },
//   deleteTodo: (id) => {
//     set((state) => ({
//       todos: state.todos.filter((item) => item.id !== id),
//     }));
//   },

//   editButton: (todo) => {
//     set((state) => ({
//       isEdit: true,
//       editTodoId: todo.id,
//       formData: {
//         title: todo.title,
//         desc: todo.desc,
//         dueDate: todo.dueDate,
//         priority: todo.priority,
//       },
//     }));
//   },

//   editTodo: () => {
//     const editId = get().editTodoId;

//     set((state) => ({
//       todos: state.todos.map((item) =>
//         item.id === editId
//           ? {
//               ...item,
//               // title: state.formData.title,
//               // desc: state.formData.desc,
//               // dueDate: state.formData.dueDate,
//               // priority: state.formData.priority,
//               ...state.formData,
//             }
//           : item,
//       ),
//       isEdit: false,
//       editTodoId: null,
//       formData: { title: "", desc: "", dueDate: "", priority: "none" },
//     }));
//   },
// }));

// export default useTodoStore;

import { create } from "zustand";

const useTodoStore = create((set, get) => ({
  todos: [],
  isEdit: false,
  editTodoId: null,
  formData: {
    title: "",
    desc: "",
    dueDate: "",
    priority: "none",
  },

  updateFormField: (value, name) =>
    set((state) => ({
      formData: { ...state.formData, [name]: value },
    })),

  loadTodos: async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    set({ todos: data });
  },

  addTodo: async () => {
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(get().formData),
    });
    const todo = await res.json();

    set((state) => {
      return {
        todos: [...state.todos, todo], // Pushes the new todo to the array
        // Clear the form fields back to empty after saving
        formData: { title: "", desc: "", dueDate: "", priority: "none" },
      };
    });
  },
  cancelTodo: () => {
    set((state) => ({
      formData: { title: "", desc: "", dueDate: "", priority: "none" },
    }));
  },
  deleteTodo: async (id) => {
    const res = await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });

    set((state) => ({
      todos: state.todos.filter((item) => item.id !== id),
    }));
  },

  editButton: (todo) => {
    set((state) => ({
      isEdit: true,
      editTodoId: todo.id,
      formData: {
        title: todo.title,
        desc: todo.desc,
        dueDate: todo.dueDate,
        priority: todo.priority,
      },
    }));
  },

  editTodo: async () => {
    const editId = get().editTodoId;

    const res = await fetch(`/api/todos/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(get().formData),
    });
    const updatedTodo = await res.json();

    set((state) => ({
      todos: state.todos.map((item) =>
        item.id === editId ? updatedTodo : item,
      ),
      isEdit: false,
      editTodoId: null,
      formData: { title: "", desc: "", dueDate: "", priority: "none" },
    }));
  },
}));

export default useTodoStore;

"use client";
import useTodoStore from "../todoStore/useTodoStore";

export default function TodoForm() {
  const updateFormField = useTodoStore((state) => state.updateFormField);
  const formData = useTodoStore((state) => state.formData);
  const addTodo = useTodoStore((state) => state.addTodo);
  const cancelTodo = useTodoStore((state) => state.cancelTodo);
  const isEdit = useTodoStore((state) => state.isEdit);
  const editTodo = useTodoStore((state) => state.editTodo);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      editTodo();
    } else {
      addTodo();
    }
  };

  return (
    <div className="max-w-xl mx-auto py-12 px-4 sm:px-6">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
        {/* Form Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Create New Task
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Fill out the details below to add a new task to your workspace.
          </p>
        </div>

        {/* Form Fields */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Title Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Task Title <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              value={formData.title}
              type="text"
              onChange={(e) => updateFormField(e.target.value, e.target.name)}
              placeholder="e.g., Review project proposals"
              className="w-full h-11 px-4 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-gray-400"
              required
            />
          </div>

          {/* Description Textarea */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="desc"
              value={formData.desc}
              onChange={(e) => updateFormField(e.target.value, e.target.name)}
              rows="4"
              placeholder="Add extra context or details here..."
              className="w-full p-4 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-gray-400 resize-none"
            />
          </div>

          {/* Grid Layout for Date and Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Due Date
              </label>
              <input
                name="dueDate"
                value={formData.dueDate}
                onChange={(e) => updateFormField(e.target.value, e.target.name)}
                type="date"
                className="w-full h-11 px-4 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-gray-700"
              />
            </div>

            {/* Priority Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Priority
              </label>
              <select
                className="w-full h-11 px-4 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-gray-700 appearance-none cursor-pointer"
                name="priority"
                value={formData.priority}
                onChange={(e) => updateFormField(e.target.value, e.target.name)}
              >
                <option value="none">None</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {/* Form Action Buttons */}
          <div className="flex items-center justify-end gap-x-3 pt-4 border-t border-gray-100 mt-8">
            <button
              onClick={() => cancelTodo()}
              type="button"
              className="px-5 h-11 text-sm font-medium text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 h-11 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors shadow-sm shadow-blue-100"
            >
              {!isEdit ? "Save Task" : "Update Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

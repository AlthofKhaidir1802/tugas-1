import { useState } from "react"

export default function TodoApps() {
  const [todos, setTodos] = useState([])
  const [task, setTask] = useState("")
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState("")

  const addTodo = () => {
    if (task.trim() === "") return
    setTodos([...todos, { id: Date.now(), text: task, done: false }])
    setTask("")
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const startEdit = (id, text) => {
    setEditId(id)
    setEditText(text)
  }

  const saveEdit = (id) => {
    if (editText.trim() === "") return
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editText } : todo
      )
    )
    setEditId(null)
    setEditText("")
  }

  const cancelEdit = () => {
    setEditId(null)
    setEditText("")
  }

  return (
    <div data-theme="dark" className="min-h-[90vh] bg-base-200 flex flex-col items-center p-6">
      <div className="card w-full max-w-2xl shadow-xl bg-base-300 p-6">
        <h2 className="text-4xl font-bold text-primary text-center mb-8">
          📝 Todo Apps
        </h2>

        {/* Input Tambah Todo */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Apa yang ingin kamu catat? "
            className="input input-bordered input-primary flex-1"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="btn btn-primary" onClick={addTodo}>
            Tambah
          </button>
        </div>

        {/* List */}
        <ul className="space-y-3">
          {todos.length === 0 && (
            <p className="text-center text-gray-400 italic">
              Belum ada tugas, ayo tambahkan!
            </p>
          )}
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="card card-bordered bg-base-100 p-4 shadow-md flex flex-row items-center justify-between"
            >
              <div className="flex items-center gap-3 flex-1">
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />

                {/* Mode Edit */}
                {editId === todo.id ? (
                  <input
                    type="text"
                    className="input input-sm input-bordered flex-1"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                ) : (
                  <span
                    className={`text-lg ${
                      todo.done ? "line-through text-gray-500" : ""
                    }`}
                  >
                    {todo.text}
                  </span>
                )}
              </div>

              {/* Tombol Aksi */}
              <div className="flex gap-2">
                {editId === todo.id ? (
                  <>
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => saveEdit(todo.id)}
                    >
                      Simpan
                    </button>
                    <button className="btn btn-sm" onClick={cancelEdit}>
                      Batal
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => startEdit(todo.id, todo.text)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-error"
                      onClick={() => deleteTodo(todo.id)}
                    >
                      Hapus
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

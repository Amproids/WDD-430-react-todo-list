function TodoItem({ id, title, completed, toggleTodo, deleteTodo }) {
  return (
    <li>
      <input
        type="checkbox"
        id={`todo-${id}`}
        checked={completed}
        onChange={(e) => toggleTodo(id, e.target.checked)}
      />
      <label htmlFor={`todo-${id}`}>{title}</label>
      <button type="button" onClick={() => deleteTodo(id)}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem

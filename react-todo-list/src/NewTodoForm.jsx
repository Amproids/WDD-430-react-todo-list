import { useState } from 'react'

function NewTodoForm({ onSubmit }) {
  const [newItem, setNewItem] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (newItem.trim() === '') return

    onSubmit(newItem)
    setNewItem('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="new-todo-input">New Item</label>
      <input
        type="text"
        id="new-todo-input"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default NewTodoForm

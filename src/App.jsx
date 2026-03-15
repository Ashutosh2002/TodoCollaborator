import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [draggedTodo, setDraggedTodo] = useState(null)
  const [dragOverColumn, setDragOverColumn] = useState(null)

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        status: 'to-be-done' // Initial status
      }
      setTodos([...todos, newTodo])
      setInputValue('')
    }
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const moveTodo = (id, newStatus) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, status: newStatus } : todo
    ))
  }

  const getTodosByStatus = (status) => {
    return todos.filter(todo => todo.status === status)
  }

  // Drag and Drop handlers
  const handleDragStart = (e, todo) => {
    setDraggedTodo(todo)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragEnd = () => {
    setDraggedTodo(null)
  }

  const handleDragOver = (e, targetStatus) => {
    e.preventDefault()
    setDragOverColumn(targetStatus)
    // Prevent dropping from "to-be-done" directly to "completed"
    if (draggedTodo && draggedTodo.status === 'to-be-done' && targetStatus === 'completed') {
      e.dataTransfer.dropEffect = 'none'
      return
    }
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDragLeave = () => {
    setDragOverColumn(null)
  }

  const handleDrop = (e, newStatus) => {
    e.preventDefault()
    setDragOverColumn(null)
    // Prevent moving from "to-be-done" directly to "completed"
    if (draggedTodo && draggedTodo.status === 'to-be-done' && newStatus === 'completed') {
      setDraggedTodo(null)
      return
    }
    if (draggedTodo && draggedTodo.status !== newStatus) {
      moveTodo(draggedTodo.id, newStatus)
    }
    setDraggedTodo(null)
  }

  return (
    <div className="app">
      <h1>Todo Board</h1>
      <div className="todo-input">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new todo..."
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <div className="board">
        <div
          className={`column ${dragOverColumn === 'to-be-done' ? 'drag-over' : ''}`}
          onDragOver={(e) => handleDragOver(e, 'to-be-done')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'to-be-done')}
        >
          <h2>To Be Done</h2>
          <div className="todo-list">
            {getTodosByStatus('to-be-done').map(todo => (
              <div
                key={todo.id}
                className={`todo-card ${draggedTodo?.id === todo.id ? 'dragging' : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, todo)}
                onDragEnd={handleDragEnd}
              >
                <p>{todo.text}</p>
                <div className="todo-actions">
                  <button onClick={() => moveTodo(todo.id, 'under-processing')}>Start</button>
                  <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`column ${dragOverColumn === 'under-processing' ? 'drag-over' : ''}`}
          onDragOver={(e) => handleDragOver(e, 'under-processing')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'under-processing')}
        >
          <h2>Under Processing</h2>
          <div className="todo-list">
            {getTodosByStatus('under-processing').map(todo => (
              <div
                key={todo.id}
                className={`todo-card ${draggedTodo?.id === todo.id ? 'dragging' : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, todo)}
                onDragEnd={handleDragEnd}
              >
                <p>{todo.text}</p>
                <div className="todo-actions">
                  <button onClick={() => moveTodo(todo.id, 'to-be-done')}>Back</button>
                  <button onClick={() => moveTodo(todo.id, 'completed')}>Complete</button>
                  <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`column ${dragOverColumn === 'completed' ? (draggedTodo?.status === 'to-be-done' ? 'drag-over invalid-drop' : 'drag-over') : ''}`}
          onDragOver={(e) => handleDragOver(e, 'completed')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'completed')}
        >
          <h2>Completed</h2>
          <div className="todo-list">
            {getTodosByStatus('completed').map(todo => (
              <div
                key={todo.id}
                className={`todo-card completed ${draggedTodo?.id === todo.id ? 'dragging' : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, todo)}
                onDragEnd={handleDragEnd}
              >
                <p>{todo.text}</p>
                <div className="todo-actions">
                  <button onClick={() => moveTodo(todo.id, 'under-processing')}>Reopen</button>
                  <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

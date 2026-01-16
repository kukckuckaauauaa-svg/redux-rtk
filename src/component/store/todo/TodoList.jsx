import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeTodo, toggleTodo } from '../Store'


export default function TodoList() {
  const todos = useSelector(s => s.todo.list)
  const dispatch = useDispatch()

  if (todos.length === 0) {
    return <p>Список задач пуст</p>
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {todos.map(todo => (
        <li
          key={todo.id}
          style={{
            padding: '10px',
            marginBottom: '8px',
            backgroundColor: '#f5f5f5',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
            />
            <span
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#999' : '#000',
              }}
            >
              {todo.title}
            </span>
          </div>

          <button
            onClick={() => dispatch(removeTodo(todo.id))}
            style={{
              padding: '4px 8px',
              backgroundColor: '#ff4444',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Удалить
          </button>
        </li>
      ))}
    </ul>
  )
}
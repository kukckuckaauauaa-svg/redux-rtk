import React from 'react'
import { useSelector } from 'react-redux'

export default function TodoStats ()  {
    const todos = useSelector((s) => s.todo.list)
    const total = todos.length
    const completed = todos.filter(t => t.completed).length
    const remaining = total - completed


  return (
    <div 
    style={{
        padding: '15px',
        backgroundColor: "#e3f2fd",
        marginBottom: '20px',
        borderRadius: '5px'
    }}>
        <h3>Статистика Задач</h3>
        <p>Всего задач: <strong>{total}</strong></p>
        <p>Выполнено <strong style={{
            color: 'green'
        }}>{completed}</strong></p>
        <p>Осталось <strong style={{
            color: 'orange'
        }}>{renaining}</strong></p>
        <p>Прогресс:
            <strong>
                {total > 0 ? `${Math.round((completed / total) * 
                100)}%` : '0%'}
            </strong>
        </p>
    </div>
  )
}
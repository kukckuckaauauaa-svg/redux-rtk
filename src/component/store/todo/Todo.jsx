import React from 'react'
import AppTodoForm from './AppTodoForm'
import ClearTodosButton from './ClearTodosButton'
import EditTodoForm from './EditTodoForm'
import TodoList from './TodoList'
import TodoStats from './TodoStats'

export default function Todo() {
  return (
    <div>
      <AppTodoForm />
      <ClearTodosButton />
      <EditTodoForm />
      <TodoList />
      <TodoStats />
    </div>
  )
}
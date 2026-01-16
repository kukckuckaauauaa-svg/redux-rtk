import React from 'react'
import { useDispatch } from 'react-redux'

export default function ClearTodosButton  ()  {

    const todos = useSelector ((s) => s.todo.list)
    const dispatch = useDispatch()

    if (todos.length === 0){
        return null;
    }
  return (
    <button 
    onClick={() => {
        if( window.confirm("Вы уверены, что что хотите удалить все задачи?")){
            dispatch(clearTodos())
        }
    }}
    style={{
        padding: ' 8px 16px',
        backgroundColor: '#ff6b6b',
        color: 'white',
        border: 'none',
        cursor: 'pointer',
        marginTop: '10px'

    }}
    >Отчистить все задачи ({todos.length})</button>
  )
}
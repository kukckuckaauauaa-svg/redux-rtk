import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../store/store'

export default function AppTodoForm  ()  {

    const [title, setTitle] = useState('')
    const dispatch = useDispatch()


    const handleSubmit = (e) => {
        e.preventDefault()
        if(title.trim()){
            dispatch(addTodo(title.trim()))
            setTitle("")
        }
    }

  return (
    <form onSubmit={handleSubmit} style={{
        marginBottom: '20px'}}> 
        <input 
        type='text'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder='Введите задачу...'
        style={{padding: '8px', marginRight: '10px', width: '300px'}}
        />
        <button type='submit' style={{
            padding: '8px 16px'
        }}>Добавить задачу</button>

        </form>
  )
}
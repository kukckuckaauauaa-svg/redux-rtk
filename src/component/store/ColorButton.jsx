import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { colorChange } from './store/store'

const ColorButton = () => {

    const  dispatch = useDispatch()
    const color = useSelector(state => state.color.colorChange)
  return (
    <div>
      <span>Color</span>
      <input 
      style={{
        width: '40px',
        height: '30px'
      }}
      type='Color'
      value={color}
      onChange={(e) => dispatch(colorChange(e.target.value))}
      />
      <div style={{
        width: '30px',
        height: '30px',
        background: color, 
        border: '1px solid black'
      }}>

      </div>
    </div>
  )
}

export default ColorButton
import React from 'react'
import CartList from './CartList'
import CartStats from './CartStats'
import AddItemForm from './AddItemForm'
import ClearCartButton from './ClearCartButton'
export default function Item  ()  {
  return (
    <div>
        <AddItemForm/>
        <CartList/>
        <CartStats/>
        <ClearCartButton/>
    </div>
  )
}
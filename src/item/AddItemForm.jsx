import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../component/store/Store'


const sampleItems = [
  { id: 1, name: 'Яблоки 🍎', price: 100, qty: 1 },
  { id: 2, name: 'Бананы 🍌', price: 90, qty: 1 },
  { id: 3, name: 'Молоко 🥛 ', price: 80, qty: 1 },
  { id: 4, name: 'Хлеб 🍞', price: 50, qty: 1 },
  { id: 5, name: 'Сыр 🧀 ', price: 70, qty: 1 },
]

export default function AddItemForm() {
  const [selectedItem, setSelectedItem] = useState(sampleItems[0].id)
  const [customItem, setCustomItem] = useState({ name: '', price: 0, qty: 1 })
  const dispatch = useDispatch()

  const handleAddSample = () => {
    const item = sampleItems.find(i => i.id === Number(selectedItem))
    if (item) {
      dispatch(addItem({ ...item, id: Date.now() }))
    }
  }

  const handleAddCustom = (e) => {
    e.preventDefault()
    if (customItem.name.trim()) {
      dispatch(addItem({
        ...customItem,
        id: Date.now(),
        name: customItem.name.trim(),
        price: Math.max(0, customItem.price),
        qty: Math.max(1, customItem.qty)
      }))
      setCustomItem({ name: '', price: 0, qty: 1 })
    }
  }

  return (
    <div style={{ padding: 20, border: '1px solid #007bff', borderRadius: 8 }}>
      <h3 style={{ color: '#007bff' }}>Добавить товар в корзину</h3>

      <h4>Быстрое добавление:</h4>
      <div style={{ display: 'flex', gap: 10 }}>
        <select value={selectedItem} onChange={e => setSelectedItem(e.target.value)}>
          {sampleItems.map(item => (
            <option key={item.id} value={item.id}>
              {item.name} - {item.price}
            </option>
          ))}
        </select>
        <button onClick={handleAddSample}>Добавить</button>
      </div>

      <h4>Свой товар:</h4>
      <form onSubmit={handleAddCustom}>
        <input
          value={customItem.name}
          onChange={e => setCustomItem({ ...customItem, name: e.target.value })}
          placeholder="Название"
        />
        <input
          type="number"
          value={customItem.price}
          onChange={e => setCustomItem({ ...customItem, price: Number(e.target.value) })}
        />
        <input
          type="number"
          value={customItem.qty}
          onChange={e => setCustomItem({ ...customItem, qty: Number(e.target.value) })}
        />
        <button type="submit" disabled={!customItem.name.trim()}>
          Добавить свой товар 
        </button>
      </form>
    </div>
  )
}
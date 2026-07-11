import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([]) // [{ dish, quantity }]

  function addDish(dish) {
    setItems((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id)
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { dish, quantity: 1 }]
    })
  }

  function removeDish(dishId) {
    setItems((prev) => prev.filter((item) => item.dish.id !== dishId))
  }

  function setQuantity(dishId, quantity) {
    if (quantity <= 0) {
      removeDish(dishId)
      return
    }
    setItems((prev) => prev.map((item) => (item.dish.id === dishId ? { ...item, quantity } : item)))
  }

  function clearCart() {
    setItems([])
  }

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.dish.prix * item.quantity, 0),
    [items]
  )

  const count = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])

  return (
    <CartContext.Provider
      value={{ items, addDish, removeDish, setQuantity, clearCart, total, count }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}

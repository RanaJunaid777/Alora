"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export interface CartItem {
  id: string
  name: string
  price: string
  image: string
  materials?: string[]
  quantity: number
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (product: any, quantity?: number) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  isCartOpen: boolean
  setIsCartOpen: (open: boolean) => void
  totalItems: number
  totalPrice: number
  formattedTotalPrice: string
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load cart from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("alora_cart")
      if (savedCart) {
        setCart(JSON.parse(savedCart))
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e)
    }
    setIsHydrated(true)
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    if (isHydrated) {
      try {
        localStorage.setItem("alora_cart", JSON.stringify(cart))
      } catch (e) {
        console.error("Failed to save cart to localStorage", e)
      }
    }
  }, [cart, isHydrated])

  const addToCart = (product: any, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id)
      if (existingIndex > -1) {
        const updated = [...prevCart]
        updated[existingIndex].quantity += quantity
        return updated
      } else {
        return [
          ...prevCart,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image || "/placeholder.svg",
            materials: product.materials || [],
            quantity: quantity,
          },
        ]
      }
    })
    setIsCartOpen(true)
  }

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0)

  const parsePrice = (priceStr: string): number => {
    if (!priceStr) return 0
    // Remove currency prefix (e.g. "Rs.", "Rs", "PKR") and whitespace first
    const withoutPrefix = priceStr.replace(/^[A-Za-z.\s]+/, "")
    // Remove commas (thousands separators) then parse
    const cleanStr = withoutPrefix.replace(/,/g, "").trim()
    return parseFloat(cleanStr) || 0
  }

  const totalPrice = cart.reduce((total, item) => {
    const unitPrice = parsePrice(item.price)
    return total + unitPrice * item.quantity
  }, 0)

  const formattedTotalPrice = `Rs. ${totalPrice.toLocaleString()}`

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalItems,
        totalPrice,
        formattedTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}

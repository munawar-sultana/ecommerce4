'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'

type Product = {
  id: string
  name: string
  price: number
  image: string
}

type CartItem = Product & { qty: number }

const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Red Dress (Girls)', price: 29.99, image: 'boys suit.jpg' },
  { id: 'p2', name: 'Blue Shirt (Boys)', price: 19.99, image: 'red frok.jpg' },
  { id: 'p3', name: 'Cute Pyjama', price: 24.5, image: 'https://via.placeholder.com/400x400?text=Pyjama' }
]

const STORAGE_KEY = 'simple_cart_v1'

export default function ProductsPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setCart(JSON.parse(raw) as CartItem[])
    } catch (e) {
      console.error('Failed to load cart', e)
    }
  }, [])

  // Persist cart to localStorage when it changes
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch (e) {
      console.error('Failed to save cart', e)
    }
  }, [cart])

  function addToCart(prod: Product) {
    setCart(prev => {
      const existing = prev.find(p => p.id === prod.id)
      if (existing) return prev.map(p => p.id === prod.id ? { ...p, qty: p.qty + 1 } : p)
      return [...prev, { ...prod, qty: 1 }]
    })
    setDrawerOpen(true)
  }

  function updateQty(id: string, qty: number) {
    setCart(prev => {
      if (qty <= 0) return prev.filter(p => p.id !== id)
      return prev.map(p => p.id === id ? { ...p, qty } : p)
    })
  }

  function clearCart() {
    setCart([])
  }

  const itemsCount = cart.reduce((s, it) => s + it.qty, 0)
  const total = cart.reduce((s, it) => s + it.price * it.qty, 0)

  return (
    <main className="max-w-6xl mx-auto p-6">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <div className="flex items-center gap-3">
          <Link href="/print" className="no-print px-4 py-2 border rounded" target="_blank">Print Cart</Link>
          <button onClick={() => setDrawerOpen(true)} className="no-print px-4 py-2 bg-indigo-600 text-white rounded">
            Cart ({itemsCount})
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.map(p => (
          <article key={p.id} className="bg-white p-4 rounded shadow">
            <img src={p.image} alt={p.name} className="w-full h-48 object-cover rounded" />
            <h3 className="mt-3 font-semibold">{p.name}</h3>
            <p className="text-gray-600">${p.price.toFixed(2)}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => (p)} className="px-3 py-1 bg-green-500 text-white rounded">Add to cart</button>
            </div>
          </article>
        ))}
      </section>

      {/* Cart Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-lg p-4 transform transition-transform z-50 ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <div className="flex items-center gap-2">
            <button onClick={() => { window.open('/print', '_blank') }} className="px-3 py-1 border rounded">Print</button>
            <button onClick={() => setDrawerOpen(false)} className="px-2 py-1 bg-gray-200 rounded">Close</button>
          </div>
        </div>

        {cart.length === 0 ? (
          <p className="text-gray-500">boys suit.jpg.</p>
        ) : (
          <div className="space-y-3 overflow-auto max-h-[70vh]">
            {cart.map(item => (
              <div key={item.id} className="flex gap-3 items-center border-b pb-2">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-600">${item.price.toFixed(2)}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-2 py-1 border rounded">-</button>
                    <div>{item.qty}</div>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2 py-1 border rounded">+</button>
                  </div>
                </div>
                <div className="font-semibold">${(item.price * item.qty).toFixed(2)}</div>
              </div>
            ))}

            <div className="pt-3 border-t">
              <div className="flex justify-between font-semibold">Total <span>${total.toFixed(2)}</span></div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => { alert('Checkout placeholder') }} className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded">Checkout</button>
                <button onClick={clearCart} className="px-3 py-2 border rounded">Clear</button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </main>
  )
}

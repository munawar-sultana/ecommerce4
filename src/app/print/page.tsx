'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'

type CartItem = {
  id: string
  name: string
  price: number
  image: string
  qty: number
}

const STORAGE_KEY = 'simple_cart_v1'

export default function PrintPage() {
  const [cart, setCart] = useState<CartItem[]>([])

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setCart(JSON.parse(raw) as CartItem[])
    } catch (e) {
      console.error('Failed to load cart for print', e)
    }
  }, [])

  const total = cart.reduce((s, it) => s + it.price * it.qty, 0)

  return (
    <div className="p-6 bg-white min-h-screen">
      <div className="no-print flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Print Cart</h1>
        <div className="flex gap-2">
          <button onClick={() => window.print()} className="px-4 py-2 border rounded">Print</button>
          <Link href="/products" className="px-4 py-2 border rounded">Back to Products</Link>
        </div>
      </div>

      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty.</p>
      ) : (
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr>
              <th className="text-left py-2">Product</th>
              <th className="py-2">Qty</th>
              <th className="py-2">Price</th>
              <th className="py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {cart.map(it => (
              <tr key={it.id} className="border-t">
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <img src={it.image} alt={it.name} className="w-20 h-20 object-cover" />
                    <div>
                      <div className="font-medium">{it.name}</div>
                    </div>
                  </div>
                </td>
                <td className="text-center">{it.qty}</td>
                <td className="text-center">${it.price.toFixed(2)}</td>
                <td className="text-center">${(it.price * it.qty).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t">
              <td colSpan={3} className="text-right font-semibold py-3">Grand Total</td>
              <td className="text-center font-semibold">${total.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
      )}
    </div>
  )
}

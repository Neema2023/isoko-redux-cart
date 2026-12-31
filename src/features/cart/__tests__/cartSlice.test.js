import { describe, it, expect } from "vitest"
import cartReducer, { itemAdded, itemRemoved, selectCartCount, selectSubtotal } from "../cartSlice"

const product = {
  id: 1,
  title: "Rice",
  price: 10,
  thumbnail: "rice.jpg",
  stock: 20,
}

describe("Cart reducer", () => {
  it("adds a new product to the cart", () => {
    const state = cartReducer(undefined, itemAdded(product))

    expect(state.items).toHaveLength(1)
    expect(state.items[0].qty).toBe(1)
  })

  it("increases quantity when adding an existing product", () => {
    let state = cartReducer(undefined, itemAdded(product))
    state = cartReducer(state, itemAdded(product))

    expect(state.items[0].qty).toBe(2)
  })

  it("removes a product from the cart", () => {
    let state = cartReducer(undefined, itemAdded(product))
    state = cartReducer(state, itemRemoved(1))

    expect(state.items).toHaveLength(0)
  })

  it("calculates the cart count", () => {
    const state = {
      cart: {
        items: [{ ...product, qty: 3 }],
      },
    }

    expect(selectCartCount(state)).toBe(3)
  })

  it("calculates the subtotal", () => {
    const state = {
      cart: {
        items: [{ ...product, qty: 2 }],
      },
    }

    expect(selectSubtotal(state)).toBe(20)
  })
})

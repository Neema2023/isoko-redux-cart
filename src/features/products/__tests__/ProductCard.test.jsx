import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Provider } from "react-redux"
import { configureStore } from "@reduxjs/toolkit"

import ProductCard from "../ProductCard"
import cartReducer from "../../cart/cartSlice"

const product = {
  id: 1,
  title: "Rice",
  price: 10,
  thumbnail: "rice.jpg",
  stock: 20,
  category: "groceries",
  rating: 4.5,
}

function renderProduct() {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
    },
  })

  render(
    <Provider store={store}>
      <ProductCard product={product} />
    </Provider>,
  )

  return store
}

describe("ProductCard", () => {
  it("displays the product name and price", () => {
    renderProduct()

    expect(screen.getByText("Rice")).toBeInTheDocument()
    expect(screen.getByText(/13,000/)).toBeInTheDocument()
  })

  it("adds the product when Add is clicked", async () => {
    const user = userEvent.setup()
    const store = renderProduct()

    await user.click(screen.getByRole("button", { name: /add/i }))

    expect(store.getState().cart.items).toHaveLength(1)
    expect(store.getState().cart.items[0].title).toBe("Rice")
  })
})

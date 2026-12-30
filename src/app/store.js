import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "../features/cart/cartSlice"
import uiReducer from "../features/ui/uiSlice"

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("isoko-cart"))
    if (!saved || !Array.isArray(saved.items)) return undefined
    return { items: saved.items, coupon: saved.coupon ?? null, couponError: null }
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: { cart: cartReducer, ui: uiReducer },
  preloadedState: { cart: loadCart() },
  devTools: true,
})

let saveTimer
store.subscribe(() => {
  window.clearTimeout(saveTimer)
  saveTimer = window.setTimeout(() => {
    try {
      localStorage.setItem("isoko-cart", JSON.stringify(store.getState().cart))
    } catch {
      /* storage may be unavailable */
    }
  }, 150)
})

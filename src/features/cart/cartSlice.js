import { createSelector, createSlice } from "@reduxjs/toolkit"

export const COUPONS = { MURAKOZE10: 0.1, ISOKO20: 0.2 }

const initialState = { items: [], coupon: null, couponError: null }

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    itemAdded(state, action) {
      const { id, title, price, thumbnail, stock } = action.payload
      const availableStock = Number.isFinite(stock) ? stock : 99
      const existing = state.items.find((item) => item.id === id)
      if (existing) {
        if (existing.qty < existing.stock) existing.qty += 1
      } else if (availableStock > 0) {
        state.items.push({ id, title, price, thumbnail, stock: availableStock, qty: 1 })
      }
      state.couponError = null
    },
    quantityChanged(state, action) {
      const { id, qty } = action.payload
      const item = state.items.find((entry) => entry.id === id)
      if (!item) return
      if (qty <= 0) state.items = state.items.filter((entry) => entry.id !== id)
      else item.qty = Math.min(Math.floor(qty), item.stock)
    },
    itemRemoved(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    couponSubmitted(state, action) {
      const code = String(action.payload).trim().toUpperCase()
      if (COUPONS[code]) {
        state.coupon = code
        state.couponError = null
      } else {
        state.couponError = code ? `“${code}” is not a valid coupon.` : "Enter a coupon code first."
      }
    },
    couponRemoved(state) {
      state.coupon = null
      state.couponError = null
    },
    couponErrorCleared(state) {
      state.couponError = null
    },
    cartCleared() {
      return initialState
    },
  },
})

export const {
  itemAdded,
  quantityChanged,
  itemRemoved,
  couponSubmitted,
  couponRemoved,
  couponErrorCleared,
  cartCleared,
} = cartSlice.actions
export default cartSlice.reducer

export const selectCartItems = (state) => state.cart.items
export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((count, item) => count + item.qty, 0),
)
export const selectSubtotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.price * item.qty, 0),
)
export const selectDiscount = createSelector(
  [selectSubtotal, (state) => state.cart.coupon],
  (subtotal, coupon) => Math.round(subtotal * (COUPONS[coupon] ?? 0) * 100) / 100,
)
export const selectDeliveryFee = createSelector([selectSubtotal], (subtotal) =>
  subtotal === 0 || subtotal >= 50 ? 0 : 3,
)
export const selectTotal = createSelector(
  [selectSubtotal, selectDiscount, selectDeliveryFee],
  (subtotal, discount, delivery) => Math.max(0, subtotal - discount + delivery),
)

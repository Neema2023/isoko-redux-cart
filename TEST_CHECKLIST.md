# Isoko test checklist

- [ ] Product grid loads and shows skeletons while loading.
- [ ] Product loading error shows a retry action (test by going offline).
- [ ] Adding the same product twice increases its quantity in one row.
- [ ] Quantity cannot exceed available stock.
- [ ] Decreasing quantity to zero removes the product.
- [ ] Remove button removes the selected product.
- [ ] `MURAKOZE10` applies a 10% discount.
- [ ] `isoko20` applies a 20% discount (case-insensitive).
- [ ] Invalid coupon shows an error.
- [ ] Removing a coupon restores the undiscounted total.
- [ ] Clear basket empties all items and coupon state.
- [ ] Refresh restores the cart but the drawer remains closed.
- [ ] Add-to-cart opens the drawer.
- [ ] Drawer closes with its close button, overlay, and Escape.
- [ ] Keyboard focus moves into the drawer and returns to the trigger after closing.
- [ ] Layout remains usable at 360px width.
- [ ] Redux actions are visible in Redux DevTools and the real session export is saved.

## Manual total example

For a $20 item with quantity 2 and coupon `MURAKOZE10`: subtotal = $40; discount = $4; delivery = $3; total = $39. At the classroom demo rate, display total = 39 × 1,300 = **50,700 RWF**.

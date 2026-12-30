import { describe, it, expect } from "vitest"
import { formatRwf } from "../formatCurrency"

describe("formatRwf", () => {
  it("formats a normal price into RWF", () => {
    expect(formatRwf(10)).toContain("13,000")
  })

  it("handles zero correctly", () => {
    expect(formatRwf(0)).toContain("0")
  })

  it("handles invalid values safely", () => {
    expect(formatRwf("invalid")).toContain("0")
  })
})

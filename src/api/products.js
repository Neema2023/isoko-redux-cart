import axios from 'axios'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
})

export async function fetchGroceryProducts() {
  const { data } = await api.get('/products/category/groceries')
  return data.products
}

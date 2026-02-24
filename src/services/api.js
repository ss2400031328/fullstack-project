import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
})

export const fetchMessages = async () => {
  const { data } = await api.get('/posts?_limit=5')
  return data.map((p) => ({ id: p.id, title: p.title }))
}

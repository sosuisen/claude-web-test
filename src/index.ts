import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { cors } from 'hono/cors'

// Todo型定義
interface Todo {
  id: number
  title: string
  completed: boolean
  createdAt: string
}

// アプリケーション初期化
const app = new Hono()

// CORS設定
app.use('/*', cors({
  origin: 'http://localhost:4200',
  credentials: true,
}))

// メモリ内データストア
let todos: Todo[] = [
  {
    id: 1,
    title: 'Learn Hono',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Build Todo API',
    completed: false,
    createdAt: new Date().toISOString()
  }
]

let nextId = 3

// ルートエンドポイント
app.get('/', (c) => {
  return c.json({
    message: 'Welcome to Hono Todo API',
    endpoints: {
      'GET /todos': 'Get all todos',
      'GET /todos/:id': 'Get a todo by id',
      'POST /todos': 'Create a new todo',
      'PUT /todos/:id': 'Update a todo',
      'DELETE /todos/:id': 'Delete a todo'
    }
  })
})

// 全てのTodoを取得
app.get('/todos', (c) => {
  return c.json(todos)
})

// 特定のTodoを取得
app.get('/todos/:id', (c) => {
  const id = parseInt(c.req.param('id'))
  const todo = todos.find(t => t.id === id)

  if (!todo) {
    return c.json({ error: 'Todo not found' }, 404)
  }

  return c.json(todo)
})

// 新しいTodoを作成
app.post('/todos', async (c) => {
  const body = await c.req.json()

  if (!body.title || typeof body.title !== 'string') {
    return c.json({ error: 'Title is required and must be a string' }, 400)
  }

  const newTodo: Todo = {
    id: nextId++,
    title: body.title,
    completed: body.completed || false,
    createdAt: new Date().toISOString()
  }

  todos.push(newTodo)

  return c.json(newTodo, 201)
})

// Todoを更新
app.put('/todos/:id', async (c) => {
  const id = parseInt(c.req.param('id'))
  const todoIndex = todos.findIndex(t => t.id === id)

  if (todoIndex === -1) {
    return c.json({ error: 'Todo not found' }, 404)
  }

  const body = await c.req.json()

  if (body.title !== undefined) {
    if (typeof body.title !== 'string') {
      return c.json({ error: 'Title must be a string' }, 400)
    }
    todos[todoIndex].title = body.title
  }

  if (body.completed !== undefined) {
    if (typeof body.completed !== 'boolean') {
      return c.json({ error: 'Completed must be a boolean' }, 400)
    }
    todos[todoIndex].completed = body.completed
  }

  return c.json(todos[todoIndex])
})

// Todoを削除
app.delete('/todos/:id', (c) => {
  const id = parseInt(c.req.param('id'))
  const todoIndex = todos.findIndex(t => t.id === id)

  if (todoIndex === -1) {
    return c.json({ error: 'Todo not found' }, 404)
  }

  const deletedTodo = todos.splice(todoIndex, 1)[0]

  return c.json({ message: 'Todo deleted', todo: deletedTodo })
})

// サーバー起動
const port = 3000

serve({
  fetch: app.fetch,
  port
})

console.log(`Server is running on http://localhost:${port}`)

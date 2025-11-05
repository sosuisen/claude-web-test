# Hono Todo API

HonoフレームワークでシンプルなTodo CRUD APIを実装しました。

## セットアップ

```bash
npm install
```

## 開発サーバーの起動

```bash
npm run dev
```

サーバーは `http://localhost:3000` で起動します。

## API エンドポイント

### 全てのTodoを取得
```bash
GET /todos
```

### 特定のTodoを取得
```bash
GET /todos/:id
```

### 新しいTodoを作成
```bash
POST /todos
Content-Type: application/json

{
  "title": "新しいタスク",
  "completed": false
}
```

### Todoを更新
```bash
PUT /todos/:id
Content-Type: application/json

{
  "title": "更新されたタスク",
  "completed": true
}
```

### Todoを削除
```bash
DELETE /todos/:id
```

## 使用例

```bash
# 全てのTodoを取得
curl http://localhost:3000/todos

# 新しいTodoを作成
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "新しいタスク"}'

# Todoを更新
curl -X PUT http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Todoを削除
curl -X DELETE http://localhost:3000/todos/1
```

## 機能

- ✅ 全てのTodoを取得
- ✅ IDでTodoを取得
- ✅ 新しいTodoを作成
- ✅ Todoを更新
- ✅ Todoを削除
- ✅ バリデーション
- ✅ エラーハンドリング

## 技術スタック

- [Hono](https://hono.dev/) - 高速で軽量なWebフレームワーク
- TypeScript
- Node.js

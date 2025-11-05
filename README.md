# Hono Todo アプリ

HonoフレームワークでシンプルなTodo CRUD APIを実装し、Angular（最新版）でGUIを追加しました。

## セットアップ

### バックエンド（Hono API）

```bash
npm install
```

### フロントエンド（Angular）

```bash
cd frontend
npm install
```

## 開発サーバーの起動

### バックエンドを起動

```bash
npm run backend
```

バックエンドAPIサーバーは `http://localhost:3000` で起動します。

### フロントエンドを起動

別のターミナルで：

```bash
npm run frontend
```

AngularアプリケーションはAngular開発サーバー（通常は `http://localhost:4200`）で起動します。

ブラウザで `http://localhost:4200` を開くと、Todoアプリが使えます。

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

### バックエンド
- [Hono](https://hono.dev/) - 高速で軽量なWebフレームワーク
- TypeScript
- Node.js

### フロントエンド
- [Angular](https://angular.dev/) (最新版) - モダンなWebアプリケーションフレームワーク
- TypeScript
- Standalone Components
- HttpClient for API integration
- Reactive Forms

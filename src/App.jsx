import { BrowserRouter, NavLink, Link, Routes, Route, useParams } from 'react-router-dom';

// ホーム画面コンポーネント
function Home() {
  return <h2>ホーム画面です</h2>;
}

// ユーザー一覧画面コンポーネント
function UserList() {
  return (
    <div>
      <h2>ユーザー一覧</h2>
      <ul>
        <li><Link to="/users/1">ユーザー1の詳細へ</Link></li>
        <li><Link to="/users/2">ユーザー2の詳細へ</Link></li>
        <li><Link to="/users/3">ユーザー3の詳細へ</Link></li>
      </ul>
    </div>
  );
}

// ⑤ ユーザー詳細画面コンポーネント（useParamsでパラメータ抽出）
function UserDetail() {
  const { userId } = useParams();

  return (
    <div>
      <h2>ユーザー詳細</h2>
      <p>ユーザーID: {userId} の詳細ページです</p>
    </div>
  );
}

// ③・④ パスの関連付けと動的パスの設定
function PageRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/users" element={<UserList />} />
      <Route path="/users/:userId" element={<UserDetail />} />
    </Routes>
  );
}

// ①・② ルーティングの有効化とナビゲーション
export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
        <NavLink to="/">ホーム</NavLink>
        <NavLink to="/users">ユーザー一覧</NavLink>
      </nav>

      <PageRoutes />
    </BrowserRouter>
  );
}
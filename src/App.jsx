import { useState, useEffect } from 'react';

export default function App() {
  // 1. 3つのStateの定義
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // 2. useEffect内での非同期処理（初回表示時のみ実行）
  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('エラーが発生しました');
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError('データの取得に失敗しました');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // 3. 状態に応じたUIの切り替えと表示
  if (isLoading) return <p>読み込み中...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
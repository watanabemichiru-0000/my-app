import { useState } from 'react';

export default function GreetingApp() {
  // 1. Stateの定義（初期値は空文字）
  const [name, setName] = useState('');

  return (
    <div>
      {/* 2. 入力フォームとイベントの設定 */}
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="名前を入力してください"
      />

      {/* 3. Stateの表示（リアルタイムに更新） */}
      <p>こんにちは、{name}さん！</p>
    </div>
  );
}
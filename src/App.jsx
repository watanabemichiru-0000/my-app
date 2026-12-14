import { useState } from 'react';

function ProfileCard() {
  // ① 詳細を表示するかどうか（初期値 false）の State を定義する
  const [show, setShow] = useState(false);

  return (
    <div style={{ padding: '20px' }}>
      <div className="bg-slate-800 p-6 rounded-xl text-white">
        <img src="https://via.placeholder.com/96" alt="プロフィール画像" className="rounded-full w-24" />
        <h2 className="text-xl font-bold">山田 太郎</h2>

        {/* ② クリックで show を反転させ、文字を「閉じる」と「詳細を見る」で切り替える */}
        <button
          onClick={ () => setShow(!show) }
          className="bg-blue-500 p-2 mt-4 rounded"
        >
          {/* ここに三項演算子で文字を切り替える処理を書く */}
          {show ? '閉じる' : '詳細を見る'}
        </button>

        {/* ③ show が true のときだけ追加情報を表示する */}
        { show && (
          <div className="mt-4">
            <p>年齢: 30歳</p>
            <p>職業: ソフトウェアエンジニア</p>
          </div>
        ) }
      </div>
    </div>
  );
}

export default function App() {
  return <ProfileCard />;
}
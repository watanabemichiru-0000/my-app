import { useState } from 'react';

function LikeButton() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '20px' }}> 
      <button onClick={() => setCount(count + 1)}
        className="bg-blue-500 text-white p-2 rounded">
        いいね！ {count}
      </button>
    </div>
  );
}

export default function App() {
  return <LikeButton />;
} 
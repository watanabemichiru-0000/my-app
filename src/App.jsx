const UserCard = (props) => {
  return (
    <div>
      <p>名前：{props.name}</p>
      <p>年齢：{props.age}歳</p>
    </div>
  );
};

const App = () => {
  const userName = "山田";

  return (
    <>
      <h1>こんにちは、{userName}さん！</h1>
      <UserCard name="佐藤" age={25} />
    </>
  );
};

export default App;
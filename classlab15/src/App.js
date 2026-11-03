import './App.css';
import imgbasketball from './images/basketball.jpg'
function App() {
  const username = "user123"
  return (
    <div className="App">
      <h1 style={{color: "darkblue", textAlign: "center"}}>khalil harriott</h1>
      <h2>welcome to react JS</h2>
      <p>embedded variable</p>
      <p>{username} user has id number {10+5}</p>
      <figure>
        <img src={imgbasketball}/>
      </figure>
    </div>
  );
}

export default App;

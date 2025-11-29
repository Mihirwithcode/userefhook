import { useRef } from 'react';
import './App.css';

function App() {
  let change = useRef(null);

  function btn1() {}

  function btn2() {
    change.current.style.background = 'green';
  }

  return (
    <div>
      <button ref={change} onClick={btn1}>
        BTN 1
      </button>
      <br />
      <br />
      <button onClick={btn2}>BTN 2</button>
    </div>
  );
}

export default App;

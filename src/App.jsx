import Counter from './Counter';
import Batsman from './Batsman';
import './App.css'

function App() {
// normal function
  function handleClick(){
    alert('Iam clicked.!!')
  }

  //arrow function
  const handleClick3 = () => {
    alert('clicked 3!!!')
  }

  //another way with parametter

  const handleAdd5 = (num) =>{
    const newNum = num+5;
    alert(newNum);
  }

  return (
    <> 
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
    


      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick3}>Click Me3</button>
      
      {/* //another way of arrow function  */}

       <button onClick={() => alert('click 4!!!')}>Click Me4</button>

       {/* using parametter with num */}
       <button onClick={() => handleAdd5(10)}>Click Me5</button>

    </>
  )
}

export default App

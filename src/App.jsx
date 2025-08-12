import './App.css'
import Card from './components/Card/Card';
import { concerts } from './data/concerts.';
import { useState } from 'react';

console.log(concerts);

function App() {

  const [CardChoosen, setCardChoosen] = useState([]);
    console.log(CardChoosen);

    const handleClick = ( name , price ) => {
    const newList = [...CardChoosen];
    newList.push({ name, price });
    setCardChoosen(newList);
    }
  return (
    <>
    {concerts.map(concert => 
    <Card add={handleClick} title={concert.name} price={concert.price}/>)}

    <div>
      <h1>Buy concerts</h1>
      
        {CardChoosen.map((item, index) => (
          <div key={index}>
            <p>{item.name} - {item.price}</p>
          </div>
          ))}
    </div>
    </>
  )
}

export default App

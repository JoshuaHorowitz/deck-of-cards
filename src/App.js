import { useEffect } from 'react';
import './App.css';
import { useSelector, useDispatch } from 'react-redux';
import { draw, set, shuffle, sort } from './actions/CardSlice';
import { Button } from '@mui/material';
import Card from './components/Cards/Card';

function App() {
  //52 Cards
  const dispatch = useDispatch();
  const cards = useSelector(state => state.cards.value);
  const drawnCard = useSelector(state => state.cards.currentDraw);

  useEffect(() => {
    //On initial render, build the deck
    dispatch(set());
  }, []);

  return (
    <div className="main-container">
      <div className="top">
        <div className="deck-container">
          {cards.map(card => {
                return <Card key={card.value + ':' + card.suit } valueString={card.value} suitString={card.suit}/>
            })}
        </div>
      </div>
      <div className="bottom">
        <div className="action-container">
          <div className="buttons">
            <Button variant="outlined" onClick={ () => { dispatch(shuffle(cards))} }>Shuffle</Button>
            <Button variant="outlined" onClick={ () => { dispatch(draw(cards)) } }>Draw</Button>
            <Button variant="outlined" onClick={ () => { dispatch(sort(cards)) } }>Sort</Button>
            <Button variant="outlined" onClick={ () => { dispatch(set())} }>Reset</Button>
          </div>
        </div>
        <div className="card-view-container">
          <div className="card-view-title">Currently Drawn Card:</div>
          {
            drawnCard ? 
          <div className="drawn-card-container"><Card key={'draw-' + drawnCard.suit + ':' + drawnCard.value} suitString={drawnCard.suit} valueString={drawnCard.value} /></div> : <></>
          }
        </div>
      </div>
    </div>
  );
}

export default App;

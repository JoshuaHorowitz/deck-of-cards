import { useEffect, useState } from 'react';
import './Card.css';
import { useDispatch } from 'react-redux';
import { draw } from '../../actions/CardSlice';

function Card({valueString = null, suitString = null}) {
    const [suit, setSuit] = useState(suitString);
    const [value, setValue] = useState(valueString);
    const dispatch = useDispatch();
    
    useEffect(() => {
        switch(suitString) {
            case 'diamonds':
                setSuit('♦️');
            break;
            case 'spades':
                setSuit('♠️');
            break;
            case 'clubs':
                setSuit('♣️');
            break;
            default:
                setSuit('♥️');
        }

        switch(valueString) {
                 case 'J':
                setValue('Jack');
            break;
            case 'Q':
                setValue('Queen');
            break;
            case 'K':
                setValue('King');
            break;
            default:
                setValue(valueString);
        }
    }, []);

    return (
        <div className="card-container" onClick={() => {
            dispatch(draw({value: valueString, suit: suitString}));
        }}>
            <div className='value'>{value}</div>
            <div className='suit'>{suit}</div>
        </div>
    )
}

export default Card;
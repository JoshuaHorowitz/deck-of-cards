import { createSlice } from "@reduxjs/toolkit";
import { buildDeck, drawRandom, drawSpecific, shuffleDeck, sortCards } from "./CardActions";
import { cloneDeep } from "lodash";

export const cardSlice = createSlice({
    name: 'cards',
    initialState: {
        value: [],
        currentDraw: null,
    },
    reducers: {
        set: (state) => {
            let deck = buildDeck();
            state.value = deck;
            state.currentDraw = null;
        },
        shuffle: (state, action) => {
            let deck = shuffleDeck(action.payload);
            state.value = deck;
        },
        draw: (state, action) => {
            let tempDeck = cloneDeep(state.value);
            if(Array.isArray(action.payload)) {
                //Is draw on random card
                const { deck, drawnCard } = drawRandom(tempDeck);
                state.value = deck;
                state.currentDraw = drawnCard;
            } else {
                //Is draw on specific card
                const { deck, drawnCard } = drawSpecific(tempDeck, action.payload);
                state.value = deck;
                state.currentDraw = drawnCard;
            }
        },
        sort: (state, action) => {
            state.value = sortCards(action.payload);
        }
    }
});

export const { set, shuffle, draw, sort } = cardSlice.actions;

export default cardSlice.reducer;
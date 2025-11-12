import { configureStore } from "@reduxjs/toolkit";
import cardReducer from "./actions/CardSlice";

export default configureStore({
    reducer: {
        cards: cardReducer
    },
});
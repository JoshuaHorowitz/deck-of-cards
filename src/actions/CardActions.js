import { cloneDeep } from "lodash";

export function buildDeck() {
    //Build default deck
    let tempCards = [];
    const values = [2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K', 'A'];
    const suits = ['hearts', 'spades', 'clubs', 'diamonds'];
    values.forEach(value => {
        suits.forEach(suit => {
            tempCards.push({ value: value, suit: suit });
        });
    });

    return tempCards;
}

export function drawRandom(deck) {
    //Draw random card
    let clonedDeck = cloneDeep(deck);
    const randomNum = Math.floor(Math.random() * clonedDeck.length);
    const drawnCard = clonedDeck.splice(randomNum, 1);
    return { deck: clonedDeck, drawnCard: drawnCard[0] };
}

export function drawSpecific(deck, selectedCard) {
    //Draw specific chosen card
    let clonedDeck = cloneDeep(deck);
    let selectedIndex;
    clonedDeck.forEach((card, index) => {
        if(card.suit === selectedCard.suit && card.value === selectedCard.value) {
            selectedIndex = index;
        }
    });
    if(selectedIndex || selectedIndex === 0) {
        const drawnCard = clonedDeck.splice(selectedIndex, 1);
        return { deck: clonedDeck, drawnCard: drawnCard[0] };
    }
    return { deck: clonedDeck, drawnCard: selectedCard };
}

export function sortCards(unsortedDeck) {
    //Sorts current deck of cards
    let clonedDeck = cloneDeep(unsortedDeck);
    let tempDeck = buildDeck();
    let sortedDeck = tempDeck.filter(card => {
        let useCard = false;
        for(let i = 0; i < clonedDeck.length; i++) {
            if(card.suit === clonedDeck[i].suit && card.value === clonedDeck[i].value) {
                useCard = true;
            }
        }
        return useCard;
    });
    return sortedDeck;
}

export function shuffleDeck(deck) {
    //Shuffles current deck of cards
    let clonedDeck = cloneDeep(deck);
    for (let i = clonedDeck.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = clonedDeck[j];
        clonedDeck[j] = clonedDeck[i]
        clonedDeck[i] = temp;
    }
    return clonedDeck;
}
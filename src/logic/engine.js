export const SUITS = ['♠', '♣', '♥', '♦'];
export const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export const createDeck = (numDecks = 6) => {
  const deck = [];
  for (let i = 0; i < numDecks; i++) {
    for (const suit of SUITS) {
      for (const value of VALUES) {
        deck.push({ suit, value, color: (suit === '♥' || suit === '♦') ? 'red' : 'black' });
      }
    }
  }
  return shuffle(deck);
};

export const shuffle = (deck) => {
  const newDeck = [...deck];
  for (let i = newDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
  }
  return newDeck;
};

export const getCardValue = (card) => {
  if (['J', 'Q', 'K'].includes(card.value)) return 10;
  if (card.value === 'A') return 11;
  return parseInt(card.value);
};

export const calculateScore = (hand) => {
  let score = hand.reduce((sum, card) => sum + getCardValue(card), 0);
  let aces = hand.filter(card => card.value === 'A').length;

  while (score > 21 && aces > 0) {
    score -= 10;
    aces -= 1;
  }
  return score;
};

export const isBust = (hand) => calculateScore(hand) > 21;
export const isBlackjack = (hand) => hand.length === 2 && calculateScore(hand) === 21;

export const dealerPlay = (currentDeck, dealerHand) => {
  let deck = [...currentDeck];
  let hand = [...dealerHand];
  
  // Dealer hits on soft 17 (standard rule for this version)
  while (calculateScore(hand) < 17) {
    hand.push(deck.pop());
  }
  
  return { hand, deck };
};

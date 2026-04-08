export type Suit = "Spade" | "Heart" | "Club" | "Diamond";
export type Rank = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | "J" | "Q" | "K" | "A";

type Card = {
  rank: Rank;
  suit: Suit;
};
type Deck = {
  cards: Card[];
};

export { Card, Deck };

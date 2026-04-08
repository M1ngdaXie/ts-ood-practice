import { Card, Rank, Suit } from "./cards";

export class Deck {
  private cards: Card[] = [];

  constructor() {
    this.init();
  }


  private init() {
    const suits: Suit[] = ["Spade", "Heart", "Club", "Diamond"];


    const allRanks: Rank[] = [
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      "J",
      "Q",
      "K",
      "A",
    ];

    for (const s of suits) {
      for (const r of allRanks) {
        this.cards.push({ suit: s, rank: r });
      }
    }
  }

  shuffle() {
    // Fisher-Yates 洗牌算法
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  public draw(): Card {
    return this.cards.pop()!;
  }
}

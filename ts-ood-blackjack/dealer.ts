import { Hand } from "./hand";

class Dealer extends Hand {
  private hand: Hand;
  constructor() {
    super();
    this.hand = new Hand();
  }
  // dealer.ts

  getVisibleCardEmoji(): string {
    const suitEmojis: Record<string, string> = {
      Spade: "♠️",
      Heart: "♥️",
      Club: "♣️",
      Diamond: "♦️",
    };

    const firstCard = this.currentCards[0];
    if (!firstCard) return "";

    // 第一张明牌 + 隐藏牌占位符
    return `${suitEmojis[firstCard.suit]}${firstCard.rank}  [?❓]`;
  }
}
export { Dealer };

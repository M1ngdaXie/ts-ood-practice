import { Card } from "./cards";

interface Ihand {
  calculateScores(cards: Card[]): number;
}
class Hand implements Ihand {
  public currentCards: Card[] = [];
  calculateScores(): number {
    let score = 0;
    let aceCount = 0;

    for (const card of this.currentCards) {
      if (typeof card.rank === "number") {
        // 此时 rank 只可能是 2-10
        score += card.rank;
      } else if (card.rank === "A") {
        score += 11;
        aceCount++;
      } else {
        // 此时 rank 只能是 "J", "Q", "K"
        score += 10;
      }
    }

    // 必须要有的 Ace 降级逻辑
    while (score > 21 && aceCount > 0) {
      score -= 10;
      aceCount--;
    }
    return score;
  }
  public hit(cards: Card): void {
    this.currentCards.push(cards);
  }
  public reset(): void {
    this.currentCards = [];
  }
  public isBust(): boolean {
    return this.calculateScores() > 21;
  }
  // hand.ts

  getHandString(): string {
    // 定义花色到 Emoji 的映射
    const suitEmojis: Record<string, string> = {
      Spade: "♠️",
      Heart: "♥️",
      Club: "♣️",
      Diamond: "♦️",
    };

    // 遍历当前手牌，将花色转为 Emoji，将 Rank 转为字符串
    return this.currentCards
      .map((card) => `${suitEmojis[card.suit]}${card.rank}`)
      .join("  "); // 用空格隔开，看起来更清晰
  }
}

export { Hand };

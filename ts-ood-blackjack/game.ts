import { Dealer } from "./dealer";
import { Deck } from "./deck";
import { Player } from "./player";

class Game {
  private player: Player;
  private dealer: Dealer;
  private deck: Deck;

  constructor() {
    this.player = new Player();
    this.dealer = new Dealer();
    this.deck = new Deck();
  }

  /**
   * 核心游戏流程
   */
  async start() {
    console.log("--- 🎴 游戏开始：正在洗牌并准备发牌 ---");
    this.deck.shuffle();

    // 1. 初始发牌：各发两张
    this.player.hit(this.deck.draw());
    this.dealer.hit(this.deck.draw());
    this.player.hit(this.deck.draw());
    this.dealer.hit(this.deck.draw());

    // 打印初始状态（庄家第一张明牌，第二张隐藏）
    console.log(`\n👤 玩家手牌: [ ${this.player.getHandString()} ]`);
    console.log(`Player Score: ${this.player.calculateScores()}`);
    console.log(`🤖 庄家明牌: [ ${this.dealer.getVisibleCardEmoji()} ]`);

    // 2. 玩家回合
    console.log("\n--- 👤 玩家决策回合 ---");
    let response = this.player.getPlayerResponse(); // 假设这是获取 'hit' | 'stand'

    while (!this.player.isBust() && response !== "stand") {
      const newCard = this.deck.draw();
      this.player.hit(newCard);

      console.log(`玩家 Hit -> 抽到了: ${this.getCardEmoji(newCard)}`);
      console.log(`当前手牌: [ ${this.player.getHandString()} ]`);
      console.log(`当前得分: ${this.player.calculateScores()}`);

      if (this.player.isBust()) {
        console.log("💥 Player Busted! 玩家爆牌，庄家获胜。");
        return; // 玩家爆牌，游戏直接结束
      }

      response = this.player.getPlayerResponse();
    }

    if (response === "stand") {
      console.log(`玩家选择 Stand，最终点数: ${this.player.calculateScores()}`);
    }

    // 3. 庄家回合
    console.log("\n--- 🤖 庄家行动回合 ---");
    console.log(`庄家亮牌: [ ${this.dealer.getHandString()} ]`);
    console.log(`庄家初始点数: ${this.dealer.calculateScores()}`);

    while (this.dealer.calculateScores() < 17) {
      console.log("庄家点数小于17，强制补牌...");
      const newCard = this.deck.draw();
      this.dealer.hit(newCard);
      console.log(`庄家 Hit -> 抽到了: ${this.getCardEmoji(newCard)}`);
      console.log(`庄家当前手牌: [ ${this.dealer.getHandString()} ]`);
    }

    // 4. 判定胜负
    this.determineWinner();
  }

  /**
   * 胜负判定逻辑
   */
  private determineWinner() {
    const pScore = this.player.calculateScores();
    const dScore = this.dealer.calculateScores();

    console.log("\n========================");
    console.log("🏆 最终结算");
    console.log(`玩家总分: ${pScore}`);
    console.log(`庄家总分: ${dScore}`);
    console.log("========================");

    if (dScore > 21) {
      console.log("🎊 庄家爆牌！玩家赢了！");
    } else if (pScore > dScore) {
      console.log("✅ 玩家点数更高，恭喜获胜！");
    } else if (pScore < dScore) {
      console.log("❌ 庄家点数更高，庄家获胜。");
    } else {
      console.log("🤝 平局 (Push)，筹码退回。");
    }
    console.log("========================\n");
  }

  /**
   * 一个简单的辅助方法，用于在 Game 类里快速格式化单张牌
   */
  private getCardEmoji(card: any): string {
    const suitEmojis: Record<string, string> = {
      Spade: "♠️",
      Heart: "♥️",
      Club: "♣️",
      Diamond: "♦️",
    };
    return `${suitEmojis[card.suit]}${card.rank}`;
  }
}

export { Game };

interface PaymentStrategy {
  pay(amount: number): void;
}

class WeChatPayStrategy implements PaymentStrategy {
  constructor(private openId: string) {}

  pay(amount: number): void {
    console.log(`微信支付 ${amount} 元，OpenID: ${this.openId}`);
  }
}

class ApplePayStrategy implements PaymentStrategy {
  constructor(private deviceToken: string) {}

  pay(amount: number): void {
    const fee = amount * 0.01; // Apple 收 1% 手续费
    console.log(
      `Apple Pay 支付 ${amount} 元，手续费 ${fee}，Token: ${this.deviceToken}`,
    );
  }
}
class GooglePay implements PaymentStrategy {
  constructor(private googleAccountId: string) {}
    
  pay(amount: number): void {
    const discount = Math.floor(amount / 100) * 5;
    console.log(
      `Google Pay 支付 ${amount} 元, Token: ${this.googleAccountId} 你省了 ${discount}块钱 \n`,
      "现在正进行满每满100减5的活动",
    );
  }
}


class PaymentContext {
  private strategy: PaymentStrategy;

  constructor(strategy: PaymentStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: PaymentStrategy): void {
    this.strategy = strategy;
  }

  checkout(amount: number): void {
    this.strategy.pay(amount);
  }
}

const ctx = new PaymentContext(new WeChatPayStrategy("we1515351531"));
ctx.checkout(1000)
ctx.setStrategy(new ApplePayStrategy("sk-qweojrqrohhroq"))
ctx.checkout(1000)
ctx.setStrategy(new GooglePay("go-124241515"))
ctx.checkout(200)
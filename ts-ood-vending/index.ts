type Product = {
  name: string;
  price: number;
};

interface VendingMachineState {
  insertCoin(): void;
  ejectCoin(): void;

  pressButton(product: Product): void;
  dispense(): void;
}
// class VendingMachine implements VendingMachineState {}
class VendingMachine {
  // 核心：当前状态（设为私有，保护内部逻辑）
  private currentState: VendingMachineState;

  // 预先创建好所有的状态实例，避免重复 new 对象
  // 这里我们需要先定义好这些类，现在可以先注释掉
  public idleState: VendingMachineState;
  public hasCoinState: VendingMachineState;
  public SoldState: VendingMachineState;
  public SoldOutState:VendingMachineState;

  private inventory: number = 1;

  constructor() {
    this.idleState = new IdleState(this);
    this.currentState = this.idleState;
    this.hasCoinState = new hasCoinState(this);
    this.SoldState = new SoldState(this);
    this.SoldOutState = new SoldOutState(this);
  }
  public pressButton(product: Product): void {
    // 转发给当前状态
    this.currentState.pressButton(product);

    // 💡 这是一个关键点：
    // 如果按下按钮后，状态变成了 SoldState（出货状态），
    // 机器应该自动触发 dispense() 动作。
    if (this.currentState === this.SoldState) {
      this.currentState.dispense();
    }
  }
  public getCurrentState(){
    return this.currentState;
  }
  // 外部调用的接口
  public insertCoin(): void {
    this.currentState.insertCoin();
  }

  // 关键：提供给“状态类”切换机器状态的权限
  public setState(state: VendingMachineState): void {
    this.currentState = state;
  }

  // 业务逻辑：真正掉落商品的方法
  public releaseProduct(): void {
    if (this.inventory > 0) {
      this.inventory--;
      console.log("🧸 恭喜！你获得了一个娃娃！");
    }
    if (this.inventory === 0) {
      console.log("📢 注意：库存已清空，进入售罄模式。");
      this.setState(this.SoldOutState);
    }
  }
  public ejectCoin(){
    this.currentState.ejectCoin();
  }
}
class IdleState implements VendingMachineState {
  // 构造函数传入 machine，让状态有能力控制机器切换状态
  constructor(private machine: VendingMachine) {}

  insertCoin(): void {
    console.log("🪙 投入硬币成功！");
    // 关键：告诉机器，现在你的状态该变成“已投币”了
    this.machine.setState(this.machine.hasCoinState);
  }
  
  ejectCoin(): void {
    console.log("❌ 还没投币呢，退不了。");
  }

  pressButton(product: Product): void {
    console.log("⚠️ 请先投币。");
  }

  dispense(): void {
    console.log("🚫 请先完成购买流程。");
  }
}
class hasCoinState implements VendingMachineState {
  constructor(private machine: VendingMachine) {}
  insertCoin(): void {
    console.log("请勿多次投币，一次一次来");
  }

  ejectCoin(): void {
    console.log("你已经投币了，无法退款，请完成流程，或者找工作人员");
    this.machine.setState(this.machine.idleState);
  }

  pressButton(product: Product): void {
    console.log("游戏开始！！！");
    console.log("确认选择商品：" + product.name);
    // 💡 关键：手动触发状态切换
    this.machine.setState(this.machine.SoldState);
  }

  dispense(): void {
    console.log("🚫 请先完成购买流程。");
  }
}

class SoldState implements VendingMachineState {
  constructor(private machine: VendingMachine) {}

  insertCoin(): void {
    console.log("出货中请勿打扰我");
  }
  ejectCoin(): void {
    console.log("出货中，无法退回");
  }

  pressButton(product: Product): void {
    console.log("就快好了，下一轮马上开始");
  }

  dispense(): void {
    this.machine.releaseProduct();
    if (this.machine.getCurrentState() !== this.machine.SoldOutState) {
      this.machine.setState(this.machine.idleState);
    }
  }
}
class SoldOutState implements VendingMachineState {
  constructor(private machine: VendingMachine) {}

  insertCoin(): void {
    console.log("没货了，滚");
  }
  ejectCoin(): void {
    console.log("没货了，你退什么？");
  }

  pressButton(product: Product): void {
    console.log("滚");
  }

  dispense(): void {
    console.log("没货了，滚蛋");
  }
}


const machine = new VendingMachine();
const toy: Product = { name: "娃娃", price: 10 };

console.log("--- 第一轮：正常流程 ---");
machine.insertCoin(); // 投币
machine.pressButton(toy); // 按下按钮 -> 进入 SoldState -> 自动执行 dispense -> 回到 IdleState

console.log("\n--- 第二轮：异常流程 ---");
machine.pressButton(toy); // 没投币直接按
machine.ejectCoin();   // 没投币退款
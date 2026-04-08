import { Hand } from "./hand";

class Player extends Hand{
  private hand: Hand;
  constructor() {
    super();
    this.hand = new Hand();
  }
  getPlayerResponse() : string | null{
    const response = prompt("Hit or Stand? ");
    return response;
    
  }
}

export { Player };

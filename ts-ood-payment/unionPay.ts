type PaymentDetail = WeChatPay | ApplePay | GooglePay;
type payment = {
  payer: string;
  toWho: string;
  via: PaymentDetail;
};
type WeChatPay = {
  type: "wechat";
  openId: string;
};

type ApplePay = {
  type: "apple";
  deviceToken: string;
};

type GooglePay = {
  type: "google";
  googleAccountId: string;
};

function processPayments(payment: payment) {
  const { via } = payment;

  switch (via.type) {
    case "wechat":
      // 此时输入 via. 会自动提示 openId
      console.log(`正在通过微信支付，OpenID: ${via.openId}`);
      break;
    case "apple":
      // 此时输入 via. 会自动提示 deviceToken
      console.log(`正在通过 Apple Pay 支付，Token: ${via.deviceToken}`);
      break;
    case "google":
      console.log(`正在通过 Google Pay 支付，ID: ${via.googleAccountId}`);
      break;
  }
}

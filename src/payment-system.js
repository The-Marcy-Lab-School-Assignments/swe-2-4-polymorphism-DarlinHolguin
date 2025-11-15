/* eslint-disable max-classes-per-file */

class Payment {
constructor(amount, recipient) {
  this.amount = amount
  this.recipient = recipient
  this.status = `pending`
}

process(){
  this.status = 'completed'
  return `Payment of $${this.amount} to ${this.recipient} completed`
}

getDetail() {
  return `$${this.amount} to ${this.recipient} - Status: ${this.status}`
}
}

class CreditCardPayment extends Payment {
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient)
    this.cardNumber = cardNumber
  }

process(){
  const last4 = this.cardNumber.slice(-4)
   return `Payment of $${this.amount} to ${this.recipient} completed via Credit Card ${this.cardNumber}`
}

}

class PayPalPayment {

}

const processPayments = (payments) => {
  payments.forEach(payment => console.log(payment.getDetail(), payment.process()))

};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};

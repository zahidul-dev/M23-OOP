"use strict";
/**
 * balance
 * pin
 * phone
 * history
 */
// access modifier: public, private, protected
class BankAccount {
    phone;
    balance;
    pin;
    history = [];
    constructor(phone, balance, pin) {
        this.phone = phone;
        this.balance = balance;
        this.pin = pin;
    }
    getBalance(pin) {
        if (this.pin === pin) {
            return this.balance;
        }
        return `pin is wrong!`;
    }
}
const bkashAcc = new BankAccount("64891182", 5000, 120);
console.log(bkashAcc.getBalance(123));

"use strict";
// method---> Tea shop
/**
 * title
 * soldItem
 */
class ChaShop {
    title;
    soldItems = [];
    constructor(title) {
        this.title = title;
    }
    buy(name, price) {
        this.soldItems.push({ name, price });
    }
    totalSold() {
        const total = this.soldItems.reduce((acc, item) => acc + item.price, 0);
        return total;
    }
}
const shop1 = new ChaShop("Tea Shop");
shop1.buy("Tea", 10);
shop1.buy("Cake", 15);
console.log(shop1.totalSold());


/**
 * balance
 * pin
 * phone
 * history
 */

// access modifier: public, private, protected
class BankAccount {
    public phone: string
    private balance: number
    private pin: number
    protected history:any = []

    constructor(phone:string, balance:number, pin:number) {
        this.phone = phone
        this.balance = balance
        this.pin = pin
    }
    
    getBalance (pin:number) {
        if(this.pin === pin) {
            return this.balance
        }

        return `pin is wrong!`
    }
}

const bkashAcc = new BankAccount("64891182", 5000, 123)

console.log(bkashAcc.getBalance(123))
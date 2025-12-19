export class Payment {
    constructor(recipient, details, amount) {
        this.recipient = recipient;
        this.details = details;
        this.amount = amount;
    }
    //if you commnt the format() function it will give error as HasFormatter has a require format function that returns a string
    format() {
        return `${this.recipient} is owes\d $${this.amount} for ${this.details}`;
    }
}
//# sourceMappingURL=Payment.js.map
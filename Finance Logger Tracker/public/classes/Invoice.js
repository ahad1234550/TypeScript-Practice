export class Invoice {
    constructor(client, details, amount) {
        this.client = client;
        this.details = details;
        this.amount = amount;
    }
    //if you commnt the format() function it will give error as HasFormatter has a require format function that returns a string
    format() {
        return `${this.client} owes $${this.amount} for ${this.details}`;
    }
}

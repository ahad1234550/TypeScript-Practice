// Modules exporting also private,public and readonly access modifiers
// export class Invoice {
//     //access modifiers:-
//     //public: can be read write from anywhere
//     //private: can be read write witthin the class
//     //readonly: can only be write once can not rewrite even within the class but can be read from anywhere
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
//# sourceMappingURL=Invoice.js.map
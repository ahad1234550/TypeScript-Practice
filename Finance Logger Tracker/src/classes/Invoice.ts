import { HasFormatter } from "../interfaces/HasFormatter";

export class Invoice implements HasFormatter {
    constructor(
        readonly client: string,
        private details: string,
        public amount: number
    ) {}

    //if you commnt the format() function it will give error as HasFormatter has a require format function that returns a string
    format() {
        return `${this.client} owes $${this.amount} for ${this.details}`;
    }
}

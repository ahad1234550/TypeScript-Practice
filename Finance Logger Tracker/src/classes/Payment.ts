import { HasFormatter } from "../interfaces/HasFormatter";

export class Payment implements HasFormatter {
    constructor(
        readonly recipient: string,
        private details: string,
        public amount: number
    ) {}

    //if you commnt the format() function it will give error as HasFormatter has a require format function that returns a string
    format() {
        return `${this.recipient} is owed $${this.amount} for ${this.details}`;
    }
}
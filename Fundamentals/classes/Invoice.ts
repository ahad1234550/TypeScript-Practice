// Modules exporting also private,public and readonly access modifiers
// export class Invoice {
//     //access modifiers:-
//     //public: can be read write from anywhere
//     //private: can be read write witthin the class
//     //readonly: can only be write once can not rewrite even within the class but can be read from anywhere

//     //we can add access modifiers directly into constructor but then it's important to tell the accesss modifiers type i.e public, private or readonly.
//     constructor(
//         readonly client: string,
//         private details: string,
//         public amount: number
//     ) {}

//     format() {
//         return `${this.client} owes $${this.amount} for ${this.details}`;
//     }
// }










//Interfaces with Classes Lesson

import { HasFormatter } from "../interfaces/HasFormater";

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


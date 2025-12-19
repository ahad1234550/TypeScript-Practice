// Basic of Types Lesson
// let character = 'ahad';

// let age = 30;

// let isBlackBelt = false;

// // character = 10';
// character = 'fahad';

// // age = 'ahad'
// age = 40;

// // isBlackBelt = "ahad"
// isBlackBelt = true

// const circ = (diamater: number) => {
//     return diamater * Math.PI;
// }

// // console.log(circ('hello'));
// console.log(circ(10));







//Objects and Arrays Types Lesson

//Arrays
// let names = ['ahad','fahad','mahad'];

// // names = "ahad";

// names.push('yasir');
// names[0] = "rahat";
// console.log(names);

// // names.push(10)
// // names[1] = 10;

// let numbers = [10,20,30];
// numbers.push(10);
// console.log(numbers)
// // numbers.push("ahad");

// let mixed = ['ahad',10,true,'fahad']
// mixed.push(false)
// mixed.push(20)
// mixed[2]= "yasie"
// console.log(mixed)

// //Objects
// let person = {
//     name: 'Ahad',
//     belt: 'black',
//     age: 30
// }

// person.age = 40;
// person.name = "fahad"
// console.log(person)

// // person.age = "ahad"
// // person.skills = ['write','cricket']

// person = {
//     name: "Yasir",
//     age: 40,
//     belt:"white"
// }
// console.log(person)

// // person = {
// //     name: "Yasir",
// //     age: "rahat",
// //     belt: true
// // }

// // person = {
// //     name: "Yasir",
// //     age: "rahat",
// //     belt: true,
// //     skills: ['write','cricket']
// // }






// //Explicit Types Lesson
// let character: string;
// let age: number;
// let isLogged: boolean;

// // age = "ahad"
// age = 30;

// // isLogged = 40;
// isLogged = true;

// //arrays
// // let person : string[];

// // person.push("Ahad");

// let person : string[] = []; //already initializing empty array, it's better to initialize empty array

// person.push("Ahad");

// person = ['Ahad', 'Fahad'];

// //union types
// let mixed: (string|number|boolean)[] = [];
// mixed.push("AHad");
// mixed.push(false);
// mixed.push(20);
// mixed.push(10);
// mixed[2]= "yasir"
// console.log(mixed);

// let uid:string|number;
// uid = "Ahad";
// uid = 123;
// // uid = true

// //objects
// let personOne:object;
// personOne = {
//     name: "Ahad",
//     age: 10
// }

// let personTwo: {
//     name: string,
//     age: number,
//     beltColor: string
// };
// // personTwo = {}

// personTwo = {
//     name: "Ahad",
//     age: 10,
//     beltColor: "black"
// }








// //Dynamic Type (any) Lesson
// let age : any = 25;
// age = true;
// age = "Ahad";
// age = 20;

// let mixed: (any)[] = [];
// mixed.push("AHad");
// mixed.push(false);
// mixed.push(20);
// mixed.push(10);
// mixed[2]= "yasir"
// console.log(mixed);


// let person:{
//     name: any,
//     age: any
// };
// person = {
//     name: "Ahad",
//     age: 10
// }

// person.name = 20;
// person.age = "fahad"
// console.log(person)








//Function Lesson
// let greet: Function;

// greet = () => {
//     console.log("Ahad")
// }

// const add = (a: number, b: number, c: number | string = 10) => {
//     console.log(a+b);
//     console.log(c);
// }

// add(5,10 ,"Ahad");

// const minus = (a: number, b:number): number => { //here :number after (a: number, b:number) is used to define type of return but it is not compulsory js already find its return type
//     return a+b;
// }

// let result = minus(10,7);








//type aliases Lesson

// const logDetails = (uid: string|number, item: string) => {
//     console.log(`${item} has a uid of ${uid}`);
// }

// const greet = (user: {name: string, uid: string|number}) => {
//     console.log(`${user.name} of uid ${user.uid} say hello`);
// }

// //instead of typing string|number again and again we will use type aliase

// type StrOrNum = string|number;
// type objNameUid = {name: string, uid: StrOrNum};


// const logDetailing = (uid: StrOrNum, item: string) => {
//     console.log(`${item} has a uid of ${uid}`);
// }

// const greeting = (user: objNameUid) => {
//     console.log(`${user.name} of uid ${user.uid} say hello`);
// }









//Function Signature Lesson

// // let greet: Function;
// let greet: (a:string, b:string) => void;

// greet = (name:string, greeting:string) => {
//     console.log(`${name} say ${greeting}`);
// }


// let calc: (a:number, b:number, c:string) => number;

// calc = (numOne: number, numTwo: number, action:string) => {
//     if(action ==='add'){
//         return numOne + numTwo;
//     }
//     else{
//         return numOne - numTwo;
//     }
// }

// let logDetails: (obj:{name:string, age:number}) => void;
// type personType = {name:string, age: number}
// logDetails = (person: personType) => {
//     console.log(`${person.name} is ${person.age} years old`);
// }








//DOM and Type Casting Lesson

// const anchor = document.querySelector('a');
// console.log(anchor.href)

// const anchorrrr = document.querySelector('a');
// console.log(anchorrrr?.href)


// const anchorr = document.querySelector('a');
// if(anchorr){
//     console.log(anchorr.href)
// }


// // const form = document.querySelector('form')!; // hover on form it will give HTMLFormElement means typescript know by the selecltion what it is selecting

// // const form = document.querySelector('.new-item-form'); //when giving class it does not know what it is selecting but by using as we can tell what it is selecting
// const form = document.querySelector('.new-item-form') as HTMLFormElement;
// console.log(form.children);

// const type = document.querySelector('#type') as HTMLSelectElement; ////when giving id it does not know what it is selecting but by using as we can tell what it is selecting
// const tofrom = document.querySelector('#tofrom') as HTMLInputElement;
// const details = document.querySelector('#details') as HTMLInputElement;
// const amount = document.querySelector('#amount') as HTMLInputElement;

// form?.addEventListener('submit', (e: Event) => {
//     e.preventDefault();
//     console.log(
//         type.value,
//         tofrom.value,
//         details.value,
//         amount.valueAsNumber //ValueAsNumber will give the value as number by default it gives in string  
//     )
// })








// Classes Lesson

// class Invoice {
//     //access modifiers:-
//     //public: can be read write from anywhere
//     //private: can be read write witthin the class
//     //readonly: can only be write once can not rewrite even within the class but can be read from anywhere

//     // private client: string;
//     client: string;
//     details: string;
//     amount: number;

//     constructor(c:string, d:string, a:number){
//         this.client = c;
//         this.details = d;
//         this.amount = a;
//     }

//     format(){
//         return `${this.client} owes $${this.amount} for ${this.details}`;
//     }
// }

// const InvoiceOne = new Invoice('Ahad','work on my website',205);
// console.log(InvoiceOne.format());

// const InvoiceTwo = new Invoice('Fahad','work on his website',20);
// console.log(InvoiceTwo.format());

// console.log(InvoiceOne,InvoiceTwo);

// const invoices : Invoice[] = [];
// invoices.push(InvoiceOne);
// invoices.push(InvoiceTwo);

// console.log(invoices);

// // if variables are public then it can be change outside
// // InvoiceOne.client = "Yasir";
// // InvoiceOne.amount = 500;

// // InvoiceOne.client = "tahir";
// // InvoiceOne.amount = 5000;

// // console.log(invoices);










// Modules exporting also private,public and readonly access modifiers Lesson
// import { Invoice } from './classes/Invoice.js';

// const InvoiceOne = new Invoice('Ahad', 'work on my website', 205);

// const InvoiceTwo = new Invoice('Fahad', 'work on his website', 20);

// const invoices: Invoice[] = [];
// invoices.push(InvoiceOne);
// invoices.push(InvoiceTwo);

// invoices.forEach(inv => {
//     //as details is private we cannot read outside the class
//     console.log(inv.client, inv.amount, inv.format());
// })









// Interfaces Lesson
// interface IsPerson {
//     name: string;
//     age: number;
//     speak(a: string): void;
//     spend(a: number): number;
// }

// const me: IsPerson = {
//     name: 'Ahad',
//     age: 30,
//     speak(text: string): void {
//         console.log(text);
//     },
//     spend(amount: number): number {
//         console.log('I spent ', amount);
//         return amount;
//     }
// };

// console.log(me);

// const greetPerson = (person: IsPerson) => {
//     console.log('hello ', person.name);
// }

// greetPerson(me);













//Interfaces with Classes Lesson
// import { Invoice } from "./classes/Invoice.js";
// import { Payment } from "./classes/Payment.js";
// import { HasFormatter } from "./interfaces/HasFormater.js";

// let docOne: HasFormatter;
// let docTwo: HasFormatter;

// docOne = new Invoice('Ahad', ' web work', 20);
// docTwo = new Payment('Fahad', ' copy write work', 10);

// let docs: HasFormatter[] = [];
// docs.push(docOne);
// docs.push(docTwo);

// console.log(docs);














// Generics Lesson
// const addUID = (obj: object) => {
//     let uid = Math.floor(Math.random() *100);
//     return {...obj,uid}
// }

// let docOne = addUID({name: 'Ahad', age:40 })

// console.log(docOne);

// // console.log(docOne.name);
// // console.log(docOne.age);
// // console.log(docOne.uid);

// //before we were not able to catch objects element but now we can using <T> we can use anything instead of T as well 
// const addUIDD = <T>(obj: T) => {
//     let uid = Math.floor(Math.random() * 100);
//     return {...obj,uid};
// }

// let docTwo = addUIDD({name:"Ahad", age: 10});
// console.log(docTwo);
// console.log(docTwo.name);
// //you can see here we are also able to give string as we have not make it strict to objexgt although we are able to catch the object elements
// let docTw = addUIDD('Ahad');


// // now through using extends we are able to just pass objects to this function and can also get object elements easily as before
// const addUIDDD = <T extends object>(obj: T) => {
//     let uid = Math.floor(Math.random() * 100);
//     return {...obj,uid};
// }

// let docThree = addUIDD({name:"Ahad", age: 10});
// console.log(docThree);
// console.log(docThree.name);

// //here you will get error as it is not passing object
// // let docThre = addUIDDD("ahad");


// // we can also strict by giving the object elements so that, that element should must pass and also other elements can be pass too.
// const addUIDDDD = <T extends {name: string}>(obj: T) => {
//     let uid = Math.floor(Math.random() * 100);
//     return {...obj,uid};
// }

// let docFour = addUIDDDD({name:'Ahad',age:50});
// console.log(docFour);
// console.log(docFour.name);
// console.log(docFour.age);

// //we are unable to pass object which do not include element that dedfined in function means name element
// // let docFo = addUIDD({age: 10});

// //With Interface

// interface Resource {
//     uid: number;
//     resourceName: string;
//     data: object;
// }

// const person: Resource = {
//     uid: 1,
//     resourceName: 'ahad',
//     data: {skills:'programmer',hobby:'cricket'}
// }


// interface Resourcee<T> {
//     uid: number;
//     resourceName: string;
//     data: T;
// }

// const personn: Resourcee<string> = {
//     uid: 1,
//     resourceName: 'ahad',
//     data: "He is a boy "
// }

// // const personnn: Resourcee<string> = {
// //     uid: 1,
// //     resourceName: 'ahad',
// //     data: {skills:'programmer',hobby:'cricket'}
// // }

// const per: Resourcee<string[]> = {
//     uid: 2,
//     resourceName: "fahad",
//     data: ['bread','milk']
// }












// ENUMS Lesson
enum ResourceType { BOOK, AUTHOR , FILM, DIRECTOR}

interface Resource<T> {
    uid: number;
    resourceType: ResourceType;
    data: T;
}

//now as we give ResoureType to resourceType element, we can easilt select any of the type from ReourceType enums and it will auto give its index to resourceType (check in console) means not need to write 0 for Book, 1 for Author etc.

const docOne : Resource<object> = {
    uid: 1,
    resourceType: ResourceType.BOOK,
    data: {name: "Ahad", age:10}
}
const docOnee : Resource<object> = {
    uid: 1,
    resourceType: ResourceType.DIRECTOR,
    data: {name: "Ahad", age:10}
}
const docOneee : Resource<object> = {
    uid: 1,
    resourceType: ResourceType.BOOK,
    data: {name: "Ahad", age:10}
}
const docOneeee : Resource<object> = {
    uid: 1,
    resourceType: ResourceType.FILM,
    data: {name: "Ahad", age:10}
}

console.log(docOne,docOnee,docOneee,docOneeee)
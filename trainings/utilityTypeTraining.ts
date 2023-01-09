export interface Assignment {
    studentId: string;
    title: string;
    grade: number;
    verified?: boolean;
}

export function updateAssignment ( assign: Assignment, propsToUpdate: Partial<Assignment> ): Assignment{
    return { ...assign, ...propsToUpdate }
}

const assign1: Assignment = {
    studentId: 'cawdkjk235',
    title: "Final project",
    grade: 0
}

export function runUpdateAssignment(){
   console.log( updateAssignment(assign1,{grade: 95}) );   
}

export interface IPerson{
    firstName: string;
    lastName: string;
}
// Partial нь тухайн type - ийн бүх property - г optional болгоно
export let firstPerson: Partial<IPerson> = {
    firstName: "john"
}
export interface ICountry{
    name:string;
    ethnicity?: string;
}
//Required нь optional property - уудыг required болгоно
let russia: Required<ICountry> = {
    name: "Russian Federation",
    ethnicity: "slavians"
}

type User ={
    firstName:string,
    lastName: string,
    age?:number,
    lastActive?: number
};
// Record нь тухайн өгөгдөлд key, value - аар нь type өгнө
const myData:Record<string, User> = {
    "123-123-123" : { firstName: "John", lastName: "Doe" },
    "124-124-124" : { firstName: "Sarah", lastName: "Doe" },
    "125-125-125" : { firstName: "Jane", lastName: "Smith" }
}

let firstUser :Readonly<User> = {
    firstName: "John",
    lastName: "Doe"
}
//firstUser.firstName = 'doesnt changed Readonly type'

type Country = "uk" | "france" | "india";
const recordData:Record<Country, User> = {
    "uk" : { firstName: "John", lastName: "Doe" },
    "france" : { firstName: "Sarah", lastName: "Doe" },
    "india" : { firstName: "Jane", lastName: "Smith" }
}


let extractCountry: Extract<Country, "france"> = "france";
let excludeCountry: Exclude<Country, "france"> = "india";

// Omit нь тухайн property - г type - аас хасна
type UserNameOnly = Omit<User, "age"| "lastActive">;
let omittedValue : UserNameOnly = {
    firstName: "Sarah",
    lastName: "Connor"
};

// Pick нь тухайн type - аас property - ийг сонгож шинэ type үүсгэнэ
type Username = Pick<User, "firstName"| "lastActive">;
let username : Username = {
    firstName: "Jenny",
    lastActive: -11855412
}

function myFunction ( a:string, b:string, c:number ) {
    return a + b;
}
// Parameters нь тухайн функцын параметрүүдийн type - ийг авна
type myType = Parameters<typeof myFunction>;
let arr: myType =['hello','world',1];  
type specificType = Parameters<typeof myFunction>[2]
let specific:specificType = 3;

myFunction(...arr);


type exType = string | number | null | undefined;
//NonNullable нь тухайн type - аас бүх null, undefined type - ийг хасна
type noNulls = NonNullable<exType>;
let myEx:noNulls = "this is my ex";


function sendData( a:number, b:number ){
    return {
        a: `${a}`,
        b: `${b}`
    }
}
//ReturnType нь тухайн функцын буцааж буй утгуудын төрлийг авна
type Data = ReturnType<typeof sendData>;
let data :Data = {
    a: "буцах утга нь string",
    b: "буцах утга нь string"
}

function printPerson(person:IPerson, property: keyof IPerson){
     console.log(`Printing person property ${property}: "${person[property]}"`);
}
let person = {
    firstName: "Max",
    lastName: "the Mad"
    };
printPerson(person, "lastName"); // prints "the Mad"
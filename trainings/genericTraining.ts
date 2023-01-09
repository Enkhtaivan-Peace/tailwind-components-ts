// <T> нь тухайн Type -ийг динамикаар тодорхойлж ашиглахыг зөвшөөрнө
export function identity<T>(value: T):T{
    return value;
}

interface IData{
    name: string;
    title:string
}

identity<number>(1);
identity<string>('hello');
identity<IData>({ name:"john", title:"doe" });

 function getData<T, U>(value:T, message: U) : T{
    console.log(message)
    return value;
 }  
 getData<string, number>('hey', 15);

 type Work<T> = {
    name: T,
    isActive:boolean
 };

 let work:Work<number> = {
     name: 10,
     isActive: false
 }; 


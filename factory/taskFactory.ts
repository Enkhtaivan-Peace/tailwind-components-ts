export interface ITask {
    id:number;
    title: string;
}

export class Task  {
   private id: number;
   private title: string;
   private isCompleted: boolean;
    
   constructor( id:number, title:string, isCompleted:boolean ){
        this.id = id;
        this.title = title;
        this.isCompleted = isCompleted; 
    }
    get getId(){
        return this.id;
    }
    set setId(value:number){
        this.id = value;
    }
    get getTitle(){
        return this.title;
    }
    set setTitle(value:string){
        this.title = value;
    }
    get getIsCompleted(){
        return this.isCompleted;
    }
    set setIsCompleted(value:boolean){
        this.isCompleted = value;
    }
    toString(){
        return `id=${this.id}, title=${this.title}, isCompleted=${this.isCompleted}`;
    }
}

export class UnCompletedTask extends Task {
    constructor(id:number, title:string ){
       super(id, title, false);
    }
}

export class CompletedTask extends Task{
    constructor(id:number, title:string){
        super(id, title, true);
    }
}


export default function TaskFactory(){
    
}

export class Role {
    id:any;
    name:string;

    constructor(data:any) {
        this.id = data.id;
        this.name = data.name;
    }
}
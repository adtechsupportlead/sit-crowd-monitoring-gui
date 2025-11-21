import { Role } from "./Role";

export class User {
    id: any;
    fName: string;
    lName: string;
    token:string;

    role: Role;

    constructor(data:any) {
        this.role = new Role(data.role);
    }

    get fullName():string {
        return `${this.fName} ${this.lName}`;
    }
}
export interface DataTablesResponse {
    data: any[];
    draw: number;
    recordsFiltered: number;
    recordsTotal: number;
}

export interface Alert {
    zone: number;
    status: string;
    area: string;
    treshold: number;
    startdate: Date;
    enddate: Date;
    duration: string;
    max: number;
}
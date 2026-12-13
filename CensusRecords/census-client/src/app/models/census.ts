export interface Census {
    _id?: string;
    householdSize: number;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    year: number;
    censusTaker: string;
}
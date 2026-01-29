interface IContactResponse {
    _id: string;
    name: string;
    email: string;
    phone: string;
    country: string;
    message: string;   
}

interface IContactFailure {
    [key:string] : Array<string>;
}

interface IContactSlice {
    contact: IContactResponse | null;
    data:IContactResponse[],
    isLoading: boolean;
    error: IContactFailure | null;
}


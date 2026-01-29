interface ITermResponse {
    id: number;
    content: string;
}

interface ITermFailure {
    [key: string]: Array<string>;
}

interface ITermSlice{
    term: ITermResponse | null;
    data:ITermResponse[],
    error: ITermFailure | null;
    isLoading: boolean;
}
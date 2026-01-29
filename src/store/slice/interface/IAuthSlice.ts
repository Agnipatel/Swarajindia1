interface IAuthResponse{
    email:string
}

interface IAuthFailure{
    [key:string] : Array<string>;
}

interface IAuthSlice{
    auth:IAuthResponse,
    isAuthenticated:boolean,
    isLoading:boolean,
    error:IAuthFailure | undefined,
}
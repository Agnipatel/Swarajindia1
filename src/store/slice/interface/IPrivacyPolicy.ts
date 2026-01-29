interface IPrivacyPoliceResponse {
        _id: number;
    content: string;
}

interface IPrivacyPoliceFailure {
    [key: string]: Array<string>;
}

interface IPrivacyPoliceSlice{
    privacyPolicy: IPrivacyPoliceResponse | null;
    data: IPrivacyPoliceResponse[];
    error: IPrivacyPoliceFailure | null;
    isLoading: boolean;
}
interface IEnquiryResponse {
    _id: string;
    product_name: string;
    name: string;
      country: string;
    email: string;
    phone: string;
    quantity: string;
    address: string;
    requirement_details: string;

}

interface IEnquiryFailure {
    [key: string]: Array<string>;
}

interface IEnquirySlice {
    enquiry: IEnquiryResponse | null;
    data: IEnquiryResponse[];
    error: IEnquiryFailure | null;
    isLoading: boolean;
}
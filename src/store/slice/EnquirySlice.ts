import { TEnquiryData } from "@/components/Enquiry/schema/EnquirySchema"
import { Api } from "@/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";

export const enquiryData = createAsyncThunk<IEnquiryResponse, TEnquiryData, { rejectValue: IEnquiryFailure }>('create/enquiry', async (data, { rejectWithValue }) => {
    try {
        const response = await Api.post('enquiry/create', data);
        return response.data;

    }
    catch (error) {
        const err = error as AxiosError<IAuthFailure>;
        if (!err.response) throw error;
        return rejectWithValue(err.response.data);
    }
});


export const getEnquiryList = createAsyncThunk<
    IEnquiryResponse[],
    void,
    { rejectValue: IEnquiryFailure }
>("enquiry/getEnquiryList", async (_, { rejectWithValue }) => {
    try {
        const response = await Api.get("enquiry/list");
        return response.data;
    } catch (error) {
        const err = error as AxiosError<IAuthFailure>;
        if (!err.response) throw error;
        return rejectWithValue(err.response.data);
    }
});

const initialState: IEnquirySlice = {
    isLoading: false,
    data: [],
    enquiry: {} as IEnquiryResponse,
    error: null,

}

export const enquirySlice = createSlice({
    name: 'enquiry',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(enquiryData.pending, (state) => {
            state.isLoading = true;
            state.error = {};
        });

        builder.addCase(enquiryData.fulfilled, (state) => {
            state.isLoading = false;
        });

        builder.addCase(enquiryData.rejected, (state, { payload }: any) => {
            state.isLoading = false;
            state.error = payload;
        });

        builder.addCase(getEnquiryList.pending, (state) => {
            state.isLoading = true;
            state.error = {};
        });

         builder.addCase(getEnquiryList.fulfilled, (state,{payload}) => {
            state.isLoading = false;
             state.data = payload
        });

        builder.addCase(getEnquiryList.rejected, (state, { payload }: any) => {
            state.isLoading = false;
            state.error = payload;
        });

    }

})


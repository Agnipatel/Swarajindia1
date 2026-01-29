import { TContactData } from "@/components/Contact/schema/ContactSchema";
import { Api } from "@/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";

export const contactData = createAsyncThunk<IContactResponse, TContactData, { rejectValue: IContactFailure }>('contact/create', async (data, { rejectWithValue }) => {
    try {
        const response = await Api.post('contact/create', data);
        return response.data;
    }
    catch (error) {
        const err = error as AxiosError<IAuthFailure>;
        if (!err.response) throw error;
        return rejectWithValue(err.response.data);
    }
})

export const getContactList = createAsyncThunk<
  IContactResponse[],
  void,
  { rejectValue: IContactFailure }
>("contact/getContactList", async (_, { rejectWithValue }) => {
  try {
    const response = await Api.get("contact/list");
    return response.data;
  } catch (error) {
    const err = error as AxiosError<IAuthFailure>;
    if (!err.response) throw error;
    return rejectWithValue(err.response.data);
  }
});


const initialState: IContactSlice = {
    isLoading: false,
    data:[],
    contact: {} as IContactResponse,
    error: {}
}

export const contactSlice = createSlice({
    name: 'contact',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(contactData.pending, (state) => {
            state.isLoading = true;
            state.error = {};
        });
        builder.addCase(contactData.fulfilled, (state) => {
            state.isLoading = false;
        });
        builder.addCase(contactData.rejected, (state, {payload}: any) => {
            state.isLoading = false;
            state.error = payload;
        })
        builder.addCase(getContactList.pending, (state) => {
          state.isLoading = true;
          state.error = {};
        });
        builder.addCase(getContactList.fulfilled, (state,{payload}) => {
          state.isLoading = false;
          state.data = payload
        });
        builder.addCase(getContactList.rejected, (state, { payload }: any) => {
          state.isLoading = false;
          state.error = payload;
        });
    }
})
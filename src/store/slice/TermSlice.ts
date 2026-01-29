import { TTerms } from "@/components/Terms/schema/TermSchema"
import { Api } from "@/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import secureLocalStorage from "react-secure-storage";

export const termsData = createAsyncThunk<ITermResponse, TTerms, { rejectValue: ITermFailure }>("term/add", async (data, { rejectWithValue }) => {
    try {
        const token = secureLocalStorage.getItem("swaraj-token");
        const response = await Api.post("term/add", data, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return response.data;
    } catch (error) {
        const err = error as AxiosError<ITermFailure>;
        if (!err.response) throw error;
        return rejectWithValue(err.response.data);
    }
});

export const getTermsData = createAsyncThunk<
    ITermResponse[],
    void,
    { rejectValue: ITermFailure }
>("term", async (_, { rejectWithValue }) => {
    try {
        const response = await Api.get("term");
        return response.data;
    } catch (error) {
        const err = error as AxiosError<IAuthFailure>;
        if (!err.response) throw error;
        return rejectWithValue(err.response.data);
    }
});

const initialState: ITermSlice = {
    isLoading: false,
    term: {} as ITermResponse,
    data: [],
    error: null,
}


export const termSlice = createSlice({
    name: 'term',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(termsData.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(termsData.fulfilled, (state) => {
            state.isLoading = false;
        });

        builder.addCase(termsData.rejected, (state, { payload }: any) => {
            state.isLoading = false;
            state.error = payload;
        });

        builder.addCase(getTermsData.pending, (state) => {
            state.isLoading = true;
            state.error = {};
        });
        builder.addCase(getTermsData.fulfilled, (state, { payload }) => {
            state.isLoading = false;
            state.data = payload
        });
        builder.addCase(getTermsData.rejected, (state, { payload }: any) => {
            state.isLoading = false;
            state.error = payload;
        });
    }
})
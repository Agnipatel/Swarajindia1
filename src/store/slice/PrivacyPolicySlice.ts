import { TPrivacyPolicy } from "@/components/PrivacyPolicy/schema/PrivacyPolicySchema"
import { Api } from "@/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { AxiosError } from "axios";
import secureLocalStorage from "react-secure-storage";

export const privacyPolicyData = createAsyncThunk<IPrivacyPoliceResponse, TPrivacyPolicy, { rejectValue: IPrivacyPoliceFailure }>('privacy-policy/add', async (data, { rejectWithValue }) => {
    try {
        const token = secureLocalStorage.getItem("swaraj-token");

        const response = await Api.post("privacy-policy/add", data, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return response.data;
    } catch (error) {
        const err = error as AxiosError<IPrivacyPoliceFailure>;
        if (!err.response) throw error;
        return rejectWithValue(err.response.data);
    }
});

export const getPrivacyPolicyData = createAsyncThunk<
    IPrivacyPoliceResponse[],
    void,
    { rejectValue: IPrivacyPoliceFailure }
>("privacy-policy", async (_, { rejectWithValue }) => {
    try {
        const response = await Api.get("privacy-policy");
        return response.data;
    } catch (error) {
        const err = error as AxiosError<IPrivacyPoliceFailure>;
        if (!err.response) throw error;
        return rejectWithValue(err.response.data);
    }
});

const initialState: IPrivacyPoliceSlice = {
    isLoading: false,
    error: null,
    data: [],
    privacyPolicy: {} as IPrivacyPoliceResponse
}

export const privacyPolicySlice = createSlice({
    name: 'privacyPolicy',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(privacyPolicyData.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(privacyPolicyData.fulfilled, (state) => {
            state.isLoading = false;
        });

        builder.addCase(privacyPolicyData.rejected, (state, { payload }: any) => {
            state.isLoading = false;
            state.error = payload;
        });

        builder.addCase(getPrivacyPolicyData.pending, (state) => {
            state.isLoading = true;
            state.error = {};
        });
        builder.addCase(getPrivacyPolicyData.fulfilled, (state, { payload }) => {
            state.isLoading = false;
            state.data = payload
        });
        builder.addCase(getPrivacyPolicyData.rejected, (state, { payload }: any) => {
            state.isLoading = false;
            state.error = payload;
        });
    }
})

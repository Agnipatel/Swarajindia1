import { TLoginData } from "@/components/Login/schema/LoginSchema";
import { Api } from "@/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import secureLocalStorage from "react-secure-storage"

 
export const handleLogout = createAsyncThunk<
  { message: string }, 
  { rejectValue: IAuthFailure }
>("auth/logout", async (_, { rejectWithValue }) => {
  try {
    const token = secureLocalStorage.getItem("swaraj-token");

    const response = await Api.post(
      "auth/logout",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    const err = error as AxiosError<IAuthFailure>;
    if (!err.response) throw error;
    return rejectWithValue(err.response.data);
  }
});


 const initialState: IAuthSlice = {
  isAuthenticated: Boolean(),
  isLoading: false,
  auth: {} as IAuthResponse,
  error: {},
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(handleLogout.pending, (state) => {
      state.isLoading = true;
      state.error = {};
    });

    builder.addCase(handleLogout.fulfilled, (state) => {
      state.isLoading = false;
      state.isAuthenticated = false;
      state.auth = {} as IAuthResponse;

      secureLocalStorage.removeItem("swaraj-token");
      secureLocalStorage.removeItem("swaraj-user");
    });

    builder.addCase(handleLogout.rejected, (state, { payload }: any) => {
      state.isLoading = false;
      state.error = payload;
    });
  },
});

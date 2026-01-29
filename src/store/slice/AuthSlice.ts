import { TLoginData } from "@/components/Login/schema/LoginSchema";
import { Api } from "@/lib/axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import secureLocalStorage from "react-secure-storage";

// Get stored auth data
const authData = secureLocalStorage.getItem("swaraj-user") || null;

// Async thunk for login
export const handleLogin = createAsyncThunk<
  IAuthResponse,
  TLoginData,
  { rejectValue: IAuthFailure }
>("auth/login", async (data, { rejectWithValue }) => {
  try {
    const response = await Api.post("auth/login", data);
    console.log(response, "response");
    return response.data;
  } catch (error) {
    const err = error as AxiosError<IAuthFailure>;
    if (!err.response) throw error;
    return rejectWithValue(err.response.data);
  }
});

// Initial state
const initialState: IAuthSlice = {
  isAuthenticated: Boolean(authData),
  isLoading: false,
  auth: {} as IAuthResponse,
  error: {},
};

// Auth slice
export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      secureLocalStorage.removeItem("swaraj-user");
      secureLocalStorage.removeItem("swaraj-token");
      state.isAuthenticated = false;
      state.auth = {} as IAuthResponse;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(handleLogin.pending, (state) => {
      state.isLoading = true;
      state.error = {};
    });
    builder.addCase(handleLogin.fulfilled, (state, { payload }: any) => {
      state.isLoading = false;
      state.isAuthenticated = true;

      // Save token
      secureLocalStorage.setItem("swaraj-token", payload.token);

      // Optionally save user info
      secureLocalStorage.setItem("swaraj-user", payload.user);

      state.auth = payload;
    });
    builder.addCase(handleLogin.rejected, (state, { payload }: any) => {
      state.isLoading = false;
      state.error = payload;
    });
  },
});

// Export actions & reducer
export const { logout } = authSlice.actions;
export default authSlice.reducer;

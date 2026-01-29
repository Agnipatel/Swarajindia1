import { configureStore } from "@reduxjs/toolkit";
import {TypedUseSelectorHook, useDispatch,useSelector} from 'react-redux'
import { authSlice } from "./slice/AuthSlice";
import { contactSlice } from "./slice/ContactSlice";
import { enquirySlice } from "./slice/EnquirySlice";
import { termSlice } from "./slice/TermSlice";
import { privacyPolicySlice } from "./slice/PrivacyPolicySlice";
export const store = configureStore({
    reducer:{
        auth:authSlice.reducer,
        contact:contactSlice.reducer,
        enquiry:enquirySlice.reducer,
        terms: termSlice.reducer,
        privacypolicy: privacyPolicySlice.reducer
    }
    
});

type RootState  = ReturnType<typeof store.getState>;

type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();

export const useAppSelector:TypedUseSelectorHook<RootState> = useSelector;
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Step1Data = {
    name: string;
    email: string;
};

type Step2Data = {
    gender: "male" | "female";
    agree: boolean;
};

type FormState = {
    step1: Step1Data | null;
    step2: Step2Data | null;
};

const initialState: FormState = {
    step1: null,
    step2: null,
};

const formSlice = createSlice({
    name: "form",
    initialState,
    reducers: {
        saveStep1(state, action: PayloadAction<Step1Data>) {
            state.step1 = action.payload;
        },
        saveStep2(state, action: PayloadAction<Step2Data>) {
            state.step2 = action.payload;
        },
        resetForm(state) {
            state.step1 = null;
            state.step2 = null;
        },
    },
});

export const { saveStep1, saveStep2, resetForm } = formSlice.actions;
export default formSlice.reducer;

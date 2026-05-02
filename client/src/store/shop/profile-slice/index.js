import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "@/config/api";

const initialState = {
  isLoading: false,
  error: null,
  successMessage: null,
};

export const uploadProfilePicture = createAsyncThunk(
  "/profile/uploadPicture",
  async ({ userId, file }, { rejectWithValue }) => {
    const formData = new FormData();
    formData.append("profilePicture", file);
    formData.append("userId", userId);

    const response = await axios.post(
      `${BASE_URL}/api/shop/profile/upload-picture`,
      formData,
      { withCredentials: true }
    );
    return response.data;
  }
);

export const resetPassword = createAsyncThunk(
  "/profile/resetPassword",
  async ({ userId, currentPassword, newPassword }, { rejectWithValue }) => {
    const response = await axios.put(
      `${BASE_URL}/api/shop/profile/reset-password`,
      { userId, currentPassword, newPassword },
      { withCredentials: true }
    );
    return response.data;
  }
);

export const forgotPassword = createAsyncThunk(
  "/profile/forgotPassword",
  async ({ email }) => {
    const response = await axios.post(
      `${BASE_URL}/api/shop/profile/forgot-password`,
      { email }
    );
    return response.data;
  }
);

export const resetPasswordWithOtp = createAsyncThunk(
  "/profile/resetPasswordWithOtp",
  async ({ email, otp, newPassword }) => {
    const response = await axios.post(
      `${BASE_URL}/api/shop/profile/reset-password-otp`,
      { email, otp, newPassword }
    );
    return response.data;
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    clearProfileMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Upload Picture
      .addCase(uploadProfilePicture.pending, (state) => { state.isLoading = true; })
      .addCase(uploadProfilePicture.fulfilled, (state) => { state.isLoading = false; })
      .addCase(uploadProfilePicture.rejected, (state) => { state.isLoading = false; })
      // Reset Password
      .addCase(resetPassword.pending, (state) => { state.isLoading = true; })
      .addCase(resetPassword.fulfilled, (state) => { state.isLoading = false; })
      .addCase(resetPassword.rejected, (state) => { state.isLoading = false; })
      // Forgot Password
      .addCase(forgotPassword.pending, (state) => { state.isLoading = true; })
      .addCase(forgotPassword.fulfilled, (state) => { state.isLoading = false; })
      .addCase(forgotPassword.rejected, (state) => { state.isLoading = false; })
      // Reset with OTP
      .addCase(resetPasswordWithOtp.pending, (state) => { state.isLoading = true; })
      .addCase(resetPasswordWithOtp.fulfilled, (state) => { state.isLoading = false; })
      .addCase(resetPasswordWithOtp.rejected, (state) => { state.isLoading = false; });
  },
});

export const { clearProfileMessages } = profileSlice.actions;
export default profileSlice.reducer;

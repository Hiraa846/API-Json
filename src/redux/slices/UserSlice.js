import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  loading: false,
  error: null,
};

const UserSlice = createSlice({
  name: "users",

  initialState,

  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload;
    },

    addUser: (state, action) => {
      state.users.unshift(action.payload);
    },

    updateUser: (state, action) => {
      const updatedUser = action.payload;

      const index = state.users.findIndex(
        (user) => user.id === updatedUser.id
      );

      if (index !== -1) {
        state.users[index] = {
          ...state.users[index],
          ...updatedUser,
        };
      }
    },

    deleteUser: (state, action) => {
      state.users = state.users.filter(
        (user) => user.id !== action.payload
      );
    },
  },
});

export const {
  setUsers,
  addUser,
  updateUser,
  deleteUser,
} = UserSlice.actions;

export default UserSlice.reducer;
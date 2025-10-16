import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  formItem: [],
  currentForm: {
    id: "",
    ten: "",
    sdt: "",
    email: "",
  },
  editForm: {
    id: "",
    ten: "",
    sdt: "",
    email: "",
  },

  filteredItems: [],
};

const formSlice = createSlice({
  name: "formSlice",
  initialState,
  reducers: {
    createFormAction: (state, action) => {
      const { ten, value } = action.payload;
      state.currentForm[ten] = value;
    },
    setFormItemAction: (state, action) => {
      let newForm = {
        ...state.currentForm,
      };
      state.formItem.push(newForm);
      state.currentForm = { id: "", ten: "", sdt: "", email: "" };
    },
    deleteFormAction: (state, action) => {
      let idCurrent = action.payload;
      let newList = state.formItem.filter((item) => item.id != idCurrent);
      state.formItem = newList;
    },

    editFormAction: (state, action) => {
      state.currentForm = action.payload;
      state.editForm = state.currentForm;
    },
    updateFormAction: (state, action) => {
      let index = state.formItem.findIndex((item) => {
        return item.id == state.editForm.id;
      });
      if (index !== -1) {
        state.formItem[index] = state.currentForm;
        state.editForm = { id: "", ten: "", sdt: "", email: "" };
        state.currentForm = { id: "", ten: "", sdt: "", email: "" };
      }
    },
    searchAction: (state, action) => {
      state.keyToSearch = action.payload;

      let letterSearch = action.payload
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "d");

      console.log(letterSearch);

      if (!letterSearch) {
        // Nếu rỗng thì hiển thị toàn bộ danh sách
        state.filteredItems = state.formItem;
        return;
      }
      state.filteredItems = state.formItem.filter((item) => {
        const name = (item.ten || "")
          .trim()
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
          .replace(/Đ/g, "d");

        console.log(name);
        return name.includes(letterSearch);
      });
    },
  },
});

export const {
  updateFormAction,
  createFormAction,
  setFormItemAction,
  deleteFormAction,
  editFormAction,
  searchAction,
} = formSlice.actions;

export const formSliceReducer = formSlice.reducer;

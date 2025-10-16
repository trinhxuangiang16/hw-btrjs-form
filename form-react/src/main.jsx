import { Provider } from "react-redux";
import { createRoot } from "react-dom/client";
import { formSliceReducer } from "./redux/formSlice.js";
import { configureStore } from "@reduxjs/toolkit";
import App from "./App.jsx";

const reduxStore = configureStore({
  reducer: {
    formSlice: formSliceReducer,
  },
});
createRoot(document.getElementById("root")).render(
  <Provider store={reduxStore}>
    <App />
  </Provider>
);

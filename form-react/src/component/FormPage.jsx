import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  createFormAction,
  searchAction,
  setFormItemAction,
  updateFormAction,
} from "../redux/formSlice";

export default function FormPage() {
  let currentFormItem = useSelector((store) => store.formSlice.currentForm);
  let keyWord = useSelector((store) => store.formSlice.keyToSearch);
  const [formData, setFormData] = useState(currentFormItem);

  let dispatch = useDispatch();

  useEffect(() => {
    setFormData(currentFormItem);
  }, [currentFormItem]);

  let handleChangeForm = (e) => {
    dispatch(
      createFormAction({
        ten: e.target.name,
        value: e.target.value,
      })
    );
  };
  let handleChangeSearch = (e) => {
    dispatch(searchAction(e.target.value));
  };
  const handleCreate = () => {
    dispatch(setFormItemAction());
  };

  let handleUpdate = () => {
    dispatch(updateFormAction());
  };
  return (
    <div>
      <div
        style={{
          width: "50%",
          height: 40,
          backgroundColor: "black",
          color: "white",
          padding: "6px",
        }}
      >
        <p>THÔNG TIN SINH VIÊN</p>
      </div>
      <br />

      <div style={{ width: "50%" }}>
        <label htmlFor="search" style={{ width: "20%" }}>
          Search
        </label>
        <input
          value={keyWord}
          onChange={handleChangeSearch}
          type="text"
          id="search"
          style={{ width: "80%" }}
        />
      </div>
      <br />
      <br />
      <div style={{ width: "50%" }}>
        <label htmlFor="maSv" style={{ width: "20%" }}>
          Mã SV
        </label>
        <input
          name="id"
          onChange={handleChangeForm}
          value={formData.id}
          type="text"
          id="maSv"
          style={{ width: "80%" }}
        />
        <br />
        <br />{" "}
        <label htmlFor="tenSv" style={{ width: "20%" }}>
          Tên SV
        </label>
        <input
          name="ten"
          onChange={handleChangeForm}
          value={formData.ten}
          type="text"
          id="tenSv"
          style={{ width: "80%" }}
        />
        <br />
        <br />{" "}
        <label htmlFor="sdt" style={{ width: "20%" }}>
          Số điện thoại
        </label>
        <input
          name="sdt"
          onChange={handleChangeForm}
          value={formData.sdt}
          type="text"
          id="sdt"
          style={{ width: "80%" }}
        />
        <br />
        <br />{" "}
        <label htmlFor="email" style={{ width: "20%" }}>
          Email
        </label>
        <input
          name="email"
          onChange={handleChangeForm}
          value={formData.email}
          type="text"
          id="email"
          style={{ width: "80%" }}
        />
        <br />
        <br />
        <button
          type="submit"
          onClick={() => {
            handleCreate();
          }}
          className="btn btn-success"
        >
          Thêm sinh viên
        </button>
        <button
          className="btn btn-secondary"
          style={{ marginLeft: 10 }}
          onClick={() => handleUpdate()}
        >
          Update Data
        </button>
      </div>
      <br />
    </div>
  );
}

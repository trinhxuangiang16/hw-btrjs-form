import React from "react";
import { Table } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { deleteFormAction, editFormAction } from "../redux/formSlice";

export default function ListPage() {
  let listForm = useSelector((store) => store.formSlice.formItem);
  let filteredItem = useSelector((store) => store.formSlice.filteredItems);

  let dispatch = useDispatch();
  const columns = [
    {
      title: "Mã SV",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Tên",
      dataIndex: "ten",
      key: "ten",
    },
    {
      title: "Số điện thoại",
      dataIndex: "sdt",
      key: "sdt",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Action",
      dataIndex: "",
      key: "action",
      render: (_, object) => {
        return (
          <div>
            <button
              onClick={() => deleteHandle(object.id)}
              className="btn btn-info"
            >
              Xóa
            </button>
            <button
              onClick={() => editHandle(object)}
              className="btn btn-warning"
              style={{ marginLeft: 10 }}
            >
              Sửa
            </button>
          </div>
        );
      },
    },
  ];

  let deleteHandle = (id) => {
    dispatch(deleteFormAction(id));
  };

  let editHandle = (form) => {
    dispatch(editFormAction(form));
  };

  return (
    <Table
      dataSource={filteredItem.length !== 0 ? filteredItem : listForm}
      columns={columns}
    />
  );
}

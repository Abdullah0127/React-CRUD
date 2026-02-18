import React from "react";
import { useState, useEffect } from "react";
import axios from "../api/axios";

import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { confirmDialog } from "primereact/confirmdialog";

function Userlist({ toast }) {
  const [user, setuser] = useState([]);
  const navigate = useNavigate();

  const deleteUser = (id) => {
    confirmDialog({
      message: "Are you sure you want to delete the user?",
      header: "Delete Confirmation",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger",

      accept: async () => {
        try {
          await axios.delete(`/users/${id}`);
          toast.current.show({
            severity: "success",
            summary: "Deleted",
            detail: "User deleted successfully",
            life: 3000,
          });
          fetchUser();
        } catch (err) {
          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "Delete failed",
            life: 3000,
          });
        }
      },

      reject: () => {
        toast.current.show({
          severity: "warn",
          summary: "Cancelled",
          detail: "Delete cancelled",
          life: 2000,
        });
      },
    });
  };

  const addEdit = (data) => (
    <>
      <Button
        icon="pi pi-pencil"
        className="p-button-sm p-button-warning mr-2"
        onClick={() => navigate(`/edit/${data.id}`)}
      />
      <Button
        className="p-button-sm p-button-danger"
        icon="pi pi-trash"
        size="small"
        onClick={() => deleteUser(data.id)}
      />
    </>
  );

  const fetchUser = async () => {
    try {
      const res = await axios.get("/users");
      console.log(res.data);
      setuser(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <div className="pt-4">
      <div className="flex justify-content-between mb-2">
        <h2>User</h2>
        <Button
          label="Add User"
          icon="pi pi-plus"
          size="small"
          style={{ margin: "13px 0px" }}
          onClick={() => navigate("/add")}
        />
      </div>
      <DataTable
        value={user}
        showGridlines
        stripedRows
        paginator
        rows={5}
        tableStyle={{ minWidth: "50rem" }}
        filterDisplay="row"
      >
        <Column
          field="name"
          filter
          filterPlaceholder="Search"
          sortable
          header="Name"
        ></Column>
        <Column
          field="username"
          filter
          filterPlaceholder="Search"
          sortable
          header="Username"
        ></Column>
        <Column
          field="email"
          filter
          filterPlaceholder="Search"
          sortable
          header="Email"
        ></Column>
        <Column
          field="age"
          filter
          filterPlaceholder="Search"
          sortable
          header="age"
        ></Column>
        <Column
          header="Session"
          body={addEdit}
          filter
          filterPlaceholder="Search"
          sortable
        ></Column>
      </DataTable>
    </div>
  );
}

export default Userlist;

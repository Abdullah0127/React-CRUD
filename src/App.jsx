import { BrowserRouter, Route, Routes } from "react-router-dom";
import Userlist from "./Pages/Userlist";
import AddUser from "./Pages/AddUser";
import React, { useRef } from "react";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import Header from "./components/Header";
import "./App.css";

function App() {
  const toast = useRef(null);
  return (
    <>
      <BrowserRouter>
        <Header />
        <Toast ref={toast} />
        <ConfirmDialog />
        <Routes>
          <Route path="/" element={<Userlist toast={toast} />} />
          <Route path="/add" element={<AddUser toast={toast} />} />
          <Route path="/edit/:id" element={<AddUser toast={toast} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

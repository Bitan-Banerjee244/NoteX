import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Signin from "./pages/Signin";
import Login from "./pages/Login";
import Notes from "./pages/Notes";
import useCurrentuser from "./hooks/useCurrentuser";
import { useUserStore } from "./store/store";
import Loading from "./components/Loading";

function App() {
  let user = useUserStore((state) => state.user);
  let isLoading = useUserStore((state) => state.isLoading);
  useCurrentuser();

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/signin" element={<Signin />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={user ? <Notes /> : <Navigate to="/login" />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

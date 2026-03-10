import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./page/Login";
import { AuthProvider } from "./context/AuthProvider";
import Register from "./page/Register";
import UploadImage from "./page/UploadImage";

function App() {
  console.log("bottle");
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/upload" element={<UploadImage />}></Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

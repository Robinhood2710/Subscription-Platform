import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddSubscription from "./pages/AddSubscription";
import EditSubscription from "./pages/EditSubscription";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* <Route path="/dashboard" element={<Dashboard />} />
         */}
         <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
        {/* <Route path="/add" element={<AddSubscription />} /> */}
        <Route
  path="/add"
  element={
    <ProtectedRoute>
      <AddSubscription />
    </ProtectedRoute>
  }
/>
        {/* <Route path="/edit/:id" element={<EditSubscription />} /> */}
        <Route
  path="/edit/:id"
  element={
    <ProtectedRoute>
      <EditSubscription />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
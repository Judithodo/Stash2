import { BrowserRouter, Route, Routes } from "react-router-dom"

import AppLayout from "../layouts/AppLayout"
import AuthLayout from "../layouts/AuthLayout"

import LoginPage from "../pages/LoginPage"
import SignupPage from "../pages/SignupPage"
import DashboardPage from "../pages/DashboardPage"

const AppRouter = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<AppLayout />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
            </Route>

            <Route path="/" element={<AuthLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
            </Route>

        </Routes>
    </BrowserRouter>
  );
};

export default AppRouter

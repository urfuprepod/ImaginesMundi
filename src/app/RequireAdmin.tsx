import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "@shared";

const RequireAdmin = ({ children }: { children: ReactNode }) => {
    const { isAdmin, isCheckingSession } = useAuthStore();
    if (isCheckingSession) {
        return <p role="status">Проверяем доступ…</p>;
    }

    return isAdmin ? children : <Navigate to="/backend" replace />;
};

export default RequireAdmin;

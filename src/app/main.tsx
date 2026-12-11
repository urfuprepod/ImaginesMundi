import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { createAppRouter } from "./router";
import { initializeAuth, mockRouterConfig } from "@shared";
import { ToastContainer,  } from "react-toastify";
import Modal from "react-modal";
import { ConfirmModal } from "@features";

Modal.setAppElement("#root");
void initializeAuth().catch(() => {
    // The store keeps the admin route closed when session verification fails.
});

const router = createAppRouter(mockRouterConfig);
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar
            draggable
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnHover
        />
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
            <ConfirmModal />
        </QueryClientProvider>
    </StrictMode>,
);

import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import {
    Login,
    UserOverview,
    BuyerManagement,
    SellerManagement,
    AdminOverview,
    RoleManagement,
    PermissionManagement,
    KYCManagement,
    OrderManagement,
    DealManagement,
    StoreCredit,
    Reporting,
    Logistics,
    Accounting,
    Transactions,
    ManualSettlement,
    Settings,
} from "./pages";
import RootLayout from "./layouts/RootLayout";

export const appRoutes: RouteObject[] = [
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <Navigate to="/admin-management/overview" replace />,
            },
            {
                path: "user-management/overview",
                element: <UserOverview />,
            },
            {
                path: "user-management/buyer",
                element: <BuyerManagement />,
            },
            {
                path: "user-management/seller",
                element: <SellerManagement />,
            },
            {
                path: "admin-management/overview",
                element: <AdminOverview />,
            },
            {
                path: "admin-management/roles",
                element: <RoleManagement />,
            },
            {
                path: "admin-management/permissions",
                element: <PermissionManagement />,
            },
            {
                path: "kyc-management",
                element: <KYCManagement />,
            },
            {
                path: "order-management",
                element: <OrderManagement />,
            },
            {
                path: "deal-management",
                element: <DealManagement />,
            },
            {
                path: "store-credit",
                element: <StoreCredit />,
            },
            {
                path: "reporting",
                element: <Reporting />,
            },
            {
                path: "logistics",
                element: <Logistics />,
            },
            {
                path: "accounting",
                element: <Accounting />,
            },
            {
                path: "accounting/transactions",
                element: <Transactions />,
            },
            {
                path: "accounting/manual-settlement",
                element: <ManualSettlement />,
            },
            {
                path: "settings",
                element: <Settings />,
            },
        ],
    },
    {
        path: "/login",
        element: <Login />,
    }
];
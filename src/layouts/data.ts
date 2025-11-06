export const sidebarMenuItems = [
  {
    label: "User Management",
    iconPath: "/icons/sidebar/profile.svg",
    children: [
      { label: "Overview", path: "/user-management/overview" },
      { label: "Buyer Management", path: "/user-management/buyer" },
      { label: "Seller Management", path: "/user-management/seller" },
    ],
  },
  {
    label: "Admin Management",
    iconPath: "/icons/sidebar/user-tag.svg",
    children: [
      { label: "Admin Overview", path: "/admin-management/overview" },
      { label: "Role Management", path: "/admin-management/roles" },
      { label: "Permission Management", path: "/admin-management/permissions" },
    ],
  },
  {
    label: "KYC Management",
    iconPath: "/icons/sidebar/profile.svg",
    path: "/kyc-management",
  },
  {
    label: "Order Management",
    iconPath: "/icons/sidebar/shopping-cart.svg",
    children: [{ label: "All Orders", path: "/order-management" }],
  },
  {
    label: "Deal Management",
    iconPath: "/icons/sidebar/flash.svg",
    path: "/deal-management",
  },
  {
    label: "Store Credit Mgt",
    iconPath: "/icons/sidebar/usd-coin.svg",
    path: "/store-credit",
  },
  {
    label: "Reporting",
    iconPath: "/icons/sidebar/document-text.svg",
    path: "/reporting",
  },
  {
    label: "Logistics",
    iconPath: "/icons/sidebar/logistics.svg",
    path: "/logistics",
  },
  {
    label: "Accounting",
    iconPath: "/icons/sidebar/chart.svg",
    path: "/accounting",
  },
  {
    label: "Settings",
    iconPath: "/icons/sidebar/setting.svg",
    path: "/settings",
  },
];

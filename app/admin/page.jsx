import AdminDashboard from "../../src/Page-Components/AdminDashboard.jsx";

export const metadata = {
  alternates: { canonical: "/admin" },
  title: "Admin Dashboard",
  description: "Authorized administration portal.",
  robots: { index: false, follow: false },
};

export default function Page() { return <AdminDashboard />; }

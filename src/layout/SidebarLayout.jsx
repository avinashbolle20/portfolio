import Sidebar from "../components/Sidebar";
import "./SidebarLayout.css";

export default function SidebarLayout({ children }) {
  return (
    <div className="layout-container">
      <Sidebar />
      <main className="layout-content">{children}</main>
    </div>
  );
}

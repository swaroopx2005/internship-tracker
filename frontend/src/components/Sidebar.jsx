
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Settings,
  LogOut
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">InternTrack</h2>

      <nav>
        <a className="nav-link active" href="#">
          <LayoutDashboard size={20} />
          Dashboard
        </a>

        <a className="nav-link" href="#">
          <BriefcaseBusiness size={20} />
          Applications
        </a>

        <a className="nav-link" href="#">
          <Settings size={20} />
          Settings
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a className="nav-link" href="#">
          <LogOut size={20} />
          Logout
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;

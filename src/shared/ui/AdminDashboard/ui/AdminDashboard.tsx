import { routeMap } from "@/app/routes/routeMap";
import { UserRoundStar } from "lucide-react";
import { Link } from "react-router";

interface AdminDashboardLinkProps {
  className?: string;
}

function AdminDashboard({
  className = ''
}: AdminDashboardLinkProps) {
  return (
    <Link
      to={routeMap.admin.path}
      className={`admin-dashboard-link ${className}`}
      aria-label="Open admin dashboard"
      title="Admin Dashboard"
    >
      <UserRoundStar size={22} aria-hidden="true" />
    </Link>
  );
}

export default AdminDashboard;
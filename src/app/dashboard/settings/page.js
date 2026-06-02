export const metadata = {
  title: "Settings | Ragathisri Digihub",
  description: "Workspace settings and integration controls.",
};

import SettingsPanel from "../../../components/dashboard/settings/SettingsPanel";

export default function SettingsPage() {
  return (
    <div className="dashboard-page space-y-6">
      <div className="page-intro">
        <h1 className="page-title">
          Workspace <span className="brand-gradient-text">Settings</span>
        </h1>
        <p>
          Manage your profile, security preferences, notification settings,
          and billing from one central dashboard.
        </p>
      </div>

      <SettingsPanel />
    </div>
  );
}

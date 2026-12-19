import React from "react";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  Building2,
  ChartNoAxesColumn,
  UserRound,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  Trash2
} from "lucide-react";

import "./App.css";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Applications", icon: BriefcaseBusiness },
  { name: "Interviews", icon: CalendarDays },
  { name: "Companies", icon: Building2 },
  { name: "Analytics", icon: ChartNoAxesColumn },
  { name: "My Profile", icon: UserRound },
];

const stats = [
  { title: "Total Applications", value: "24", change: "+12%", color: "purple", icon: BriefcaseBusiness },
  { title: "Interviews", value: "08", change: "+8%", color: "blue", icon: CalendarDays },
  { title: "Shortlisted", value: "06", change: "+5%", color: "green", icon: ArrowUpRight },
  { title: "Rejected", value: "03", change: "-2%", color: "orange", icon: ChartNoAxesColumn },
];


function App() {
  const [showForm, setShowForm] = React.useState(false);
  const [applications, setApplications] = React.useState([
    {
      company: "Google",
      role: "Frontend Developer",
      location: "Bengaluru",
      status: "Interview",
    },
    {
      company: "Microsoft",
      role: "Software Engineer Intern",
      location: "Hyderabad",
      status: "Applied",
    },
    {
      company: "Amazon",
      role: "React Developer",
      location: "Mumbai",
      status: "Rejected",
    },
  ]);

  const [formData, setFormData] = React.useState({
    company: "",
    role: "",
    location: "",
    status: "Applied",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    setApplications((previous) => [
      ...previous,
      formData,
    ]);

    setFormData({
      company: "",
      role: "",
      location: "",
      status: "Applied",
    });

    setShowForm(false);
  };
  const handleDelete = (index) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this application?"
  );

  if (confirmDelete) {
    setApplications((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }
};

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">J</div>
          <div>
            <h2>JobTrack</h2>
            <span>CAREER COMPANION</span>
          </div>
        </div>

        <p className="menu-heading">WORKSPACE</p>

        <nav>
          {menu.map((item, index) => {
            const Icon = item.icon;
            return (
              <button key={item.name} className={`menu-item ${index === 0 ? "active" : ""}`}>
                <Icon size={19} /> {item.name}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="menu-item"><Settings size={19} /> Settings</button>
          <div className="profile-mini">
            <div className="avatar">S</div>
            <div><strong>Student</strong><span>Job Seeker</span></div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace / <strong>Dashboard</strong></div>
          <div className="top-actions">
            <button className="icon-button"><Search /></button>
            <button className="icon-button"><Bell /></button>
            <div className="avatar">S</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR CAREER WORKSPACE</p>
            <h1>Welcome back, Student! 👋</h1>
            <p>Track your applications and stay focused on your career goals.</p>
          </div>
          <button className="primary-button" onClick={() => setShowForm(true)}>
            <Plus size={18} /> Add Application
          </button>
        </section>

        <section className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div className="stat-card" key={stat.title}>
                <div className="stat-top">
                  <span>{stat.title}</span>
                  <div className={`stat-icon ${stat.color}`}><Icon size={20} /></div>
                </div>
                <h2>{stat.title === "Total Applications" ? applications.length : stat.value}</h2>
                <p><span className="positive">{stat.change}</span> from last month</p>
              </div>
            );
          })}
        </section>

        <section className="content-grid">
          <div className="panel">
            <div className="panel-heading">
              <div><h3>Recent Applications</h3><p>Your latest job application activity</p></div>
              <button className="text-button">View All →</button>
            </div>

            
{applications.map((app, index) => (
  <div className="application-row" key={index}>
    <div className="company-logo google">
      {app.company.charAt(0).toUpperCase()}
    </div>

    <div className="company-info">
      <strong>{app.role}</strong>
      <span>{app.company} · {app.location}</span>
    </div>

    <span className={`status ${app.status.toLowerCase()}`}>
      {app.status}
    </span>

    <button
      className="delete-button"
      onClick={() => handleDelete(index)}
      title="Delete Application"
      aria-label={`Delete ${app.company} application`}
    >
      <Trash2 size={18} />
    </button>
  </div>
))}

          </div>

          <div className="panel quick-panel">
            <h3>Quick Actions</h3>
            <p>Manage your career journey</p>
            <button className="quick-action" onClick={() => setShowForm(true)}>
              <Plus /> Add a new application
            </button>
            <button className="quick-action"><CalendarDays /> Schedule an interview</button>
            <button className="quick-action"><UserRound /> Update your profile</button>
          </div>
        </section>

        {showForm && (
          <div className="modal-overlay">
            <div className="application-modal">
              <div className="modal-heading">
                <div>
                  <h2>Add New Application</h2>
                  <p>Enter the details of the job you applied for.</p>
                </div>
                <button className="close-button" onClick={() => setShowForm(false)}>×</button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Company Name</label>
                <input required placeholder="e.g. Google"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})} />

                <label>Job Role</label>
                <input required placeholder="e.g. Frontend Developer"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})} />

                <label>Location</label>
                <input required placeholder="e.g. Mumbai"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})} />

                <label>Application Status</label>
                <select value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}>
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Shortlisted</option>
                  <option>Rejected</option>
                  <option>Selected</option>
                </select>

                <button type="submit" className="primary-button submit-button">
                  Save Application
                </button>
              </form>
            </div>
          </div>
        )}

        <footer>© 2026 JobTrack. Built for your career journey.</footer>
      </main>
    </div>
  );
}


export default App;

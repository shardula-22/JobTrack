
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
  Trash2,
  Pencil,
  ChevronLeft,
ChevronRight,
Clock,
BookOpen,
MapPin,
X,
} from "lucide-react";

import "./App.css";
import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
  getInterviews,
  addInterview,
  updateInterview,
  deleteInterview,
  getCompanies,
  addCompany,
  updateCompany,
  deleteCompany,
} from "./api";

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
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activePage, setActivePage] = React.useState("Dashboard");
  const [showForm, setShowForm] = React.useState(false);
  // Stores the MongoDB _id of the application being edited.
  const [editIndex, setEditIndex] = React.useState(null);
  
const [applications, setApplications] = React.useState([]);
// COMPANY STATES
const [companies, setCompanies] = React.useState([]);
const [showCompanyForm, setShowCompanyForm] = React.useState(false);
const [editCompanyId, setEditCompanyId] = React.useState(null);
// COMPANY PREPARATION TRACKER STATES
const [showCompanyPreparation, setShowCompanyPreparation] = React.useState(false);
const [selectedCompany, setSelectedCompany] = React.useState(null);
const [companyForm, setCompanyForm] = React.useState({
  name: "",
  industry: "",
  location: "",
  website: "",
  notes: "",
});

// INTERVIEW STATES
const [interviews, setInterviews] = React.useState([]);
const [calendarDate, setCalendarDate] = React.useState(new Date());

const [selectedDate, setSelectedDate] = React.useState(
  new Date().toISOString().split("T")[0]
);

const [interviewLoading, setInterviewLoading] = React.useState(false);
const [showInterviewForm, setShowInterviewForm] = React.useState(false);
const [showPreparation, setShowPreparation] = React.useState(false);
const [selectedInterview, setSelectedInterview] = React.useState(null);
const [editInterviewId, setEditInterviewId] = React.useState(null);

const [interviewForm, setInterviewForm] = React.useState({
  company: "",
  role: "",
  date: "",
  time: "",
  type: "Online",
  round: "Technical",
  status: "Scheduled",
  notes: "",
});

// DYNAMIC DASHBOARD STATISTICS
const totalApplications = applications.length;
const totalInterviews = interviews.length;

const totalShortlisted = applications.filter(
  (app) => app.status === "Shortlisted"
).length;

const totalRejected = applications.filter(
  (app) => app.status === "Rejected"
).length;

const totalUpcomingInterviews = interviews.filter((item) => {
  if (!item.date || item.status !== "Scheduled") return false;

  const interviewDate = new Date(item.date);
  const today = new Date();

  today.setHours(0, 0, 0, 0);
  interviewDate.setHours(0, 0, 0, 0);

  return interviewDate >= today;
}).length;

const totalCompletedInterviews = interviews.filter(
  (item) => item.status === "Completed"
).length;

// ANALYTICS PAGE CALCULATIONS

const applicationStatusCounts = [
  { label: "Applied", count: applications.filter(a => a.status === "Applied").length },
  { label: "Online Assessment", count: applications.filter(a => a.status === "Online Assessment").length },
  { label: "Interview", count: applications.filter(a => a.status === "Interview").length },
  { label: "Shortlisted", count: applications.filter(a => a.status === "Shortlisted").length },
  { label: "Rejected", count: applications.filter(a => a.status === "Rejected").length },
  { label: "Offer Received", count: applications.filter(a => a.status === "Offer Received").length },
];

const totalPreparationTasks = companies.reduce(
  (total, company) => total + (company.preparationTasks?.length || 0), 0
);

const completedPreparationTasks = companies.reduce(
  (total, company) =>
    total + (company.preparationTasks?.filter(task => task.completed).length || 0),
  0
);

const applicationSuccessRate = totalApplications
  ? Math.round((totalShortlisted / totalApplications) * 100)
  : 0;

// OTHER STATES
const [loading, setLoading] = React.useState(true);
const [error, setError] = React.useState("");

const [formData, setFormData] = React.useState({
  company: "",
  role: "",
  location: "",
  status: "Applied",
});
// MY PROFILE STATE
const [profile, setProfile] = React.useState(() => {
  const savedProfile = localStorage.getItem("jobtrackProfile");

  return savedProfile
    ? JSON.parse(savedProfile)
    : {
        fullName: "",
        email: "",
        phone: "",
        college: "",
        degree: "",
        graduationYear: "",
        skills: "",
        careerObjective: "",
      };
});

// JOB MATCH ANALYZER STATES
const [jobDescription, setJobDescription] = React.useState("");
const [analyzerSkills, setAnalyzerSkills] = React.useState("");
const [matchResult, setMatchResult] = React.useState(null);

// ANALYZE JOB MATCH
const analyzeJobMatch = () => {
  const skillList = [
    "JavaScript", "React", "Node.js", "Express.js",
    "MongoDB", "HTML", "CSS", "Python", "Java",
    "C++", "SQL", "MySQL", "Git", "GitHub",
    "AWS", "Docker", "TypeScript", "Bootstrap",
    "Tailwind CSS", "Firebase", "Flutter",
    "Machine Learning", "Data Structures",
    "Redux", "Next.js", "REST API"
  ];

  const jobText = jobDescription.toLowerCase();
  const userText = analyzerSkills.toLowerCase();

  const findSkills = (text) =>
    skillList.filter((skill) => {
      const escaped = skill.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`);
      return pattern.test(text);
    });

  const requiredSkills = findSkills(jobText);
  const userSkillList = findSkills(userText);

  const matched = requiredSkills.filter((skill) =>
    userSkillList.includes(skill)
  );

  const missing = requiredSkills.filter(
    (skill) => !userSkillList.includes(skill)
  );

  const score = requiredSkills.length
    ? Math.round((matched.length / requiredSkills.length) * 100)
    : null;

  setMatchResult({
    score,
    matched,
    missing,
    total: requiredSkills.length
  });
};
// SETTINGS STATE
const [settings, setSettings] = React.useState(() => {
  const savedSettings = localStorage.getItem("jobtrackSettings");

  return savedSettings
    ? JSON.parse(savedSettings)
    : {
        applicationUpdates: true,
        interviewReminders: true,
        weeklySummary: false,
      };
});

// SAVE SETTINGS
const handleSettingsChange = (name, value) => {
  setSettings((previous) => {
    const updated = {
      ...previous,
      [name]: value,
    };

    localStorage.setItem("jobtrackSettings", JSON.stringify(updated));

    return updated;
  });
};
const [isEditingProfile, setIsEditingProfile] = React.useState(false);
// UPDATE PROFILE FIELD
const handleProfileChange = (e) => {
  const { name, value } = e.target;

  setProfile((previous) => ({
    ...previous,
    [name]: value,
  }));
};

// SAVE PROFILE
const saveProfile = () => {
  localStorage.setItem("jobtrackProfile", JSON.stringify(profile));
  setIsEditingProfile(false);
  window.alert("Profile saved successfully!");
};
  // Load applications from MongoDB when the app first opens.
  React.useEffect(() => {
    const loadApplications = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getApplications();
        setApplications(data);
      } catch (err) {
        setError(err.message || "Unable to load applications.");
      } finally {
        setLoading(false);
      }
    };

    loadApplications();
  }, []);
// LOAD INTERVIEWS FROM MONGODB
React.useEffect(() => {
  const loadInterviews = async () => {
    try {
      setInterviewLoading(true);

      const data = await getInterviews();
      setInterviews(data);
    } catch (err) {
      setError(err.message || "Unable to load interviews.");
    } finally {
      setInterviewLoading(false);
    }
  };

  loadInterviews();
}, []);
// LOAD COMPANIES FROM MONGODB
React.useEffect(() => {
  const loadCompanies = async () => {
    try {
      const data = await getCompanies();
      setCompanies(data);
    } catch (err) {
      setError(err.message || "Unable to load companies.");
    }
  };

  loadCompanies();
}, []);
const resetForm = () => {
  setFormData({
    company: "",
    role: "",
    location: "",
    status: "Applied",
  });
  setEditIndex(null);
  setShowForm(false);
};
// CALENDAR HELPERS

const calendarYear = calendarDate.getFullYear();
const calendarMonth = calendarDate.getMonth();

const firstDayOfMonth = new Date(
  calendarYear,
  calendarMonth,
  1
).getDay();

const daysInMonth = new Date(
  calendarYear,
  calendarMonth + 1,
  0
).getDate();

const changeCalendarMonth = (direction) => {
  setCalendarDate(
    new Date(
      calendarYear,
      calendarMonth + direction,
      1
    )
  );
};

const getInterviewsForDate = (date) => {
  return interviews.filter((interview) => {
    if (!interview.date) return false;

    const interviewDate = new Date(interview.date);

    const interviewDateString = [
      interviewDate.getFullYear(),
      String(interviewDate.getMonth() + 1).padStart(2, "0"),
      String(interviewDate.getDate()).padStart(2, "0"),
    ].join("-");

    return interviewDateString === date;
  });
};

const selectedDateInterviews =
  getInterviewsForDate(selectedDate);

const upcomingInterviews = [...interviews]
  .filter((interview) => {
    if (!interview.date || interview.status !== "Scheduled") {
      return false;
    }

    const interviewDate = new Date(interview.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    interviewDate.setHours(0, 0, 0, 0);

    return interviewDate >= today;
  })
  .sort((a, b) => new Date(a.date) - new Date(b.date));
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      if (editIndex !== null) {
        const updatedApplication = await updateApplication(editIndex, formData);

        setApplications((previous) =>
          previous.map((app) =>
            app._id === editIndex ? updatedApplication : app
          )
        );
      } else {
        const savedApplication = await addApplication(formData);
        setApplications((previous) => [...previous, savedApplication]);
      }

      resetForm();
    } catch (err) {
      setError(err.message || "Unable to save application.");
      window.alert(err.message || "Unable to save application.");
    }
  };

  const handleEdit = (index) => {
    const application = applications[index];

    setFormData({
      company: application.company || "",
      role: application.role || "",
      location: application.location || "",
      status: application.status || "Applied",
    });
    setEditIndex(application._id);
    setShowForm(true);
  };

  const handleDelete = async (index) => {
    const application = applications[index];
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      setError("");
      await deleteApplication(application._id);
      setApplications((previous) =>
        previous.filter((app) => app._id !== application._id)
      );
    } catch (err) {
      setError(err.message || "Unable to delete application.");
      window.alert(err.message || "Unable to delete application.");
    }
  };

 
const openAddForm = () => {
  setFormData({
    company: "",
    role: "",
    location: "",
    status: "Applied",
  });

  setEditIndex(null);
  setShowForm(true);
};

// RESET INTERVIEW FORM
const resetInterviewForm = () => {
  setInterviewForm({
    company: "",
    role: "",
    date: "",
    time: "",
    type: "Online",
    round: "Technical",
    status: "Scheduled",
    notes: "",
  });

  setEditInterviewId(null);
  setShowInterviewForm(false);
};

// OPEN INTERVIEW PREPARATION
const openPreparation = (interview) => {
  setSelectedInterview(interview);
  setShowPreparation(true);
};

// CLOSE INTERVIEW PREPARATION
const closePreparation = () => {
  setShowPreparation(false);
  setSelectedInterview(null);
};

// UPDATE PREPARATION DATA
const handlePreparationChange = (field, value) => {
  setSelectedInterview((previous) => ({
    ...previous,
    [field]: value,
  }));
};

// SAVE PREPARATION DATA
const savePreparation = async () => {
  try {
    const updated = await updateInterview(
      selectedInterview._id,
      {
        ...selectedInterview,
      }
    );

    setInterviews((previous) =>
      previous.map((item) =>
        item._id === updated._id ? updated : item
      )
    );

    setSelectedInterview(updated);
    alert("Interview preparation saved successfully!");
  } catch (err) {
    setError(err.message || "Unable to save preparation.");
  }
};

// OPEN ADD INTERVIEW FORM
const openAddInterviewForm = () => {
  resetInterviewForm();
  setShowInterviewForm(true);
};

// SAVE OR UPDATE INTERVIEW
const handleInterviewSubmit = async (e) => {
  e.preventDefault();

  try {
    setError("");

    if (editInterviewId) {
      const updated = await updateInterview(
        editInterviewId,
        interviewForm
      );

      setInterviews((previous) =>
        previous.map((item) =>
          item._id === editInterviewId ? updated : item
        )
      );
    } else {
      const saved = await addInterview(interviewForm);

      setInterviews((previous) => [...previous, saved]);
    }

    resetInterviewForm();
  } catch (err) {
    setError(err.message || "Unable to save interview.");
  }
};

// EDIT INTERVIEW
const handleInterviewEdit = (interview) => {
  setInterviewForm({
    company: interview.company || "",
    role: interview.role || "",
    date: interview.date
      ? new Date(interview.date).toISOString().split("T")[0]
      : "",
    time: interview.time || "",
    type: interview.type || "Online",
    round: interview.round || "Technical",
    status: interview.status || "Scheduled",
    notes: interview.notes || "",
  });

  setEditInterviewId(interview._id);
  setShowInterviewForm(true);
};
// DELETE INTERVIEW
const handleInterviewDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this interview?")) {
    return;
  }

  try {
    await deleteInterview(id);

    setInterviews((previous) =>
      previous.filter((item) => item._id !== id)
    );
  } catch (err) {
    setError(err.message || "Unable to delete interview.");
  }
};
// RESET COMPANY FORM
const resetCompanyForm = () => {
  setCompanyForm({
    name: "",
    industry: "",
    location: "",
    website: "",
    notes: "",
  });

  setEditCompanyId(null);
  setShowCompanyForm(false);
};

// OPEN ADD COMPANY FORM
const openAddCompanyForm = () => {
  resetCompanyForm();
  setShowCompanyForm(true);
};

// SAVE OR UPDATE COMPANY
const handleCompanySubmit = async (e) => {
  e.preventDefault();

  try {
    setError("");

    if (editCompanyId) {
      const updated = await updateCompany(editCompanyId, companyForm);

      setCompanies((previous) =>
        previous.map((item) =>
          item._id === editCompanyId ? updated : item
        )
      );
    } else {
      const saved = await addCompany(companyForm);
      setCompanies((previous) => [...previous, saved]);
    }

    resetCompanyForm();
  } catch (err) {
    setError(err.message || "Unable to save company.");
  }
};

// EDIT COMPANY
const handleCompanyEdit = (company) => {
  setCompanyForm({
    name: company.name || "",
    industry: company.industry || "",
    location: company.location || "",
    website: company.website || "",
    notes: company.notes || "",
  });

  setEditCompanyId(company._id);
  setShowCompanyForm(true);
};

// DELETE COMPANY
const handleCompanyDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this company?")) {
    return;
  }

  try {
    await deleteCompany(id);

    setCompanies((previous) =>
      previous.filter((item) => item._id !== id)
    );
  } catch (err) {
    setError(err.message || "Unable to delete company.");
  }
};
// COMPANY PREPARATION TRACKER

const defaultCompanyTasks = [
  {
    category: "Aptitude",
    title: "Practice aptitude questions",
    completed: false,
  },
  {
    category: "Coding",
    title: "Practice coding problems",
    completed: false,
  },
  {
    category: "Technical",
    title: "Revise technical subjects",
    completed: false,
  },
  {
    category: "Company Research",
    title: "Research company and job role",
    completed: false,
  },
  {
    category: "HR Preparation",
    title: "Prepare HR interview questions",
    completed: false,
  },
];

const openCompanyPreparation = (company) => {
  setSelectedCompany({
    ...company,
    preparationTasks:
      company.preparationTasks?.length > 0
        ? company.preparationTasks
        : defaultCompanyTasks,
  });

  setShowCompanyPreparation(true);
};

const handleCompanyTaskToggle = (index) => {
  setSelectedCompany((previous) => ({
    ...previous,
    preparationTasks: previous.preparationTasks.map((task, i) =>
      i === index
        ? { ...task, completed: !task.completed }
        : task
    ),
  }));
};

const saveCompanyPreparation = async () => {
  try {
    const updated = await updateCompany(selectedCompany._id, {
      preparationTasks: selectedCompany.preparationTasks,
    });

    setCompanies((previous) =>
      previous.map((company) =>
        company._id === updated._id ? updated : company
      )
    );

    setShowCompanyPreparation(false);
    setSelectedCompany(null);

    window.alert("Company preparation saved successfully!");
  } catch (err) {
    setError(err.message || "Unable to save preparation.");
  }
};
  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        {/* JOBTRACK LOGO */}
        <div className="brand">
          <img
  src="/jobtrack-purple.png"
  alt="JobTrack Logo"
  className="brand-logo"
/>
        </div>

        <p className="menu-heading">WORKSPACE</p>

        <nav>
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`menu-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">

          <button
            className="menu-item"
            onClick={() => setActivePage("Settings")}
          >
            <Settings size={19} />
            Settings
          </button>

          <div className="profile-mini">
            <div className="avatar">S</div>

            <div>
              <strong>Student</strong>
              <span>Job Seeker</span>
            </div>
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* PROFESSIONAL TOP NAVBAR */}
        <header className="topbar">

          <div className="navbar-left">
            <div className="breadcrumb">
              Workspace <span>/</span>{" "}
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="navbar-right">

            {/* SEARCH */}
<div className="navbar-search">
  <Search size={18} />

  <input
    type="text"
    placeholder="Search pages..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Enter") {
        const pages = [
          "Dashboard",
          "Applications",
          "Interviews",
          "Companies",
          "Analytics",
          "My Profile",
          "Settings",
        ];

        const matchedPage = pages.find((page) =>
          page.toLowerCase().includes(searchQuery.trim().toLowerCase())
        );

        if (matchedPage) {
          setActivePage(matchedPage);
          setSearchQuery("");
        } else {
          window.alert("No matching page found!");
        }
      }
    }}
  />

  <span>Enter ↵</span>
</div>

            {/* NOTIFICATIONS */}
            <button
  className="navbar-notification"
  title="Notifications"
  aria-label="Notifications"
  onClick={() => setShowNotifications(!showNotifications)}
>
  <Bell size={20} />
  <span className="notification-dot"></span>
</button>

            {/* PROFILE */}
            <div className="navbar-profile">
  <div className="avatar">
    {profile.fullName
      ? profile.fullName.charAt(0).toUpperCase()
      : "S"}
  </div>

  <div className="navbar-user-info">
    <strong>{profile.fullName || "Student"}</strong>
    <span>Job Seeker</span>
  </div>
</div>

          </div>
          {showNotifications && (
  <div className="notification-panel">
    <div className="notification-panel-header">
      <strong>Notifications</strong>
      <button onClick={() => setShowNotifications(false)}>
        <X size={16} />
      </button>
    </div>

    <div className="notification-item">
      <Bell size={17} />
      <div>
        <strong>Welcome to JobTrack!</strong>
        <p>Keep your job applications and interviews updated.</p>
      </div>
    </div>

    <div className="notification-item">
      <CalendarDays size={17} />
      <div>
        <strong>Interview Reminder</strong>
        <p>Check your Interviews page for upcoming schedules.</p>
      </div>
    </div>
  </div>
)}
        </header>

        {error && (
          <p role="alert" style={{ color: "#c0392b", margin: "12px 0" }}>
            {error}
          </p>
        )}

        {loading && (
          <p style={{ margin: "12px 0" }}>Loading applications...</p>
        )}

        {/* DASHBOARD PAGE */}
        {activePage === "Dashboard" && (
          <>
            <section className="welcome-section">
              <div>
                <p className="eyebrow">YOUR CAREER WORKSPACE</p>
                <h1>Welcome back, Student! 👋</h1>
                <p>
                  Track your applications and stay focused on your career goals.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={openAddForm}
              >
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

                      <div className={`stat-icon ${stat.color}`}>
                        <Icon size={20} />
                      </div>
                    </div>

                    <h2>
  {stat.title === "Total Applications"
    ? totalApplications
    : stat.title === "Interviews"
    ? totalInterviews
    : stat.title === "Shortlisted"
    ? totalShortlisted
    : stat.title === "Rejected"
    ? totalRejected
    : 0}
</h2>

                    <p>
                      <span className="positive">{stat.change}</span>
                      {" "}from last month
                    </p>
                  </div>
                );
              })}
            </section>

            <section className="content-grid">

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Applications</h3>
                    <p>Your latest job application activity</p>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => setActivePage("Applications")}
                  >
                    View All →
                  </button>
                </div>

                {applications.map((app, index) => (
                  <div className="application-row" key={index}>
                    <div className="company-logo google">
                      {app.company.charAt(0).toUpperCase()}
                    </div>

                    <div className="company-info">
                      <strong>{app.role}</strong>
                      <span>
                        {app.company} · {app.location}
                      </span>
                    </div>

                    <span className={`status ${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>

                    <button
                      className="edit-button"
                      onClick={() => handleEdit(index)}
                      title="Edit Application"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(index)}
                      title="Delete Application"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="panel quick-panel">
                <h3>Quick Actions</h3>
                <p>Manage your career journey</p>

                <button
                  className="quick-action"
                  onClick={openAddForm}
                >
                  <Plus /> Add a new application
                </button>

                <button
                  className="quick-action"
                  onClick={() => setActivePage("Interviews")}
                >
                  <CalendarDays /> Schedule an interview
                </button>

                <button
                  className="quick-action"
                  onClick={() => setActivePage("My Profile")}
                >
                  <UserRound /> Update your profile
                </button>
              </div>

            </section>
          </>
        )}

        {/* APPLICATIONS PAGE */}
        {activePage === "Applications" && (
          <section className="applications-page">

            <div className="applications-header">
              <div>
                <p className="eyebrow">CAREER MANAGEMENT</p>
                <h1>My Applications</h1>
                <p>
                  Manage and track all your job applications in one place.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={openAddForm}
              >
                <Plus size={18} /> Add Application
              </button>
            </div>
            {/* JOB MATCH ANALYZER */}
<div className="job-match-panel">
  <div className="job-match-header">
    <div>
      <p className="eyebrow">SMART CAREER TOOL</p>
      <h2>Job Match Analyzer</h2>
      <p>Check how well your skills match a job description.</p>
    </div>
    <div className="job-match-icon">
      <ChartNoAxesColumn size={26} />
    </div>
  </div>

  <div className="job-match-inputs">
    <div className="job-match-field">
      <label>Job Description</label>
      <textarea
        placeholder="Paste the job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />
    </div>

    <div className="job-match-field">
      <label>Your Skills</label>
      <textarea
        placeholder="Example: React, JavaScript, HTML, CSS, MongoDB..."
        value={analyzerSkills}
        onChange={(e) => setAnalyzerSkills(e.target.value)}
      />
    </div>
  </div>

  <button
    className="primary-button"
    onClick={analyzeJobMatch}
  >
    Analyze Job Match
    <ArrowUpRight size={18} />
  </button>

  {matchResult && (
    <div className="job-match-result">
      {matchResult.total === 0 ? (
        <p>No recognized technical skills found in the job description. Try adding skills like React, JavaScript, or Python.</p>
      ) : (
        <>
          <h3>Your Match Results</h3>
          <h2>{matchResult.score}% Match</h2>

          <p>
            {matchResult.score >= 75
              ? "Great match! Your skills align well with this job."
              : matchResult.score >= 50
              ? "Good match! You can improve by learning the missing skills."
              : "Keep learning! Focus on the missing skills to improve your match."}
          </p>

          <div className="match-skills">
            <div>
              <strong>Matched Skills</strong>
              <div>
                {matchResult.matched.length > 0
                  ? matchResult.matched.map((skill) => (
                      <span className="match-skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))
                  : "No matching skills yet."}
              </div>
            </div>

            <div>
              <strong>Skills to Improve</strong>
              <div>
                {matchResult.missing.length > 0
                  ? matchResult.missing.map((skill) => (
                      <span className="missing-skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))
                  : "You have all recognized required skills!"}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )}
</div>
            <div className="applications-table-panel">

              <div className="applications-table-heading">
                <div>
                  <h3>All Applications</h3>
                  <p>{applications.length} applications found</p>
                </div>
              </div>

              <div className="table-responsive">
                <table className="applications-table">

                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Job Role</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {applications.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="empty-applications">
                          No applications found. Add your first application!
                        </td>
                      </tr>
                    ) : (
                      applications.map((app, index) => (
                        <tr key={index}>
                          <td>
                            <div className="table-company">
                              <div className="table-company-logo">
                                {app.company.charAt(0).toUpperCase()}
                              </div>

                              <strong>{app.company}</strong>
                            </div>
                          </td>

                          <td>{app.role}</td>
                          <td>{app.location}</td>

                          <td>
                            <span className={`status ${app.status.toLowerCase()}`}>
                              {app.status}
                            </span>
                          </td>

                          <td>
                            <div className="table-actions">

                              <button
                                className="edit-button"
                                title="Edit Application"
                                onClick={() => handleEdit(index)}
                              >
                                <Pencil size={17} />
                              </button>

                              <button
                                className="delete-button"
                                title="Delete Application"
                                onClick={() => handleDelete(index)}
                              >
                                <Trash2 size={17} />
                              </button>

                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>

                </table>
              </div>
            </div>

          </section>
        )}

        
{/* INTERVIEWS PAGE */}
{activePage === "Interviews" && (
  <section className="applications-page">

    <div className="applications-header">
      <div>
        <p className="eyebrow">CAREER MANAGEMENT</p>
        <h1>Interview Management</h1>
        <p>Prepare, organize and track all your interviews.</p>
      </div>

      <button
        className="primary-button"
        onClick={openAddInterviewForm}
      >
        <Plus size={18} /> Add Interview
      </button>
    </div>

    {/* INTERVIEW OVERVIEW */}
    <section className="stats-grid">

      <div className="stat-card">
        <div className="stat-top">
          <span>Total Interviews</span>
          <div className="stat-icon purple">
            <CalendarDays size={20} />
          </div>
        </div>
        <h2>{interviews.length}</h2>
        <p>All scheduled interviews</p>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Upcoming</span>
          <div className="stat-icon blue">
            <CalendarDays size={20} />
          </div>
        </div>
        <h2>
          {interviews.filter(
            (item) => item.status === "Scheduled"
          ).length}
        </h2>
        <p>Waiting to happen</p>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Completed</span>
          <div className="stat-icon green">
            <ArrowUpRight size={20} />
          </div>
        </div>
        <h2>
          {interviews.filter(
            (item) => item.status === "Completed"
          ).length}
        </h2>
        <p>Successfully completed</p>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Cancelled</span>
          <div className="stat-icon orange">
            <CalendarDays size={20} />
          </div>
        </div>
        <h2>
          {interviews.filter(
            (item) => item.status === "Cancelled"
          ).length}
        </h2>
        <p>Cancelled interviews</p>
      </div>

   
    </section>

    {/* CALENDAR AND UPCOMING INTERVIEWS */}
    <div className="interview-calendar-layout">

      {/* MONTHLY CALENDAR */}
      <div className="interview-calendar-panel">

        <div className="calendar-heading">
          <div>
            <h3>Interview Calendar</h3>
            <p>Manage your interview schedule</p>
          </div>

          <div className="calendar-navigation">
            <button onClick={() => changeCalendarMonth(-1)}>
              <ChevronLeft size={18} />
            </button>

            <button onClick={() => changeCalendarMonth(1)}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <h2 className="calendar-month-title">
          {calendarDate.toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          })}
        </h2>

        <div className="calendar-grid">

          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
            (day) => (
              <div className="calendar-weekday" key={day}>
                {day}
              </div>
            )
          )}

          {Array.from({ length: firstDayOfMonth }).map((_, index) => (
            <div className="calendar-day empty" key={`empty-${index}`} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;

            const dateString = [
              calendarYear,
              String(calendarMonth + 1).padStart(2, "0"),
              String(day).padStart(2, "0"),
            ].join("-");

            const dayInterviews = getInterviewsForDate(dateString);

            const isSelected = selectedDate === dateString;

            const isToday =
              new Date().getFullYear() === calendarYear &&
              new Date().getMonth() === calendarMonth &&
              new Date().getDate() === day;

            return (
              <button
                key={day}
                className={`calendar-day ${
                  isSelected ? "selected" : ""
                } ${isToday ? "today" : ""}`}
                onClick={() => setSelectedDate(dateString)}
              >
                <span>{day}</span>

                {dayInterviews.length > 0 && (
                  <span className="calendar-event-dot" />
                )}
              </button>
            );
          })}

        </div>

        <div className="calendar-legend">
          <span className="calendar-event-dot" />
          <span>Interview scheduled</span>
        </div>

        <div className="selected-date-section">
          <h4>
            Interviews on{" "}
            {new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
              "en-IN",
              {
                day: "numeric",
                month: "long",
                year: "numeric",
              }
            )}
          </h4>

          {selectedDateInterviews.length === 0 ? (
            <p className="no-calendar-interviews">
              No interviews scheduled for this date.
            </p>
          ) : (
            selectedDateInterviews.map((interview) => (
              <div
                className="selected-interview-card"
                key={interview._id}
                onClick={() => handleInterviewEdit(interview)}
              >
                <strong>{interview.company}</strong>
                <span>{interview.role}</span>
                <small>{interview.time} · {interview.round}</small>
              </div>
            ))
          )}
        </div>

      </div>

      {/* UPCOMING INTERVIEWS */}
      <div className="upcoming-interviews-panel">

        <div className="upcoming-heading">
          <div>
            <h3>Upcoming Interviews</h3>
            <p>Your next scheduled interviews</p>
          </div>

          <CalendarDays size={22} />
        </div>

        {upcomingInterviews.length === 0 ? (
          <div className="no-upcoming-interviews">
            <CalendarDays size={35} />
            <p>No upcoming interviews</p>
            <span>Add an interview to see it here.</span>
          </div>
        ) : (
          <div className="upcoming-interviews-list">

            {upcomingInterviews.slice(0, 6).map((interview) => (
              <div
                className="upcoming-interview-card"
                key={interview._id}
                onClick={() => handleInterviewEdit(interview)}
              >
                <div className="upcoming-date-box">
                  <strong>
                    {new Date(interview.date).getDate()}
                  </strong>
                  <span>
                    {new Date(interview.date).toLocaleDateString(
                      "en-IN",
                      { month: "short" }
                    )}
                  </span>
                </div>

                <div className="upcoming-interview-info">
                  <strong>{interview.company}</strong>
                  <span>{interview.role}</span>
                  <small>
                    <Clock size={13} />
                    {interview.time}
                  </small>
                </div>

                <span className="upcoming-arrow">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>

    {/* INTERVIEW TABLE */}
    <div className="applications-table-panel">

      <div className="applications-table-heading">
        <div>
          <h3>All Interviews</h3>
          <p>{interviews.length} interviews found</p>
        </div>
      </div>

      {interviewLoading ? (
        <p style={{ padding: "25px" }}>Loading interviews...</p>
      ) : (

        <div className="table-responsive">
          <table className="applications-table">

            <thead>
              <tr>
                <th>Company</th>
                <th>Job Role</th>
                <th>Date</th>
                <th>Time</th>
                <th>Type</th>
                <th>Round</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {interviews.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-applications">
                    No interviews found. Schedule your first interview!
                  </td>
                </tr>
              ) : (

                interviews.map((interview) => (
                  <tr key={interview._id}>

                    <td>
                      <div className="table-company">
                        <div className="table-company-logo">
                          {interview.company?.charAt(0).toUpperCase()}
                        </div>
                        <strong>{interview.company}</strong>
                      </div>
                    </td>

                    <td>{interview.role}</td>

                    <td>
                      {interview.date
                        ? new Date(interview.date).toLocaleDateString("en-IN")
                        : "-"}
                    </td>

                    <td>{interview.time}</td>

                    <td>{interview.type}</td>

                    <td>{interview.round}</td>

                    <td>
                      <span
                        className={`status ${interview.status?.toLowerCase()}`}
                      >
                        {interview.status}
                      </span>
                    </td>

                    <td>
                      <div className="table-actions">
                        <button
  className="prepare-button"
  title="Prepare for Interview"
  onClick={() => openPreparation(interview)}
>
  <BookOpen size={17} />
</button>
                        <button
                          className="edit-button"
                          title="Edit Interview"
                          onClick={() => handleInterviewEdit(interview)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="delete-button"
                          title="Delete Interview"
                          onClick={() => handleInterviewDelete(interview._id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))

              )}

            </tbody>
          </table>
        </div>

      )}

    </div>

  </section>
)}

{/* COMPANIES PAGE */}
{activePage === "Companies" && (
  <section className="company-hub">

    <div className="company-hub-header">
      <div>
        <p className="eyebrow">CAREER INTELLIGENCE CENTER</p>
        <h1>Company Hub</h1>
        <p>Discover, research and prepare for your dream companies.</p>
      </div>

      <button className="primary-button" onClick={openAddCompanyForm}>
        <Plus size={18} /> Add Company
      </button>
    </div>

    {/* OVERVIEW CARDS */}
    <div className="company-stats-grid">

      <div className="company-stat-card">
        <div className="company-stat-icon purple">
          <Building2 size={21} />
        </div>
        <div>
          <h2>{companies.length}</h2>
          <p>Tracked Companies</p>
        </div>
      </div>

      <div className="company-stat-card">
        <div className="company-stat-icon blue">
          <BookOpen size={21} />
        </div>
        <div>
          <h2>{companies.filter(c => c.notes?.trim()).length}</h2>
          <p>Research Added</p>
        </div>
      </div>

      <div className="company-stat-card">
        <div className="company-stat-icon orange">
          <MapPin size={21} />
        </div>
        <div>
          <h2>{companies.filter(c => c.location?.trim()).length}</h2>
          <p>Locations Added</p>
        </div>
      </div>

      <div className="company-stat-card">
        <div className="company-stat-icon green">
          <ArrowUpRight size={21} />
        </div>
        <div>
          <h2>{companies.filter(c => c.website?.trim()).length}</h2>
          <p>Company Websites</p>
        </div>
      </div>

    </div>

    {/* COMPANY COLLECTION */}
    <div className="company-collection-header">
      <div>
        <h2>My Target Companies</h2>
        <p>Your personal list of companies to explore and prepare for.</p>
      </div>
      <span>{companies.length} Companies</span>
    </div>

    {companies.length === 0 ? (
      <div className="company-empty-state">
        <Building2 size={42} />
        <h3>Your company hub is waiting!</h3>
        <p>Add companies you want to work with and start building your career list.</p>
        <button className="primary-button" onClick={openAddCompanyForm}>
          <Plus size={18} /> Add Your First Company
        </button>
      </div>
    ) : (

      <div className="company-cards-grid">
        {companies.map((company) => (

          <div className="company-hub-card" key={company._id}>

            <div className="company-card-top">
              <div className="company-card-logo">
                {company.name?.charAt(0).toUpperCase()}
              </div>

              <div className="company-card-actions">
                <button
                  className="edit-button"
                  title="Edit Company"
                  onClick={() => handleCompanyEdit(company)}
                >
                  <Pencil size={17} />
                </button>

                <button
                  className="delete-button"
                  title="Delete Company"
                  onClick={() => handleCompanyDelete(company._id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>

            <h3>{company.name}</h3>
            <p className="company-industry">
              {company.industry || "Industry not added"}
            </p>

            <div className="company-card-details">
              <div>
                <MapPin size={16} />
                <span>{company.location || "Location not added"}</span>
              </div>

              <div>
                <BookOpen size={16} />
                <span>
                  {company.notes?.trim() ? "Research notes added" : "Research pending"}
                </span>
              </div>
            </div>
              <button
  className="prepare-button"
  onClick={() => openCompanyPreparation(company)}
>
  <BookOpen size={16} />
  Prepare
</button>
            <div className="company-card-footer">
              {company.website ? (
                <a
                  href={company.website.startsWith("http") ? company.website : `https://${company.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="company-website-link"
                >
                  Visit Website <ArrowUpRight size={15} />
                </a>
              ) : (
                <span className="company-no-website">No website added</span>
              )}
            </div>

          </div>

        ))}
      </div>

    )}

  </section>
)}


{/* ANALYTICS PAGE */}
{activePage === "Analytics" && (
  <section className="applications-page">

    <div className="applications-header">
      <div>
        <p className="eyebrow">CAREER INSIGHTS</p>
        <h1>Analytics Overview</h1>
        <p>Understand your job search progress and preparation.</p>
      </div>
    </div>

    {/* ANALYTICS SUMMARY */}
    <div className="stats-grid">

      <div className="stat-card">
        <div className="stat-top">
          <span>Total Applications</span>
          <div className="stat-icon purple">
            <BriefcaseBusiness size={20} />
          </div>
        </div>
        <h2>{totalApplications}</h2>
        <p>Applications submitted</p>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Total Interviews</span>
          <div className="stat-icon blue">
            <CalendarDays size={20} />
          </div>
        </div>
        <h2>{totalInterviews}</h2>
        <p>Interviews recorded</p>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Shortlisting Rate</span>
          <div className="stat-icon green">
            <ArrowUpRight size={20} />
          </div>
        </div>
        <h2>{applicationSuccessRate}%</h2>
        <p>Applications shortlisted</p>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Companies Tracked</span>
          <div className="stat-icon orange">
            <Building2 size={20} />
          </div>
        </div>
        <h2>{companies.length}</h2>
        <p>Companies in your hub</p>
      </div>

    </div>

    {/* APPLICATION STATUS BREAKDOWN */}
    <div className="applications-table-panel">
      <div className="applications-table-heading">
        <div>
          <h3>Application Status Breakdown</h3>
          <p>Track the status of your applications.</p>
        </div>
      </div>

      <div style={{ padding: "25px" }}>
        {applicationStatusCounts.map((item) => (
          <div key={item.label} style={{ marginBottom: "22px" }}>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px"
            }}>
              <strong>{item.label}</strong>
              <span>{item.count}</span>
            </div>

            <div style={{
              height: "10px",
              background: "#eeeaf5",
              borderRadius: "20px",
              overflow: "hidden"
            }}>
              <div style={{
                width: `${totalApplications
                  ? (item.count / totalApplications) * 100
                  : 0}%`,
                height: "100%",
                background: "#7662d5",
                borderRadius: "20px",
                transition: "width 0.3s"
              }} />
            </div>

          </div>
        ))}
      </div>
    </div>

    {/* INTERVIEW AND PREPARATION INSIGHTS */}
    <div className="stats-grid" style={{ marginTop: "25px" }}>

      <div className="stat-card">
        <div className="stat-top">
          <span>Upcoming Interviews</span>
          <div className="stat-icon blue">
            <Clock size={20} />
          </div>
        </div>
        <h2>{totalUpcomingInterviews}</h2>
        <p>Scheduled for upcoming dates</p>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Completed Interviews</span>
          <div className="stat-icon green">
            <CalendarDays size={20} />
          </div>
        </div>
        <h2>{totalCompletedInterviews}</h2>
        <p>Interviews completed</p>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Preparation Tasks</span>
          <div className="stat-icon purple">
            <BookOpen size={20} />
          </div>
        </div>
        <h2>{completedPreparationTasks}/{totalPreparationTasks}</h2>
        <p>Company tasks completed</p>
      </div>

    </div>

  </section>
)}

{/* MY PROFILE PAGE */}
{activePage === "My Profile" && (
  <section className="applications-page profile-page">

    <div className="applications-header">
      <div>
        <p className="eyebrow">PERSONAL WORKSPACE</p>
        <h1>My Profile</h1>
        <p>Manage your personal details and career information.</p>
      </div>

      <button
  className="add-button"
  onClick={() => setIsEditingProfile(!isEditingProfile)}
>
  {isEditingProfile ? (
    <>
      <X size={17} />
      Cancel Editing
    </>
  ) : (
    <>
      <Pencil size={17} />
      Edit Profile
    </>
  )}
</button>
    </div>

    <div className="applications-table-panel profile-card">

      <h3>Personal & Contact Information</h3>

      <div className="profile-form-grid">

        {[
          { label: "Full Name", name: "fullName", placeholder: "Enter your name" },
          { label: "Email Address", name: "email", placeholder: "Enter your email" },
          { label: "Phone Number", name: "phone", placeholder: "Enter your phone number" },
          { label: "College Name", name: "college", placeholder: "Enter your college" },
          { label: "Degree / Branch", name: "degree", placeholder: "e.g. B.E. Computer Engineering" },
          { label: "Graduation Year", name: "graduationYear", placeholder: "e.g. 2027" },
        ].map((field) => (
          <div className="form-group" key={field.name}>
            <label>{field.label}</label>
            <input
              type="text"
              name={field.name}
              placeholder={field.placeholder}
              value={profile[field.name]}
              onChange={handleProfileChange}
              disabled={!isEditingProfile}
            />
          </div>
        ))}

      </div>

      <div className="form-group" style={{ marginTop: "25px" }}>
        <label>Technical Skills</label>
        <textarea
          name="skills"
          placeholder="Enter your technical skills..."
          value={profile.skills}
          onChange={handleProfileChange}
          disabled={!isEditingProfile}
          rows="3"
        />
      </div>

      <div className="form-group" style={{ marginTop: "20px" }}>
        <label>Career Objective</label>
        <textarea
          name="careerObjective"
          placeholder="Write your career objective..."
          value={profile.careerObjective}
          onChange={handleProfileChange}
          disabled={!isEditingProfile}
          rows="4"
        />
      </div>

      {isEditingProfile && (
        <button
          className="add-button"
          style={{ marginTop: "22px" }}
          onClick={saveProfile}
        >
          Save Profile
        </button>
      )}

    </div>
  </section>
)}

{/* SETTINGS PAGE */}
{activePage === "Settings" && (
  <section className="applications-page settings-page">

    <div className="applications-header">
      <div>
        <p className="eyebrow">PERSONAL WORKSPACE</p>
        <h1>Settings</h1>
        <p>Customize your JobTrack experience and preferences.</p>
      </div>
    </div>

    {/* ACCOUNT PREFERENCES */}
    <div className="settings-card">
      <div className="settings-card-heading">
        <div className="settings-icon purple">
          <UserRound size={21} />
        </div>
        <div>
          <h3>Account Preferences</h3>
          <p>Your personal account information.</p>
        </div>
      </div>

      <div className="settings-detail">
        <div>
          <span>Full Name</span>
          <strong>{profile.fullName || "Not provided"}</strong>
        </div>
        <div>
          <span>Email Address</span>
          <strong>{profile.email || "Not provided"}</strong>
        </div>
        <div>
          <span>Account Type</span>
          <strong>Student / Job Seeker</strong>
        </div>
      </div>

      <button
        className="settings-action-button"
        onClick={() => {
          setActivePage("My Profile");
          setIsEditingProfile(true);
        }}
      >
        <Pencil size={16} />
        Edit Profile
      </button>
    </div>

    {/* NOTIFICATION PREFERENCES */}
    <div className="settings-card">
      <div className="settings-card-heading">
        <div className="settings-icon blue">
          <Bell size={21} />
        </div>
        <div>
          <h3>Notification Preferences</h3>
          <p>Choose which reminders you want to enable.</p>
        </div>
      </div>

      <div className="settings-option">
        <div>
          <strong>Application Updates</strong>
          <p>Keep track of your application progress.</p>
        </div>
        <input
          type="checkbox"
          checked={settings.applicationUpdates}
          onChange={(e) =>
            handleSettingsChange("applicationUpdates", e.target.checked)
          }
        />
      </div>

      <div className="settings-option">
        <div>
          <strong>Interview Reminders</strong>
          <p>Enable reminders for scheduled interviews.</p>
        </div>
        <input
          type="checkbox"
          checked={settings.interviewReminders}
          onChange={(e) =>
            handleSettingsChange("interviewReminders", e.target.checked)
          }
        />
      </div>

      <div className="settings-option">
        <div>
          <strong>Weekly Career Summary</strong>
          <p>Enable your weekly progress summary preference.</p>
        </div>
        <input
          type="checkbox"
          checked={settings.weeklySummary}
          onChange={(e) =>
            handleSettingsChange("weeklySummary", e.target.checked)
          }
        />
      </div>
    </div>

    {/* APPEARANCE */}
    <div className="settings-card">
      <div className="settings-card-heading">
        <div className="settings-icon purple">
          <Settings size={21} />
        </div>
        <div>
          <h3>Appearance</h3>
          <p>Your current application appearance.</p>
        </div>
      </div>

      <div className="settings-option">
        <div>
          <strong>Light Theme</strong>
          <p>JobTrack uses its professional light lavender theme.</p>
        </div>
        <span className="settings-active-label">Active</span>
      </div>
    </div>

    {/* PRIVACY AND SECURITY */}
    <div className="settings-card">
      <div className="settings-card-heading">
        <div className="settings-icon green">
          <BookOpen size={21} />
        </div>
        <div>
          <h3>Privacy & Data</h3>
          <p>Understand how your JobTrack information is stored.</p>
        </div>
      </div>

      <div className="settings-option privacy-option">
        <div>
          <strong>Profile Information</strong>
          <p>Your profile and preferences are stored in this browser's local storage.</p>
        </div>
        <span className="settings-active-label">Local</span>
      </div>

      <div className="settings-option privacy-option">
        <div>
          <strong>Career Information</strong>
          <p>Applications, interviews and companies are managed through MongoDB.</p>
        </div>
        <span className="settings-active-label">Database</span>
      </div>
    </div>

    <div className="settings-footer-note">
      <BookOpen size={17} />
      <span>JobTrack · Your career journey, organized in one place.</span>
    </div>

  </section>
)}

{/* OTHER PAGES */}
{![
  "Dashboard",
  "Applications",
  "Interviews",
  "Companies",
  "Analytics",
  "My Profile",
  "Settings"
].includes(activePage) && (
  <section className="applications-page">
    <div className="applications-header">
      <div>
        <p className="eyebrow">JOBTRACK WORKSPACE</p>
        <h1>{activePage}</h1>
        <p>This section will be available soon.</p>
      </div>
    </div>
  </section>
)}


        {/* ADD / EDIT MODAL */}
        {showForm && (
          <div className="modal-overlay">

            <div className="application-modal">

              <div className="modal-heading">
                <div>
                  <h2>
                    {editIndex !== null
                      ? "Edit Application"
                      : "Add New Application"}
                  </h2>

                  <p>
                    Enter the details of the job you applied for.
                  </p>
                </div>

                <button
                  className="close-button"
                  onClick={resetForm}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>

                <label>Company Name</label>
                <input
                  required
                  placeholder="e.g. Google"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      company: e.target.value,
                    })
                  }
                />

                <label>Job Role</label>
                <input
                  required
                  placeholder="e.g. Frontend Developer"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      role: e.target.value,
                    })
                  }
                />

                <label>Location</label>
                <input
                  required
                  placeholder="e.g. Mumbai"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      location: e.target.value,
                    })
                  }
                />

                <label>Application Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value,
                    })
                  }
                >
                  <option value="Applied">Applied</option>
<option value="Online Assessment">Online Assessment</option>
<option value="Interview">Interview</option>
<option value="Shortlisted">Shortlisted</option>
<option value="Rejected">Rejected</option>
<option value="Offer Received">Offer Received</option>
                   </select>

                <button
                  type="submit"
                  className="primary-button submit-button"
                >
                  {editIndex !== null
                    ? "Update Application"
                    : "Save Application"}
                </button>

              </form>
            </div>
          </div>
        )}
        
{/* ADD / EDIT INTERVIEW MODAL */}
{showInterviewForm && (
  <div className="modal-overlay">

    <div className="application-modal">

      <div className="modal-heading">
        <div>
          <h2>
            {editInterviewId
              ? "Edit Interview"
              : "Schedule New Interview"}
          </h2>

          <p>Enter your interview details below.</p>
        </div>

        <button
          type="button"
          className="close-button"
          onClick={resetInterviewForm}
        >
          ×
        </button>
      </div>

      <form onSubmit={handleInterviewSubmit}>

        <label>Company Name</label>
        <input
          required
          placeholder="e.g. Google"
          value={interviewForm.company}
          onChange={(e) =>
            setInterviewForm({
              ...interviewForm,
              company: e.target.value,
            })
          }
        />

        <label>Job Role</label>
        <input
          required
          placeholder="e.g. Software Developer"
          value={interviewForm.role}
          onChange={(e) =>
            setInterviewForm({
              ...interviewForm,
              role: e.target.value,
            })
          }
        />

        <label>Interview Date</label>
        <input
          required
          type="date"
          value={interviewForm.date}
          onChange={(e) =>
            setInterviewForm({
              ...interviewForm,
              date: e.target.value,
            })
          }
        />

        <label>Interview Time</label>
        <input
          required
          type="time"
          value={interviewForm.time}
          onChange={(e) =>
            setInterviewForm({
              ...interviewForm,
              time: e.target.value,
            })
          }
        />

        <label>Interview Type</label>
        <select
          value={interviewForm.type}
          onChange={(e) =>
            setInterviewForm({
              ...interviewForm,
              type: e.target.value,
            })
          }
        >
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
        </select>

        <label>Interview Round</label>
        <input
          required
          placeholder="e.g. Technical / HR / Managerial"
          value={interviewForm.round}
          onChange={(e) =>
            setInterviewForm({
              ...interviewForm,
              round: e.target.value,
            })
          }
        />

        <label>Interview Status</label>
        <select
          value={interviewForm.status}
          onChange={(e) =>
            setInterviewForm({
              ...interviewForm,
              status: e.target.value,
            })
          }
        >
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <label>Notes (Optional)</label>
        <textarea
          placeholder="Add interview preparation notes..."
          rows="3"
          value={interviewForm.notes}
          onChange={(e) =>
            setInterviewForm({
              ...interviewForm,
              notes: e.target.value,
            })
          }
        />

        <button
          type="submit"
          className="primary-button submit-button"
        >
          {editInterviewId
            ? "Update Interview"
            : "Save Interview"}
        </button>

      </form>
    </div>
  </div>
)}
{/* ADD / EDIT COMPANY MODAL */}
{showCompanyForm && (
  <div className="modal-overlay">
    <div className="application-modal">

      <div className="modal-heading">
        <div>
          <h2>
            {editCompanyId ? "Edit Company" : "Add New Company"}
          </h2>
          <p>Enter company details below.</p>
        </div>

        <button
          type="button"
          className="close-button"
          onClick={resetCompanyForm}
        >
          ×
        </button>
      </div>

      <form onSubmit={handleCompanySubmit}>

        <label>Company Name</label>
        <input
          required
          placeholder="e.g. Google"
          value={companyForm.name}
          onChange={(e) =>
            setCompanyForm({ ...companyForm, name: e.target.value })
          }
        />

        <label>Industry</label>
        <input
          placeholder="e.g. Information Technology"
          value={companyForm.industry}
          onChange={(e) =>
            setCompanyForm({ ...companyForm, industry: e.target.value })
          }
        />

        <label>Location</label>
        <input
          placeholder="e.g. Mumbai"
          value={companyForm.location}
          onChange={(e) =>
            setCompanyForm({ ...companyForm, location: e.target.value })
          }
        />

        <label>Website</label>
        <input
          placeholder="e.g. https://google.com"
          value={companyForm.website}
          onChange={(e) =>
            setCompanyForm({ ...companyForm, website: e.target.value })
          }
        />

        <label>Notes (Optional)</label>
        <textarea
          rows="3"
          placeholder="Add company details..."
          value={companyForm.notes}
          onChange={(e) =>
            setCompanyForm({ ...companyForm, notes: e.target.value })
          }
        />

        <button
          type="submit"
          className="primary-button submit-button"
        >
          {editCompanyId ? "Update Company" : "Save Company"}
        </button>

      </form>
    </div>
  </div>
)}
{/* COMPANY PREPARATION TRACKER MODAL */}
{showCompanyPreparation && selectedCompany && (
  <div className="modal-overlay">
    <div className="modal-content company-preparation-modal">

      <div className="modal-header">
        <div>
          <h2>{selectedCompany.name} Preparation</h2>
          <p>Track your preparation progress.</p>
        </div>

        <button
          onClick={() => {
            setShowCompanyPreparation(false);
            setSelectedCompany(null);
          }}
        >
          ×
        </button>
      </div>

      <div className="preparation-progress">
        <h3>Preparation Progress</h3>

        <p>
          {selectedCompany.preparationTasks.filter(
            (task) => task.completed
          ).length} / {selectedCompany.preparationTasks.length} tasks completed
        </p>

        <div
          style={{
            background: "#e8e5f0",
            height: "10px",
            borderRadius: "10px",
            overflow: "hidden",
            marginTop: "10px",
          }}
        >
          <div
            style={{
              width: `${
                selectedCompany.preparationTasks.length
                  ? (selectedCompany.preparationTasks.filter(
                      (task) => task.completed
                    ).length /
                      selectedCompany.preparationTasks.length) *
                    100
                  : 0
              }%`,
              background: "#7662d5",
              height: "100%",
              transition: "width 0.3s",
            }}
          />
        </div>
      </div>

      <div className="company-preparation-tasks">
        {selectedCompany.preparationTasks.map((task, index) => (
          <div className="preparation-task" key={index}>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleCompanyTaskToggle(index)}
              />

              <span>
                <strong>{task.category}</strong>
                <br />
                {task.title}
              </span>
            </label>
          </div>
        ))}
      </div>

      <button
        className="primary-button"
        onClick={saveCompanyPreparation}
      >
        Save Preparation
      </button>

    </div>
  </div>
)}
{/* INTERVIEW PREPARATION MODAL */}
{showPreparation && selectedInterview && (
  <div className="modal-overlay">
    <div className="application-modal preparation-modal">

      <div className="modal-heading">
        <div>
          <p className="eyebrow">INTERVIEW PREPARATION</p>
          <h2>{selectedInterview.company}</h2>
          <p>{selectedInterview.role} · {selectedInterview.round} Round</p>
        </div>

        <button
          className="close-button"
          onClick={closePreparation}
        >
          ×
        </button>
      </div>
      {/* PREPARATION PROGRESS */}
{(() => {
  const tasks = selectedInterview.preparationTasks || [];
  const completed = tasks.filter((task) => task.completed).length;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <div className="preparation-progress">
      <div className="progress-heading">
        <h3>Preparation Progress</h3>
        <strong>{completed}/{tasks.length}</strong>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p>{progress}% of preparation tasks completed</p>
    </div>
  );
})()}
      {/* PREPARATION TASKS */}
      <div className="preparation-section">
        <h3>Preparation Checklist</h3>
        <p>Track the things you need to prepare.</p>

        {(selectedInterview.preparationTasks || []).map(
          (task, index) => (
            <div className="preparation-task" key={index}>
              <label>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={(e) => {
                    const updatedTasks = [
                      ...selectedInterview.preparationTasks,
                    ];

                    updatedTasks[index] = {
                      ...updatedTasks[index],
                      completed: e.target.checked,
                    };

                    handlePreparationChange(
                      "preparationTasks",
                      updatedTasks
                    );
                  }}
                />

                <span className={task.completed ? "task-completed" : ""}>
                  {task.task}
                </span>
              </label>

              <button
                type="button"
                className="remove-task-button"
                onClick={() => {
                  const updatedTasks =
                    selectedInterview.preparationTasks.filter(
                      (_, i) => i !== index
                    );

                  handlePreparationChange(
                    "preparationTasks",
                    updatedTasks
                  );
                }}
              >
                ×
              </button>
            </div>
          )
        )}
         <button
  type="button"
  className="template-button"
  onClick={() => {
    const templates = {
      Technical: [
        "Revise data structures and algorithms",
        "Practice coding problems",
        "Revise core technical concepts",
        "Prepare project explanations",
      ],
      HR: [
        "Prepare self introduction",
        "Practice strengths and weaknesses",
        "Prepare career goals",
        "Research company culture",
      ],
      Managerial: [
        "Prepare leadership examples",
        "Practice problem-solving scenarios",
        "Prepare teamwork examples",
        "Research company strategy",
      ],
    };

    const selectedTemplate = prompt(
      "Choose a template: Technical, HR, or Managerial"
    );

    const tasks = templates[selectedTemplate];

    if (!tasks) {
      if (selectedTemplate !== null) {
        alert("Please enter Technical, HR, or Managerial.");
      }
      return;
    }

    handlePreparationChange(
      "preparationTasks",
      [
        ...(selectedInterview.preparationTasks || []),
        ...tasks.map((task) => ({
          task,
          completed: false,
        })),
      ]
    );
  }}
>
  <BookOpen size={16} />
  Use Preparation Template
</button>
        <button
          type="button"
          className="add-task-button"
          onClick={() => {
            const task = prompt("Enter a preparation task:");

            if (!task || !task.trim()) return;

            handlePreparationChange(
              "preparationTasks",
              [
                ...(selectedInterview.preparationTasks || []),
                {
                  task: task.trim(),
                  completed: false,
                },
              ]
            );
          }}
        >
          <Plus size={16} /> Add Preparation Task
        </button>
      </div>

      {/* COMPANY RESEARCH */}
      <div className="preparation-section">
        <h3>Company Research Notes</h3>

        <textarea
          rows="4"
          placeholder="Write about the company, its products, culture, and technologies..."
          value={selectedInterview.companyNotes || ""}
          onChange={(e) =>
            handlePreparationChange("companyNotes", e.target.value)
          }
        />
      </div>

      {/* QUESTIONS */}
      <div className="preparation-section">
        <h3>Questions to Ask</h3>

        <textarea
          rows="3"
          placeholder="Write questions you want to ask the interviewer..."
          value={selectedInterview.questionsToAsk || ""}
          onChange={(e) =>
            handlePreparationChange("questionsToAsk", e.target.value)
          }
        />
      </div>

      {/* FEEDBACK */}
      <div className="preparation-section">
        <h3>Interview Feedback</h3>

        <textarea
          rows="3"
          placeholder="After your interview, record your experience and feedback..."
          value={selectedInterview.feedback || ""}
          onChange={(e) =>
            handlePreparationChange("feedback", e.target.value)
          }
        />
      </div>

      {/* SAVE BUTTON */}
      <button
        className="primary-button submit-button"
        onClick={savePreparation}
      >
        Save Preparation
      </button>

    </div>
  </div>
)}
        <footer>
          © 2026 JobTrack. Built for your career journey.
        </footer>

      </main>
    </div>
  );
}

export default App;

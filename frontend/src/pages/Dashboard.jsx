
import { useState, useEffect } from "react";

import API from "../services/api";

import {
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  X,
  Search
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";
import ApplicationTable from "../components/ApplicationTable";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    company: "",
    position: "",
    date: "",
    status: "Pending"
  });

  // Fetch applications from MongoDB
  useEffect(() => {
    async function fetchApplications() {
      try {
        const response = await API.get("/applications");

        setApplications(
          response.data.map((app) => ({
            ...app,
            id: app._id
          }))
        );
      } catch (error) {
        console.error("Error fetching applications:", error);
        alert("Could not load applications. Check your backend.");
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

  function handleAdd() {
    setEditingId(null);
    setFormData({
      company: "",
      position: "",
      date: "",
      status: "Pending"
    });
    setShowForm(true);
  }

  function handleEdit(app) {
    setEditingId(app.id);
    setFormData({
      company: app.company,
      position: app.position,
      date: app.date,
      status: app.status
    });
    setShowForm(true);
  }

  // Add or update application in MongoDB
  async function handleSubmit(e) {
    e.preventDefault();
    if (
  formData.company.trim().length < 2 ||
  formData.position.trim().length < 2
) {
  alert("Company name and job position must contain at least 2 characters.");
  return;
}

if (!formData.date) {
  alert("Please select an applied date.");
  return;
}

    try {
      if (editingId !== null) {
        const response = await API.put(
          `/applications/${editingId}`,
          formData
        );

        const updatedApp = {
          ...response.data,
          id: response.data._id
        };

        setApplications((previous) =>
          previous.map((app) =>
            app.id === editingId ? updatedApp : app
          )
        );
      } else {
        const response = await API.post(
          "/applications",
          formData
        );

        const newApp = {
          ...response.data,
          id: response.data._id
        };

        setApplications((previous) => [
          newApp,
          ...previous
        ]);
      }

      setShowForm(false);
      setEditingId(null);
    } catch (error) {
      console.error("Error saving application:", error);
      alert(
        error.response?.data?.message ||
        "Could not save application."
      );
    }
  }

  // Delete application from MongoDB
  async function handleDelete(id) {
    if (
      window.confirm(
        "Are you sure you want to delete this application?"
      )
    ) {
      try {
        await API.delete(`/applications/${id}`);

        setApplications((previous) =>
          previous.filter((app) => app.id !== id)
        );
      } catch (error) {
        console.error("Error deleting application:", error);
        alert("Could not delete application.");
      }
    }
  }

  // Search and filter
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.position.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || app.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const totalApplications = applications.length;
  const pendingApplications = applications.filter(
    (a) => a.status === "Pending"
  ).length;
  const selectedApplications = applications.filter(
    (a) => a.status === "Selected"
  ).length;
  const rejectedApplications = applications.filter(
    (a) => a.status === "Rejected"
  ).length;

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Track your internship journey.</p>
          </div>

          <button className="add-button" onClick={handleAdd}>
            <Plus size={18} />
            Add Application
          </button>
        </header>

        <section className="stats-grid">
          <StatsCard title="Total Applications" value={totalApplications} icon={<BriefcaseBusiness />} color="blue" />
          <StatsCard title="Pending" value={pendingApplications} icon={<Clock />} color="orange" />
          <StatsCard title="Selected" value={selectedApplications} icon={<CheckCircle />} color="green" />
          <StatsCard title="Rejected" value={rejectedApplications} icon={<XCircle />} color="red" />
        </section>

        <section className="applications-section">
          <h2>Recent Applications</h2>

          <div className="search-filter">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search company or position..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {loading ? (
            <p>Loading applications...</p>
          ) : (
            <>
              <ApplicationTable
                applications={filteredApplications}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />

              {filteredApplications.length === 0 && (
                <p className="no-results">No applications found.</p>
              )}
            </>
          )}
        </section>

        {showForm && (
          <div className="modal-overlay">
            <div className="application-modal">
              <div className="modal-header">
                <h2>
                  {editingId !== null
                    ? "Edit Application"
                    : "Add Application"}
                </h2>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  <X />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Company Name</label>
                <input
                  type="text"
                  placeholder="Enter company name"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      company: e.target.value
                    })
                  }
                  required
                />

                <label>Job Position</label>
                <input
                  type="text"
                  placeholder="Enter job position"
                  value={formData.position}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      position: e.target.value
                    })
                  }
                  required
                />

                <label>Applied Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      date: e.target.value
                    })
                  }
                  required
                />

                <label>Application Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value
                    })
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <button type="submit" className="add-button">
                  {editingId !== null
                    ? "Update Application"
                    : "Save Application"}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;

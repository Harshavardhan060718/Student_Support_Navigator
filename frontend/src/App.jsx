import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import Toast from "./components/Toast";
import Topbar from "./components/Topbar";
import { useRequests } from "./hooks/useRequests";
import ActivityHistory from "./pages/ActivityHistory";
import RequestDetails from "./pages/RequestDetails";
import Requests from "./pages/Requests";
import StaffDashboard from "./pages/StaffDashboard";
import StaffLogin from "./pages/StaffLogin";

const PAGES = {
  overview: { title: "Overview", subtitle: "A calm view of today's student support activity." },
  requests: { title: "Incoming Requests", subtitle: "Review, filter and act on every concern students have submitted." },
  details: { title: "Request Details", subtitle: "Acknowledge, route and resolve a single request." },
  history: { title: "Activity History", subtitle: "A complete record of every update made by staff." },
};

const BACK_LABELS = { overview: "overview", requests: "incoming requests", history: "activity history" };

/** The signed-in application. Mounted only after login, so logging out resets the demo data. */
function StaffApp({ staff, onLogout }) {
  const [theme, setTheme] = useState(
  () => localStorage.getItem("staff-dashboard-theme") || "light"
);

useEffect(() => {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("staff-dashboard-theme", theme);
}, [theme]);

const toggleTheme = () => {
  setTheme((current) => (current === "light" ? "dark" : "light"));
};
  const { requests, stats, activityLog, acknowledgeRequest, assignDepartment, assignStaff, updateStatus } =
    useRequests();

  const [page, setPage] = useState("overview");
  const [origin, setOrigin] = useState("requests");
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState({ query: "", nonce: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimer = useRef(null);

  const selectedRequest = requests.find((request) => request.id === selectedId);
  const currentPage = page === "details" && !selectedRequest ? "requests" : page;
  const activeNav = currentPage === "details" ? origin : currentPage;
  const meta =
    currentPage === "details"
      ? { ...PAGES.details, title: `Request ${selectedRequest.id}`, subtitle: selectedRequest.studentName }
      : PAGES[currentPage];

  const navigate = (nextPage) => {
    setPage(nextPage);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const openRequest = (id) => {
    if (currentPage !== "details") setOrigin(currentPage);
    setSelectedId(id);
    navigate("details");
  };

  const handleSearch = (query) => {
    setSearch((current) => ({ query, nonce: current.nonce + 1 }));
    navigate("requests");
  };

  const notify = (message) => {
    clearTimeout(toastTimer.current);
    setToastMessage(message);
    toastTimer.current = setTimeout(() => setToastMessage(null), 3500);
  };

  const requestActions = selectedRequest && {
    onAcknowledge: () => {
      acknowledgeRequest(selectedRequest.id, staff.name);
      notify(`${selectedRequest.id} acknowledged.`);
    },
    onAssignDepartment: (department) => {
      assignDepartment(selectedRequest.id, department, staff.name);
      notify(`${selectedRequest.id} assigned to ${department}.`);
    },
    onAssignStaff: (staffName) => {
      assignStaff(selectedRequest.id, staffName, staff.name);
      notify(`${staffName} assigned to ${selectedRequest.id}.`);
    },
    onUpdateStatus: (status) => {
      updateStatus(selectedRequest.id, status, staff.name);
      notify(`${selectedRequest.id} status changed to ${status}.`);
    },
  };

  const unacknowledged = requests
    .filter((request) => !request.acknowledged)
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar
        activePage={activeNav}
        onNavigate={navigate}
        staff={staff}
        onLogout={onLogout}
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        newRequestCount={stats.unacknowledged}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          staff={staff}
          onOpenMenu={() => setIsMenuOpen(true)}
          onSearch={handleSearch}
          notificationRequests={unacknowledged}
          onOpenRequest={openRequest}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
          {currentPage === "overview" && (
            <StaffDashboard
              requests={requests}
              stats={stats}
              staff={staff}
              onViewRequest={openRequest}
              onViewAll={() => navigate("requests")}
            />
          )}

          {currentPage === "requests" && (
            <Requests
              key={search.nonce}
              requests={requests}
              initialQuery={search.query}
              onViewRequest={openRequest}
            />
          )}

          {currentPage === "details" && (
            <RequestDetails
              key={selectedRequest.id}
              request={selectedRequest}
              staff={staff}
              backLabel={BACK_LABELS[origin]}
              onBack={() => navigate(origin)}
              {...requestActions}
            />
          )}

          {currentPage === "history" && <ActivityHistory activityLog={activityLog} onViewRequest={openRequest} />}
        </main>
      </div>

      <Toast message={toastMessage} />
    </div>
  );
}

function App() {
  const [staff, setStaff] = useState(null);

  if (!staff) return <StaffLogin onLogin={setStaff} />;
  return <StaffApp staff={staff} onLogout={() => setStaff(null)} />;
}

export default App;

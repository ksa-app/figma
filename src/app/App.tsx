import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  FileText,
  Plane,
  UserCheck,
  Settings,
  Bell,
  Search,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Filter,
  Download,
  Plus,
  Eye,
  Edit2,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  Globe,
  Briefcase,
  Menu,
  X,
  LogOut,
  ChevronDown,
  Star,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────

type Page =
  | "dashboard"
  | "candidate"
  | "medical"
  | "mofa"
  | "visa"
  | "manpower"
  | "flight"
  | "user"
  | "setting";

// ─── Data ─────────────────────────────────────────────────────────────────────

const recruitmentData = [
  { month: "Jan", placed: 42, applied: 120, rejected: 35 },
  { month: "Feb", placed: 58, applied: 145, rejected: 28 },
  { month: "Mar", placed: 71, applied: 160, rejected: 41 },
  { month: "Apr", placed: 65, applied: 138, rejected: 33 },
  { month: "May", placed: 89, applied: 195, rejected: 52 },
  { month: "Jun", placed: 103, applied: 210, rejected: 44 },
  { month: "Jul", placed: 94, applied: 188, rejected: 38 },
];

const visaStatusData = [
  { name: "Approved", value: 312, color: "#22c55e" },
  { name: "Pending", value: 148, color: "#f59e0b" },
  { name: "Rejected", value: 47, color: "#ef4444" },
  { name: "Processing", value: 93, color: "#3b82f6" },
];

const flightData = [
  { month: "Mar", departures: 24, arrivals: 18 },
  { month: "Apr", departures: 31, arrivals: 22 },
  { month: "May", departures: 28, arrivals: 19 },
  { month: "Jun", departures: 39, arrivals: 27 },
  { month: "Jul", departures: 44, arrivals: 31 },
];

const candidates = [
  { id: "C-0481", name: "Mohammad Al-Rashid", role: "Construction Worker", country: "Bangladesh", status: "Medical Cleared", date: "2026-07-01" },
  { id: "C-0482", name: "Raju Kumar Singh", role: "Electrician", country: "India", status: "Visa Pending", date: "2026-06-29" },
  { id: "C-0483", name: "Laxman Tamang", role: "Driver", country: "Nepal", status: "MOFA Approved", date: "2026-06-28" },
  { id: "C-0484", name: "Arjun Thapa Magar", role: "Plumber", country: "Nepal", status: "Flight Booked", date: "2026-06-27" },
  { id: "C-0485", name: "Md. Jahangir Alam", role: "Mason", country: "Bangladesh", status: "Medical Pending", date: "2026-06-25" },
  { id: "C-0486", name: "Suresh Patel", role: "Welder", country: "India", status: "Deployed", date: "2026-06-24" },
  { id: "C-0487", name: "Bikram Rai", role: "Carpenter", country: "Nepal", status: "Rejected", date: "2026-06-22" },
];

const flights = [
  { id: "FL-1291", airline: "Emirates", flight: "EK-612", origin: "Kathmandu", dest: "Dubai", date: "2026-07-08", seats: 48, booked: 41, status: "Confirmed" },
  { id: "FL-1292", airline: "Air Arabia", flight: "G9-441", origin: "Dhaka", dest: "Sharjah", date: "2026-07-09", seats: 60, booked: 53, status: "Confirmed" },
  { id: "FL-1293", airline: "IndiGo", flight: "6E-198", origin: "Mumbai", dest: "Riyadh", date: "2026-07-11", seats: 52, booked: 34, status: "Open" },
  { id: "FL-1294", airline: "Biman BD", flight: "BG-022", origin: "Dhaka", dest: "Kuwait City", date: "2026-07-14", seats: 44, booked: 44, status: "Full" },
];

const medicalCases = [
  { id: "M-3312", name: "Raju Kumar Singh", center: "GAMCA Dhaka", test: "Full Medical", date: "2026-07-03", result: "Fit" },
  { id: "M-3313", name: "Bikram Rai", center: "GAMCA Kathmandu", test: "Full Medical", date: "2026-07-02", result: "Unfit" },
  { id: "M-3314", name: "Arjun Thapa Magar", center: "GAMCA Mumbai", test: "Full Medical", date: "2026-07-01", result: "Fit" },
  { id: "M-3315", name: "Md. Jahangir Alam", center: "GAMCA Dhaka", test: "Full Medical", date: "2026-06-30", result: "Pending" },
  { id: "M-3316", name: "Suresh Patel", center: "GAMCA Chennai", test: "Chest X-Ray", date: "2026-06-28", result: "Fit" },
];

const users = [
  { id: "U-01", name: "Tariq Mahmoud", email: "tariq@manpowerco.com", role: "Super Admin", dept: "Management", status: "Active", last: "2026-07-05" },
  { id: "U-02", name: "Priya Nair", email: "priya@manpowerco.com", role: "HR Manager", dept: "HR", status: "Active", last: "2026-07-04" },
  { id: "U-03", name: "Ahmed Saleh", email: "ahmed@manpowerco.com", role: "Visa Officer", dept: "Visa", status: "Active", last: "2026-07-05" },
  { id: "U-04", name: "Suman Gurung", email: "suman@manpowerco.com", role: "Operations", dept: "Operations", status: "Inactive", last: "2026-06-20" },
  { id: "U-05", name: "Fatima Al-Aziz", email: "fatima@manpowerco.com", role: "Finance", dept: "Finance", status: "Active", last: "2026-07-03" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, string> = {
    "Medical Cleared": "bg-green-100 text-green-700",
    "Visa Pending": "bg-yellow-100 text-yellow-700",
    "MOFA Approved": "bg-blue-100 text-blue-700",
    "Flight Booked": "bg-indigo-100 text-indigo-700",
    "Medical Pending": "bg-orange-100 text-orange-700",
    Deployed: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
    Fit: "bg-green-100 text-green-700",
    Unfit: "bg-red-100 text-red-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Confirmed: "bg-green-100 text-green-700",
    Open: "bg-blue-100 text-blue-700",
    Full: "bg-purple-100 text-purple-700",
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-gray-100 text-gray-500",
    Approved: "bg-green-100 text-green-700",
    Processing: "bg-blue-100 text-blue-700",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium font-mono ${map[status] ?? "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
};

const StatCard = ({
  label,
  value,
  delta,
  up,
  icon: Icon,
  color,
}: {
  label: string;
  value: string;
  delta: string;
  up: boolean;
  icon: React.ElementType;
  color: string;
}) => (
  <div className="bg-card rounded-xl border border-border p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">{label}</p>
        <p className="text-2xl font-semibold text-foreground mt-1">{value}</p>
      </div>
      <div className={`p-2.5 rounded-lg ${color}`}>
        <Icon size={18} className="text-white" />
      </div>
    </div>
    <div className="flex items-center gap-1 text-xs">
      {up ? (
        <TrendingUp size={12} className="text-green-500" />
      ) : (
        <TrendingDown size={12} className="text-red-500" />
      )}
      <span className={up ? "text-green-600 font-medium" : "text-red-500 font-medium"}>{delta}</span>
      <span className="text-muted-foreground">vs last month</span>
    </div>
  </div>
);

// ─── Page Components ──────────────────────────────────────────────────────────

const DashboardPage = () => (
  <div className="space-y-6">
    {/* Stat cards */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Total Candidates" value="2,841" delta="+12.4%" up icon={Users} color="bg-blue-500" />
      <StatCard label="Deployed" value="1,203" delta="+8.1%" up icon={Briefcase} color="bg-green-500" />
      <StatCard label="Visa Approved" value="312" delta="-3.2%" up={false} icon={Globe} color="bg-indigo-500" />
      <StatCard label="Flights Booked" value="164" delta="+21.7%" up icon={Plane} color="bg-purple-500" />
    </div>

    {/* Charts row */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-semibold text-foreground">Recruitment Overview</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Applications, placements & rejections</p>
          </div>
          <select className="text-xs border border-border rounded-lg px-2 py-1.5 bg-background text-foreground">
            <option>Last 7 months</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={recruitmentData}>
            <defs>
              <linearGradient id="gradApplied" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradPlaced" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }} />
            <Area type="monotone" dataKey="applied" stroke="#3b82f6" strokeWidth={2} fill="url(#gradApplied)" name="Applied" />
            <Area type="monotone" dataKey="placed" stroke="#22c55e" strokeWidth={2} fill="url(#gradPlaced)" name="Placed" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <h3 className="font-semibold text-foreground mb-1">Visa Status</h3>
        <p className="text-xs text-muted-foreground mb-4">Current distribution</p>
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie data={visaStatusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
              {visaStatusData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="space-y-2 mt-2">
          {visaStatusData.map((d) => (
            <div key={d.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                <span className="text-muted-foreground">{d.name}</span>
              </div>
              <span className="font-mono font-medium text-foreground">{d.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Recent candidates */}
    <div className="bg-card rounded-xl border border-border">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Recent Candidates</h3>
        <button className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
          View all <ChevronRight size={12} />
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide">ID</th>
              <th className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide">Name</th>
              <th className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide">Role</th>
              <th className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide">Country</th>
              <th className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide">Status</th>
              <th className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide">Date</th>
            </tr>
          </thead>
          <tbody>
            {candidates.slice(0, 5).map((c) => (
              <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{c.id}</td>
                <td className="px-5 py-3 font-medium text-foreground">{c.name}</td>
                <td className="px-5 py-3 text-muted-foreground">{c.role}</td>
                <td className="px-5 py-3 text-muted-foreground">{c.country}</td>
                <td className="px-5 py-3"><StatusBadge status={c.status} /></td>
                <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{c.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const TablePage = ({
  title,
  subtitle,
  children,
  actions,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) => (
  <div className="space-y-4">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-2 border border-border rounded-lg bg-card text-sm text-muted-foreground w-56">
          <Search size={14} />
          <input placeholder="Search..." className="bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-xs w-full" />
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg bg-card text-xs text-muted-foreground hover:bg-muted transition-colors">
          <Filter size={13} /> Filter
        </button>
        <button className="flex items-center gap-1.5 px-3 py-2 border border-border rounded-lg bg-card text-xs text-muted-foreground hover:bg-muted transition-colors">
          <Download size={13} /> Export
        </button>
        {actions}
      </div>
    </div>
    <div className="bg-card rounded-xl border border-border overflow-hidden">{children}</div>
  </div>
);

const RowActions = () => (
  <div className="flex items-center gap-1">
    <button className="p-1.5 rounded hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition-colors"><Eye size={13} /></button>
    <button className="p-1.5 rounded hover:bg-yellow-50 text-muted-foreground hover:text-yellow-600 transition-colors"><Edit2 size={13} /></button>
    <button className="p-1.5 rounded hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors"><Trash2 size={13} /></button>
  </div>
);

const CandidatePage = () => (
  <TablePage
    title="Candidates"
    subtitle="Manage all registered worker candidates"
    actions={
      <button className="flex items-center gap-1.5 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:opacity-90 transition-opacity">
        <Plus size={13} /> Add Candidate
      </button>
    }
  >
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border bg-muted/30">
          {["ID", "Name", "Role", "Country", "Status", "Date", "Actions"].map((h) => (
            <th key={h} className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide whitespace-nowrap">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {candidates.map((c) => (
          <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{c.id}</td>
            <td className="px-5 py-3 font-medium text-foreground">{c.name}</td>
            <td className="px-5 py-3 text-muted-foreground">{c.role}</td>
            <td className="px-5 py-3 text-muted-foreground">{c.country}</td>
            <td className="px-5 py-3"><StatusBadge status={c.status} /></td>
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{c.date}</td>
            <td className="px-5 py-3"><RowActions /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </TablePage>
);

const MedicalPage = () => (
  <TablePage title="Medical" subtitle="Track GAMCA medical examination results">
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border bg-muted/30">
          {["Ref", "Candidate", "GAMCA Center", "Test Type", "Date", "Result", "Actions"].map((h) => (
            <th key={h} className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide whitespace-nowrap">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {medicalCases.map((m) => (
          <tr key={m.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{m.id}</td>
            <td className="px-5 py-3 font-medium text-foreground">{m.name}</td>
            <td className="px-5 py-3 text-muted-foreground">{m.center}</td>
            <td className="px-5 py-3 text-muted-foreground">{m.test}</td>
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{m.date}</td>
            <td className="px-5 py-3"><StatusBadge status={m.result} /></td>
            <td className="px-5 py-3"><RowActions /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </TablePage>
);

const mofaRecords = [
  { id: "MF-2201", name: "Laxman Tamang", employer: "Gulf Construction LLC", country: "UAE", submitted: "2026-06-20", status: "Approved" },
  { id: "MF-2202", name: "Mohammad Al-Rashid", employer: "Saudi Aramco", country: "KSA", submitted: "2026-06-22", status: "Processing" },
  { id: "MF-2203", name: "Arjun Thapa Magar", employer: "Doha Infrastructure", country: "Qatar", submitted: "2026-06-25", status: "Approved" },
  { id: "MF-2204", name: "Suresh Patel", employer: "Kuwait Oil Co.", country: "Kuwait", submitted: "2026-06-28", status: "Pending" },
  { id: "MF-2205", name: "Bikram Rai", employer: "Oman SAOC", country: "Oman", submitted: "2026-07-01", status: "Rejected" },
];

const MofaPage = () => (
  <TablePage title="MOFA" subtitle="Ministry of Foreign Affairs attestation tracking">
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border bg-muted/30">
          {["Ref", "Candidate", "Employer", "Country", "Submitted", "Status", "Actions"].map((h) => (
            <th key={h} className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide whitespace-nowrap">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {mofaRecords.map((r) => (
          <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{r.id}</td>
            <td className="px-5 py-3 font-medium text-foreground">{r.name}</td>
            <td className="px-5 py-3 text-muted-foreground">{r.employer}</td>
            <td className="px-5 py-3 text-muted-foreground">{r.country}</td>
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{r.submitted}</td>
            <td className="px-5 py-3"><StatusBadge status={r.status} /></td>
            <td className="px-5 py-3"><RowActions /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </TablePage>
);

const visaRecords = [
  { id: "V-5501", name: "Mohammad Al-Rashid", type: "Work Visa", country: "UAE", applied: "2026-06-15", expiry: "2027-06-15", status: "Approved" },
  { id: "V-5502", name: "Raju Kumar Singh", type: "Work Visa", country: "KSA", applied: "2026-06-18", expiry: "—", status: "Pending" },
  { id: "V-5503", name: "Laxman Tamang", type: "Work Visa", country: "Qatar", applied: "2026-06-20", expiry: "2027-06-20", status: "Approved" },
  { id: "V-5504", name: "Arjun Thapa Magar", type: "Work Visa", country: "UAE", applied: "2026-06-22", expiry: "2027-06-22", status: "Processing" },
  { id: "V-5505", name: "Bikram Rai", type: "Work Visa", country: "Kuwait", applied: "2026-06-25", expiry: "—", status: "Rejected" },
];

const VisaPage = () => (
  <TablePage title="Visa" subtitle="Work visa applications and approvals">
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border bg-muted/30">
          {["Visa ID", "Candidate", "Type", "Country", "Applied", "Expiry", "Status", "Actions"].map((h) => (
            <th key={h} className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide whitespace-nowrap">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {visaRecords.map((v) => (
          <tr key={v.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{v.id}</td>
            <td className="px-5 py-3 font-medium text-foreground">{v.name}</td>
            <td className="px-5 py-3 text-muted-foreground">{v.type}</td>
            <td className="px-5 py-3 text-muted-foreground">{v.country}</td>
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{v.applied}</td>
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{v.expiry}</td>
            <td className="px-5 py-3"><StatusBadge status={v.status} /></td>
            <td className="px-5 py-3"><RowActions /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </TablePage>
);

const orders = [
  { id: "MP-8801", client: "Gulf Construction LLC", country: "UAE", position: "Mason", qty: 25, filled: 18, deadline: "2026-08-01", status: "Active" },
  { id: "MP-8802", client: "Saudi Aramco Services", country: "KSA", position: "Electrician", qty: 40, filled: 40, deadline: "2026-07-20", status: "Full" },
  { id: "MP-8803", client: "Doha Metro Project", country: "Qatar", position: "Welder", qty: 30, filled: 12, deadline: "2026-09-15", status: "Active" },
  { id: "MP-8804", client: "Kuwait Oil Co.", country: "Kuwait", position: "Driver", qty: 15, filled: 0, deadline: "2026-10-01", status: "Open" },
  { id: "MP-8805", client: "Muscat Infra Ltd.", country: "Oman", position: "Carpenter", qty: 20, filled: 20, deadline: "2026-07-10", status: "Full" },
];

const ManpowerPage = () => (
  <TablePage
    title="Manpower Orders"
    subtitle="Client demand orders and fulfillment tracking"
    actions={
      <button className="flex items-center gap-1.5 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:opacity-90 transition-opacity">
        <Plus size={13} /> New Order
      </button>
    }
  >
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border bg-muted/30">
          {["Order ID", "Client", "Country", "Position", "Qty", "Filled", "Deadline", "Status", "Actions"].map((h) => (
            <th key={h} className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide whitespace-nowrap">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{o.id}</td>
            <td className="px-5 py-3 font-medium text-foreground">{o.client}</td>
            <td className="px-5 py-3 text-muted-foreground">{o.country}</td>
            <td className="px-5 py-3 text-muted-foreground">{o.position}</td>
            <td className="px-5 py-3 font-mono text-xs text-foreground">{o.qty}</td>
            <td className="px-5 py-3">
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-muted rounded-full h-1.5 w-16">
                  <div
                    className="bg-primary h-1.5 rounded-full"
                    style={{ width: `${(o.filled / o.qty) * 100}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-muted-foreground">{o.filled}</span>
              </div>
            </td>
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{o.deadline}</td>
            <td className="px-5 py-3"><StatusBadge status={o.status} /></td>
            <td className="px-5 py-3"><RowActions /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </TablePage>
);

const FlightPage = () => (
  <div className="space-y-6">
    <div className="bg-card rounded-xl border border-border p-5">
      <h3 className="font-semibold text-foreground mb-1">Monthly Flight Activity</h3>
      <p className="text-xs text-muted-foreground mb-4">Departures and arrivals per month</p>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={flightData} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }} />
          <Bar dataKey="departures" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Departures" />
          <Bar dataKey="arrivals" fill="#a5b4fc" radius={[4, 4, 0, 0]} name="Arrivals" />
        </BarChart>
      </ResponsiveContainer>
    </div>
    <TablePage title="Flight Bookings" subtitle="Group flight schedules and seat allocation">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            {["Ref", "Airline", "Flight No.", "Origin", "Destination", "Date", "Capacity", "Status", "Actions"].map((h) => (
              <th key={h} className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {flights.map((f) => (
            <tr key={f.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
              <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{f.id}</td>
              <td className="px-5 py-3 font-medium text-foreground">{f.airline}</td>
              <td className="px-5 py-3 font-mono text-xs text-foreground">{f.flight}</td>
              <td className="px-5 py-3 text-muted-foreground">{f.origin}</td>
              <td className="px-5 py-3 text-muted-foreground">{f.dest}</td>
              <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{f.date}</td>
              <td className="px-5 py-3 text-xs text-muted-foreground font-mono">{f.booked}/{f.seats}</td>
              <td className="px-5 py-3"><StatusBadge status={f.status} /></td>
              <td className="px-5 py-3"><RowActions /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </TablePage>
  </div>
);

const UserPage = () => (
  <TablePage
    title="System Users"
    subtitle="Manage access and roles for staff accounts"
    actions={
      <button className="flex items-center gap-1.5 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:opacity-90 transition-opacity">
        <Plus size={13} /> Add User
      </button>
    }
  >
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border bg-muted/30">
          {["ID", "Name", "Email", "Role", "Department", "Status", "Last Active", "Actions"].map((h) => (
            <th key={h} className="text-left px-5 py-3 text-xs text-muted-foreground font-medium uppercase tracking-wide whitespace-nowrap">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{u.id}</td>
            <td className="px-5 py-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-semibold">
                  {u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <span className="font-medium text-foreground">{u.name}</span>
              </div>
            </td>
            <td className="px-5 py-3 text-muted-foreground">{u.email}</td>
            <td className="px-5 py-3 text-muted-foreground">{u.role}</td>
            <td className="px-5 py-3 text-muted-foreground">{u.dept}</td>
            <td className="px-5 py-3"><StatusBadge status={u.status} /></td>
            <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{u.last}</td>
            <td className="px-5 py-3"><RowActions /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </TablePage>
);

const SettingPage = () => (
  <div className="space-y-6 max-w-2xl">
    <div>
      <h2 className="text-lg font-semibold text-foreground">Settings</h2>
      <p className="text-sm text-muted-foreground mt-0.5">Manage company and system preferences</p>
    </div>

    {[
      {
        title: "Company Information",
        fields: [
          { label: "Company Name", value: "Gulf Manpower Services Ltd." },
          { label: "License No.", value: "MAN-2019-04812" },
          { label: "Country", value: "Bangladesh" },
          { label: "Contact Email", value: "info@gulfmanpower.com" },
        ],
      },
      {
        title: "Notification Preferences",
        fields: [
          { label: "Email Notifications", value: "Enabled" },
          { label: "Visa Expiry Alert", value: "30 days prior" },
          { label: "Flight Reminder", value: "48 hours prior" },
          { label: "Medical Expiry Alert", value: "15 days prior" },
        ],
      },
    ].map((section) => (
      <div key={section.title} className="bg-card rounded-xl border border-border">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground text-sm">{section.title}</h3>
        </div>
        <div className="p-5 space-y-4">
          {section.fields.map((f) => (
            <div key={f.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
              <label className="text-sm text-muted-foreground w-48 flex-shrink-0">{f.label}</label>
              <input
                defaultValue={f.value}
                className="flex-1 px-3 py-2 border border-border rounded-lg bg-input-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>
          ))}
        </div>
      </div>
    ))}

    <div className="flex gap-3">
      <button className="px-5 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
        Save Changes
      </button>
      <button className="px-5 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:bg-muted transition-colors">
        Cancel
      </button>
    </div>
  </div>
);

// ─── Nav ──────────────────────────────────────────────────────────────────────

const navItems: { id: Page; label: string; icon: React.ElementType }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "candidate", label: "Candidates", icon: Users },
  { id: "medical", label: "Medical", icon: Stethoscope },
  { id: "mofa", label: "MOFA", icon: FileText },
  { id: "visa", label: "Visa", icon: Globe },
  { id: "manpower", label: "Manpower", icon: Briefcase },
  { id: "flight", label: "Flight", icon: Plane },
  { id: "user", label: "Users", icon: UserCheck },
  { id: "setting", label: "Settings", icon: Settings },
];

const pageLabels: Record<Page, string> = {
  dashboard: "Dashboard",
  candidate: "Candidates",
  medical: "Medical",
  mofa: "MOFA",
  visa: "Visa",
  manpower: "Manpower",
  flight: "Flight",
  user: "Users",
  setting: "Settings",
};

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <DashboardPage />;
      case "candidate": return <CandidatePage />;
      case "medical": return <MedicalPage />;
      case "mofa": return <MofaPage />;
      case "visa": return <VisaPage />;
      case "manpower": return <ManpowerPage />;
      case "flight": return <FlightPage />;
      case "user": return <UserPage />;
      case "setting": return <SettingPage />;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-60 flex flex-col bg-[#0f172a] transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-16 border-b border-white/10">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Briefcase size={15} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white leading-tight">ManpowerERP</p>
            <p className="text-[10px] text-white/40 font-mono">v2.4.1</p>
          </div>
          <button className="ml-auto lg:hidden text-white/60 hover:text-white" onClick={() => setSidebarOpen(false)}>
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest px-2 pb-2">Main Menu</p>
          {navItems.slice(0, 7).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setPage(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                page === id
                  ? "bg-primary text-white font-medium"
                  : "text-white/60 hover:text-white hover:bg-white/8"
              }`}
            >
              <Icon size={15} />
              {label}
              {page === id && <ChevronRight size={13} className="ml-auto opacity-60" />}
            </button>
          ))}
          <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest px-2 pt-4 pb-2">Admin</p>
          {navItems.slice(7).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setPage(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                page === id
                  ? "bg-primary text-white font-medium"
                  : "text-white/60 hover:text-white hover:bg-white/8"
              }`}
            >
              <Icon size={15} />
              {label}
              {page === id && <ChevronRight size={13} className="ml-auto opacity-60" />}
            </button>
          ))}
        </nav>

        {/* User */}
        <div className="px-3 pb-4">
          <div className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/8 transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-semibold">TM</div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">Tariq Mahmoud</p>
              <p className="text-[10px] text-white/40 truncate">Super Admin</p>
            </div>
            <LogOut size={13} className="ml-auto text-white/30 hover:text-white/60" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-card border-b border-border flex items-center px-5 gap-4 flex-shrink-0">
          <button className="lg:hidden text-muted-foreground hover:text-foreground" onClick={() => setSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <div>
            <h1 className="text-sm font-semibold text-foreground">{pageLabels[page]}</h1>
            <p className="text-[11px] text-muted-foreground font-mono">
              {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "2-digit", month: "long", year: "numeric" })}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 border border-border rounded-lg bg-background text-sm text-muted-foreground w-48">
              <Search size={13} />
              <input placeholder="Quick search..." className="bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-xs w-full" />
            </div>
            <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Bell size={17} className="text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-semibold cursor-pointer">TM</div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-5 lg:p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

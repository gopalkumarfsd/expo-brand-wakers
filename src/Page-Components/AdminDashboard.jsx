"use client";
import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import PortfolioManagement from "../components/admin/PortfolioManagement";
import GalleryManagement from "../components/admin/GalleryManagement";
import CountryProjectsManagement from "../components/admin/CountryProjectsManagement";
import ContentManagement from "../components/admin/ContentManagement";

import {
  Mail,
  Trash2,
  RefreshCw,
  Layers,
  ArrowLeft,
  Search,
  Download,
  CheckCircle2,
  Lock,
  User,
  LogOut,
  TrendingUp,
  Clock3,
  CalendarDays,
  Eye,
  X,
  Phone,
  MessageCircle,
  BarChart3,
  Target,
  Users,
  BriefcaseBusiness,
  Bell,
  Activity,
  CheckCheck,
  ImagePlus,
  Globe2,
  FileText,
} from "lucide-react";
import Link from "../components/NextLink.jsx";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5001";

// Include the admin cookie on API requests; Bearer-token compatibility is retained.
const apiFetch = (url, options = {}) =>
  fetch(url, { ...options, credentials: "include" });

const STATUS_OPTIONS = [
  "New Enquiry",
  "Contacted",
  "Discussion",
  "Proposal Sent",
  "Project Confirmed",
  "Not Proceeding",
];

export default function AdminDashboard() {
  // ----------------------------------------------------
  // AUTHENTICATION
  // ----------------------------------------------------
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("adminToken")) setIsAuthenticated(true);
  }, []);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // ----------------------------------------------------
  // DASHBOARD STATE
  // ----------------------------------------------------
  const [activeTab, setActiveTab] = useState("overview");
  const [inquiryPage, setInquiryPage] = useState(1);
  const [subscriberPage, setSubscriberPage] = useState(1);
  const [inquiryPageSize, setInquiryPageSize] = useState(10);
  const [subscriberPageSize, setSubscriberPageSize] = useState(10);
  const [activityPage, setActivityPage] = useState(1);
  const [activityPageSize, setActivityPageSize] = useState(5);

  const [data, setData] = useState({
    inquiries: [],
    subscribers: [],
  });
  const [currentTime, setCurrentTime] = useState(() => new Date());

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setInquiryPage(1);
    setSubscriberPage(1);
  }, [searchTerm, statusFilter, serviceFilter, dateFilter]);

  const [notification, setNotification] = useState("");

  // ----------------------------------------------------
  // RECENT ACTIVITY & NOTIFICATIONS
  // ----------------------------------------------------
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [adminNotifications, setAdminNotifications] = useState([]);
  const [unreadActivityCount, setUnreadActivityCount] = useState(0);

  // ----------------------------------------------------
  // ENQUIRY DETAIL MODAL
  // ----------------------------------------------------
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  // ----------------------------------------------------
  // NOTIFICATION
  // ----------------------------------------------------
  const showNotification = (msg) => {
    setNotification(msg);

    setTimeout(() => {
      setNotification("");
    }, 3000);
  };

  // ----------------------------------------------------
  // AUTH HELPERS
  // ----------------------------------------------------
  const getAdminToken = () => sessionStorage.getItem("adminToken");

  const getAuthHeaders = (includeJson = false) => {
    const token = getAdminToken();
    return {
      ...(includeJson ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const handleUnauthorized = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("isAdminAuth");
    setIsAuthenticated(false);
    setData({
      inquiries: [],
      subscribers: [],
    });
    setSelectedInquiry(null);
    setDetailModalOpen(false);
    setError("");
    setLoginError("Your admin session has expired. Please login again.");
  };

  // ----------------------------------------------------
  // LOGIN
  // ----------------------------------------------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");

    try {
      const res = await apiFetch(`${API_BASE}/api/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const result = await res.json();

      if (result.success && result.token) {
        sessionStorage.setItem("adminToken", result.token);
        sessionStorage.setItem("isAdminAuth", "true");

        setIsAuthenticated(true);
        setPassword("");

        showNotification("Welcome back, Admin!");
      } else {
        setLoginError(result.error || "Login token was not received");
      }
    } catch (err) {
      console.error(err);
      setLoginError("Server connection failed");
    }
  };

  // ----------------------------------------------------
  // LOGOUT
  // ----------------------------------------------------
  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("isAdminAuth");
    sessionStorage.removeItem("adminToken");
    apiFetch(`${API_BASE}/api/admin/logout`, { method: "POST" }).catch(() => {});

    setData({
      inquiries: [],
      subscribers: [],
    });
    setAdminNotifications([]);
    setUnreadActivityCount(0);

    setSelectedInquiry(null);
    setDetailModalOpen(false);

    showNotification("Logged out successfully");
  };

  // ----------------------------------------------------
  // ADMIN NOTIFICATIONS (Stored in MongoDB)
  // ----------------------------------------------------
  const fetchAdminNotifications = async () => {
    const token = getAdminToken();
    if (!token) return;

    try {
      const res = await apiFetch(
        `${API_BASE}/api/admin/notifications?limit=20`,
        {
          method: "GET",
          headers: getAuthHeaders(),
        },
      );

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.error || "Notifications fetch failed");
      }

      setAdminNotifications(
        Array.isArray(result.notifications) ? result.notifications : [],
      );
      setUnreadActivityCount(Number(result.unreadCount) || 0);
    } catch (err) {
      console.error("Notifications fetch error:", err);
    }
  };

  const markActivityAsRead = async (notificationId) => {
    const activity = adminNotifications.find(
      (item) => String(item._id) === String(notificationId),
    );
    if (!activity || activity.isRead) return;

    try {
      const res = await apiFetch(
        `${API_BASE}/api/admin/notifications/${notificationId}/read`,
        {  
          method: "PATCH",
          headers: getAuthHeaders(true),
        },
      );

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.error || "Could not mark notification as read");
      }

      setAdminNotifications((previous) =>
        previous.map((item) =>
          String(item._id) === String(notificationId)
            ? { ...item, isRead: true }
            : item,
        ),
      );
      setUnreadActivityCount((count) => Math.max(0, count - 1));
    } catch (err) {
      console.error("Mark notification read error:", err);
      showNotification("Could not update notification. Please try again.");
    }
  };

  const markAllActivitiesAsRead = async () => {
    if (unreadActivityCount === 0) return;

    try {
      const res = await apiFetch(
        `${API_BASE}/api/admin/notifications/read-all`,
        {
          method: "PATCH",
          headers: getAuthHeaders(true),
        },
      );

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.error || "Could not mark notifications as read");
      }

      setAdminNotifications((previous) =>
        previous.map((item) => ({ ...item, isRead: true })),
      );
      setUnreadActivityCount(0);
      showNotification("All notifications marked as read");
    } catch (err) {
      console.error("Mark all notifications read error:", err);
      showNotification("Could not update notifications. Please try again.");
    }
  };

  const openActivity = async (activity) => {
    await markActivityAsRead(activity._id);
    setNotificationsOpen(false);

    if (activity.entityType === "inquiry" && activity.entityId) {
      const inquiry = data.inquiries.find(
        (item) => String(item._id || item.id) === String(activity.entityId),
      );
      if (inquiry) {
        handleViewInquiry(inquiry);
      }
    }
  };

  // ----------------------------------------------------
  // FETCH DASHBOARD DATA
  // ----------------------------------------------------
  const fetchData = async () => {
    const token = getAdminToken();

    if (!token) {
      handleUnauthorized();
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await apiFetch(`${API_BASE}/api/admin/data`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      const result = await res.json();

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      if (result.success) {
        setData({
          inquiries: Array.isArray(result.inquiries) ? result.inquiries : [],
          subscribers: Array.isArray(result.subscribers)
            ? result.subscribers
            : [],
        });
        await fetchAdminNotifications();
      } else {
        setError(result.error || "Failed to fetch admin data");
      }
    } catch (err) {
      console.error(err);
      setError("Server connection error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  // ----------------------------------------------------
  // STEP 14.1 — AUTOMATIC JWT EXPIRY HANDLING
  // ----------------------------------------------------
  const getTokenExpiry = () => {
    const token = getAdminToken();
    if (!token) return null;

    try {
      const payload = token.split(".")[1];
      if (!payload) return null;

      const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64.padEnd(
        base64.length + ((4 - (base64.length % 4)) % 4),
        "=",
      );
      const decoded = JSON.parse(window.atob(padded));

      return typeof decoded.exp === "number" ? decoded.exp * 1000 : null;
    } catch (error) {
      console.error("Unable to read admin token expiry:", error);
      return null;
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    const expiryTime = getTokenExpiry();

    if (!expiryTime) return;

    const logoutIfExpired = () => {
      if (Date.now() >= expiryTime) {
        handleUnauthorized();
      }
    };

    logoutIfExpired();
    const remainingTime = expiryTime - Date.now();
    if (remainingTime <= 0) return;

    const expiryTimer = window.setTimeout(logoutIfExpired, remainingTime + 100);

    const interval = window.setInterval(logoutIfExpired, 30 * 1000);

    const handleVisibilityChange = () => {
      if (!document.hidden) logoutIfExpired();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearTimeout(expiryTimer);
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isAuthenticated]);

  // ----------------------------------------------------
  // ENQUIRY DETAIL VIEW
  // ----------------------------------------------------
  const handleViewInquiry = (item) => {
    setSelectedInquiry(item);
    setDetailModalOpen(true);
  };

  const closeInquiryDetail = () => {
    setDetailModalOpen(false);
    setSelectedInquiry(null);
  };

  // ----------------------------------------------------
  // WHATSAPP CONTACT
  // ----------------------------------------------------
  const getWhatsAppNumber = (phone) => {
    if (!phone) return "";

    let digits = String(phone).replace(/\D/g, "");

    if (digits.length === 10) {
      digits = `91${digits}`;
    } else if (digits.startsWith("0") && digits.length === 11) {
      digits = `91${digits.slice(1)}`;
    }

    return digits;
  };

  const handleWhatsApp = (inquiry) => {
    const number = getWhatsAppNumber(inquiry?.phone);

    if (!number) {
      alert("Client phone number is not available.");
      return;
    }

    const message = `Hello ${inquiry.name || ""}, this is Expo Brand Wakers. We received your enquiry regarding ${
      inquiry.service || "your requirement"
    }. We would like to discuss your requirements with you. Please let us know a convenient time to connect.`;

    const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // ----------------------------------------------------
  // STATUS HELPERS
  // ----------------------------------------------------
  const normalizeStatus = (status) => {
    if (!status || status === "New") return "New Enquiry";
    if (status === "In Progress") return "Contacted";
    if (status === "Resolved") return "Project Confirmed";

    return status;
  };

  // ----------------------------------------------------
  // RECENT ACTIVITY HELPERS
  // ----------------------------------------------------
  const recentActivities = adminNotifications;
  const activityPageCount = Math.max(1, Math.ceil(recentActivities.length / activityPageSize));
  const paginatedActivities = recentActivities.slice(
    (activityPage - 1) * activityPageSize,
    activityPage * activityPageSize,
  );

  useEffect(() => {
    if (activityPage > activityPageCount) setActivityPage(activityPageCount);
  }, [activityPage, activityPageCount]);

  // ----------------------------------------------------
  // STATUS UPDATE
  // ----------------------------------------------------
  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await apiFetch(`${API_BASE}/api/admin/inquiry/status/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(true),
        body: JSON.stringify({
          status: newStatus,
        }),
      });

      const result = await res.json();

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      if (result.success) {
        showNotification("Inquiry status updated successfully!");
        fetchData();
      } else {
        alert(result.error || "Status update failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server connection error");
    }
  };


  // ----------------------------------------------------
  // SAVE INQUIRY CRM DETAILS
  // ----------------------------------------------------
  const handleSaveCRM = async () => {
    if (!selectedInquiry?._id) return;

    try {
      const res = await apiFetch(
        `${API_BASE}/api/admin/inquiry/${selectedInquiry._id}/crm`,
        {
          method: "PATCH",
          headers: getAuthHeaders(true),
          body: JSON.stringify({
            priority: selectedInquiry.priority || "Normal",
            assignedTo: selectedInquiry.assignedTo || "",
            followUpAt: selectedInquiry.followUpAt || null,
            internalNotes: selectedInquiry.internalNotes || "",
          }),
        },
      );

      const result = await res.json();

      if (res.status === 401 || res.status === 403) {
        handleUnauthorized();
        return;
      }

      if (!res.ok || !result.success) {
        showNotification(result.error || "CRM details save nahi hui");
        return;
      }

      const updated = result.updatedInquiry;

      setSelectedInquiry(updated);

      setData((prev) => ({
        ...prev,
        inquiries: prev.inquiries.map((item) =>
          item._id === updated._id ? updated : item,
        ),
      }));

      showNotification("CRM details successfully saved!");
    } catch (err) {
      console.error("CRM save error:", err);
      showNotification("Server connection error");
    }
  };


  // ----------------------------------------------------
  // DELETE
  // ----------------------------------------------------
  const handleDelete = async (type, id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      const endpoint =
        type === "inquiry"
          ? `/api/admin/inquiry/${id}`
          : `/api/admin/subscriber/${id}`;

      const res = await apiFetch(`${API_BASE}${endpoint}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const result = await res.json();

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      if (result.success) {
        showNotification("Item deleted successfully!");
        fetchData();
      } else {
        alert(result.error || "Delete failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting item");
    }
  };

  // ----------------------------------------------------
  // CSV EXPORT
  // ----------------------------------------------------
  const exportToCSV = () => {
    const items = activeTab === "inquiries" ? data.inquiries : data.subscribers;

    if (items.length === 0) {
      alert("No data available to export!");
      return;
    }

    const headers =
      activeTab === "inquiries"
        ? ["Name", "Email", "Phone", "Service", "Status", "Message", "Date"]
        : ["Email", "Subscribed Date"];

    const rows = items.map((item) =>
      activeTab === "inquiries"
        ? [
            item.name || "", 
            item.email || "",
            item.phone || "",
            item.service || "",
            normalizeStatus(item.status),
            `"${(item.message || "").replace(/"/g, '""')}"`,
            item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "",
          ]
        : [
            item.email || "",
            item.subscribedAt
              ? new Date(item.subscribedAt).toLocaleDateString()
              : "",
          ],
    );

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent); 

    const link = document.createElement("a"); 


    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeTab}_export.csv`);

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showNotification("Data exported successfully!");
  };

  const exportToExcel = (exportData, fileName = "Expo-Brand-Wakers") => {
    if (!Array.isArray(exportData) || exportData.length === 0) {
      alert("Export karne ke liye koi data available nahi hai.");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
    XLSX.writeFile(workbook, `${fileName}.xlsx`);
  };

  // ----------------------------------------------------
  // STEP 5 — SEARCH + ADVANCED FILTERS
  // ----------------------------------------------------
  // Keep all three service filters visible even when there are no enquiries
  // for a particular service yet.
  const serviceOptions = [
    "All",
    "Exhibition Stand Design & Fabrication",
    "Graphic Design & Brand Identity",
    "Web, Social Media & Digital Branding",
  ];

  const isDateMatch = (createdAt) => {
    if (dateFilter === "All") return true;
    if (!createdAt) return false;

    const date = new Date(createdAt);
    const now = currentTime;

    if (dateFilter === "Today") {
      return date.toDateString() === now.toDateString();
    }

    if (dateFilter === "This Week") {
      const start = new Date(now);
      const day = start.getDay(); 

      start.setDate(now.getDate() - (day === 0 ? 6 : day - 1));

      start.setHours(0, 0, 0, 0);

      return date >= start && date <= now;
    }

    if (dateFilter === "This Month") {
      return (
        date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth()
      );
    }

    return true;
  };
  

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setServiceFilter("All");
    setDateFilter("All");
  };

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    statusFilter !== "All" ||
    serviceFilter !== "All" ||
    dateFilter !== "All";

  const filteredInquiries = data.inquiries.filter((item) => {
    const search = searchTerm.trim().toLowerCase();

    const itemStatus = normalizeStatus(item.status);

    const matchesSearch =
      !search ||
      item.name?.toLowerCase().includes(search) ||
      item.email?.toLowerCase().includes(search) ||
      item.phone?.toLowerCase().includes(search) ||
      item.service?.toLowerCase().includes(search) ||
      item.message?.toLowerCase().includes(search) ||
      itemStatus.toLowerCase().includes(search);

    const matchesStatus = statusFilter === "All" || itemStatus === statusFilter;

    const matchesService =
      serviceFilter === "All" || item.service === serviceFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesService &&
      isDateMatch(item.createdAt)
    );
  });

  const filteredSubscribers = data.subscribers.filter((sub) =>
    sub.email?.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  const inquiryPageCount = Math.max(1, Math.ceil(filteredInquiries.length / inquiryPageSize));
  const subscriberPageCount = Math.max(1, Math.ceil(filteredSubscribers.length / subscriberPageSize));
  const paginatedInquiries = filteredInquiries.slice((inquiryPage - 1) * inquiryPageSize, inquiryPage * inquiryPageSize);
  const paginatedSubscribers = filteredSubscribers.slice((subscriberPage - 1) * subscriberPageSize, subscriberPage * subscriberPageSize);

  useEffect(() => {
    if (inquiryPage > inquiryPageCount) setInquiryPage(inquiryPageCount);
  }, [inquiryPage, inquiryPageCount]);

  useEffect(() => {
    if (subscriberPage > subscriberPageCount) setSubscriberPage(subscriberPageCount);
  }, [subscriberPage, subscriberPageCount]);

  // ----------------------------------------------------
  // BASIC DASHBOARD STATISTICS
  // ----------------------------------------------------
  const totalInquiries = data.inquiries.length;

  const newInquiries = data.inquiries.filter(
    (item) => normalizeStatus(item.status) === "New Enquiry",
  ).length;

  const now = currentTime;
  const followUpWindowEnd = now.getTime() + 7 * 24 * 60 * 60 * 1000;
  const followUpReminders = data.inquiries
    .filter((item) => {
      if (!item.followUpAt) return false;
      if (["Project Confirmed", "Not Proceeding"].includes(normalizeStatus(item.status))) {
        return false;
      }

      const followUpTime = new Date(item.followUpAt).getTime();
      return Number.isFinite(followUpTime) && followUpTime <= followUpWindowEnd;
    })
    .sort(
      (first, second) =>
        new Date(first.followUpAt).getTime() -
        new Date(second.followUpAt).getTime(),
    );
  const overdueFollowUpCount = followUpReminders.filter(
    (item) => new Date(item.followUpAt).getTime() < now.getTime(),
  ).length;

  const thisMonthInquiries = data.inquiries.filter((item) => {
    if (!item.createdAt) return false;

    const date = new Date(item.createdAt);

    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  }).length;

  const totalSubscribers = data.subscribers.length;

  // ====================================================
  // STEP 10 — ANALYTICS
  // ====================================================

  const statusCounts = STATUS_OPTIONS.reduce((acc, status) => {
    acc[status] = data.inquiries.filter(
      (item) => normalizeStatus(item.status) === status,
    ).length;

    return acc;
  }, {});

  const projectConfirmed = statusCounts["Project Confirmed"] || 0;

  const proposalSent = statusCounts["Proposal Sent"] || 0;

  const conversionRate =
    totalInquiries > 0
      ? ((projectConfirmed / totalInquiries) * 100).toFixed(1)
      : "0.0";

  const serviceCounts = data.inquiries.reduce((acc, item) => {
    const service = item.service || "General Inquiry";

    acc[service] = (acc[service] || 0) + 1;

    return acc;
  }, {});

  const serviceAnalytics = Object.entries(serviceCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const maxServiceCount =
    serviceAnalytics.length > 0
      ? Math.max(...serviceAnalytics.map((item) => item[1]))
      : 1;

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthlyAnalytics = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();

    date.setMonth(date.getMonth() - (5 - index));

    const month = date.getMonth();
    const year = date.getFullYear();

    const count = data.inquiries.filter((item) => {
      if (!item.createdAt) return false;

      const inquiryDate = new Date(item.createdAt);

      return (
        inquiryDate.getMonth() === month && inquiryDate.getFullYear() === year
      );
    }).length;

    return {
      label: monthNames[month],
      count,
    };
  });

  const maxMonthlyCount = Math.max(
    ...monthlyAnalytics.map((item) => item.count),
    1,
  );

  const statusAnalytics = [
    {
      label: "New Enquiry",
      value: statusCounts["New Enquiry"] || 0,
      className: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      barClass: "bg-blue-500",
    },
    {
      label: "Contacted",
      value: statusCounts["Contacted"] || 0,
      className: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      barClass: "bg-cyan-500",
    },
    {
      label: "Discussion",
      value: statusCounts["Discussion"] || 0,
      className: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      barClass: "bg-yellow-500",
    },
    {
      label: "Proposal Sent",
      value: statusCounts["Proposal Sent"] || 0,
      className: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      barClass: "bg-purple-500",
    },
    {
      label: "Project Confirmed",
      value: statusCounts["Project Confirmed"] || 0,
      className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      barClass: "bg-emerald-500",
    },
    {
      label: "Not Proceeding",
      value: statusCounts["Not Proceeding"] || 0,
      className: "bg-red-500/10 text-red-400 border-red-500/20",
      barClass: "bg-red-500",
    },
  ];

  const maxStatusCount = Math.max(
    ...statusAnalytics.map((item) => item.value),
    1,
  );

  // ----------------------------------------------------
  // LOGIN SCREEN
  // ----------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md p-8 rounded-3xl bg-[#141414] border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#ef4f25]/10 rounded-full blur-3xl" />

          <div className="text-center mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ef4f25] mb-4 hover:opacity-80 transition"
            >
              <ArrowLeft size={14} />
              Back to Website
            </Link>

            <h2 className="text-2xl font-black uppercase tracking-tight text-white">
              Admin <span className="text-[#ef4f25]">Portal</span>
            </h2>

            <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">
              Expo Brand Wakers Security
            </p>
          </div>

          {loginError && (
            <div className="p-3 mb-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center font-medium">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Username
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Enter admin username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#ef4f25] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#ef4f25] transition"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#ef4f25] hover:bg-[#d9421b] text-sm font-bold uppercase tracking-wider shadow-[0_4px_20px_rgba(239,79,37,0.4)] transition mt-2"
            >
              Secure Login
            </button>
          </form>
        </div>
      </div>
    );
  }


  // ----------------------------------------------------
  // MAIN DASHBOARD
  // ----------------------------------------------------
  return (
    <div className="min-h-screen bg-[#090909] text-white font-sans p-3 sm:p-5 lg:pl-[286px] lg:pr-8 lg:py-8 xl:pr-10 selection:bg-[#ef4f25] selection:text-white relative">
      {/* PREMIUM DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 z-40 w-[258px] flex-col border-r border-white/[0.08] bg-[#0d0d0d]/95 px-5 py-7 backdrop-blur-2xl">
        <Link to="/" className="flex items-center gap-3 px-2 mb-10 group">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ef4f25] text-white shadow-[0_8px_24px_rgba(239,79,37,0.28)]">
            <Layers size={22} />
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] font-black tracking-wide text-white">
              EXPO BRAND
            </span>
            <span className="block text-[11px] font-bold tracking-[0.2em] text-[#ef4f25]">
              WAKERS
            </span>
          </span>
        </Link>
        <p className="px-3 mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-gray-600">
          Workspace
        </p>
        <nav className="space-y-1.5">
          <button
            type="button"
            onClick={() => { setActiveTab("overview"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold ${activeTab === "overview" ? "border-[#ef4f25]/20 bg-[#ef4f25]/10 text-white" : "border-transparent text-gray-500 hover:bg-white/[0.04] hover:text-white"}`}
          >
            <Layers size={18} className="text-[#ef4f25]" /> Overview{" "}
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#ef4f25]" />
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("inquiries");
              document
                .getElementById("records-section")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition ${activeTab === "inquiries" ? "border-white/[0.08] bg-white/[0.05] text-white" : "border-transparent text-gray-500 hover:bg-white/[0.04] hover:text-white"}`}
          >
            <MessageCircle
              size={18}
              className={activeTab === "inquiries" ? "text-[#ef4f25]" : ""}
            />{" "}
            Enquiries{" "}
            <span className="ml-auto rounded-lg bg-white/[0.06] px-2 py-0.5 text-[10px] text-gray-400">
              {totalInquiries}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("subscribers");
              setSearchTerm("");
              document
                .getElementById("records-section")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition ${activeTab === "subscribers" ? "border-white/[0.08] bg-white/[0.05] text-white" : "border-transparent text-gray-500 hover:bg-white/[0.04] hover:text-white"}`}
          >
            <Mail
              size={18}
              className={activeTab === "subscribers" ? "text-[#ef4f25]" : ""}
            />{" "}
            Subscribers{" "}
            <span className="ml-auto rounded-lg bg-white/[0.06] px-2 py-0.5 text-[10px] text-gray-400">
              {totalSubscribers}
            </span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab("analytics"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition ${activeTab === "analytics" ? "border-white/[0.08] bg-white/[0.05] text-white" : "border-transparent text-gray-500 hover:bg-white/[0.04] hover:text-white"}`}
          >
            <BarChart3 size={18} className={activeTab === "analytics" ? "text-[#ef4f25]" : ""} /> Analytics
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("portfolio");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition ${
              activeTab === "portfolio"
                ? "border-white/[0.08] bg-white/[0.05] text-white"
                : "border-transparent text-gray-500 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <Layers
              size={18}
              className={activeTab === "portfolio" ? "text-[#ef4f25]" : ""}
            />
            Portfolio Management
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("gallery");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition ${
              activeTab === "gallery"
                ? "border-white/[0.08] bg-white/[0.05] text-white"
                : "border-transparent text-gray-500 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <ImagePlus size={18} className={activeTab === "gallery" ? "text-[#ef4f25]" : ""} />
            Gallery Management
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("country-projects");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition ${
              activeTab === "country-projects"
                ? "border-white/[0.08] bg-white/[0.05] text-white"
                : "border-transparent text-gray-500 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <Globe2 size={18} className={activeTab === "country-projects" ? "text-[#ef4f25]" : ""} />
            Country Projects
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("content");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm font-semibold transition ${
              activeTab === "content"
                ? "border-white/[0.08] bg-white/[0.05] text-white"
                : "border-transparent text-gray-500 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <FileText size={18} className={activeTab === "content" ? "text-[#ef4f25]" : ""} />
            Website Content
          </button>
        </nav>
        <div className="mt-auto rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
            <span className="text-[11px] font-semibold text-gray-300">
              Admin session active
            </span>
          </div>
          <p className="text-[10px] leading-5 text-gray-600">
            Manage enquiries, monitor project progress and keep your audience
            organised.
          </p>
          <button
            onClick={handleLogout}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.06] px-3 py-2.5 text-xs font-bold text-red-400 transition hover:bg-red-500 hover:text-white"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>

      {/* COMPACT MOBILE NAVIGATION */}
      <div className="relative z-10 mb-5 flex gap-2 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#111] p-2 lg:hidden">
        <button
          onClick={() => { setActiveTab("overview"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${activeTab === "overview" ? "bg-[#ef4f25]/10 text-[#ef4f25]" : "text-gray-500"}`}
        >
          Overview
        </button>
        <button
          onClick={() => {
            setActiveTab("inquiries");
            document
              .getElementById("records-section")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${activeTab === "inquiries" ? "bg-white/10 text-white" : "text-gray-500"}`}
        >
          Enquiries
        </button>
        <button
          onClick={() => {
            setActiveTab("subscribers");
            setSearchTerm("");
            document
              .getElementById("records-section")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${activeTab === "subscribers" ? "bg-white/10 text-white" : "text-gray-500"}`}
        >
          Subscribers
        </button>
        <button
          onClick={() => { setActiveTab("analytics"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${activeTab === "analytics" ? "bg-white/10 text-white" : "text-gray-500"}`}
        >
          Analytics
        </button>
        <button
          onClick={() => { setActiveTab("portfolio"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${activeTab === "portfolio" ? "bg-white/10 text-white" : "text-gray-500"}`}
        >
          Portfolio
        </button>
        <button
          onClick={() => { setActiveTab("gallery"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${activeTab === "gallery" ? "bg-white/10 text-white" : "text-gray-500"}`}
        >
          Gallery
        </button>
        <button
          onClick={() => { setActiveTab("country-projects"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${activeTab === "country-projects" ? "bg-white/10 text-white" : "text-gray-500"}`}
        >
          Country Projects
        </button>
        <button
          onClick={() => { setActiveTab("content"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold ${activeTab === "content" ? "bg-white/10 text-white" : "text-gray-500"}`}
        >
          Website Content
        </button>
      </div>

      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -top-40 -right-40 h-[420px] w-[420px] rounded-full bg-[#ef4f25]/[0.035] blur-[120px]" />
        <div className="absolute top-[45%] -left-48 h-[380px] w-[380px] rounded-full bg-blue-500/[0.025] blur-[120px]" />
      </div>

      {/* Toast */}
      {notification && (
        <div className="fixed top-5 right-5 z-[200] flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm shadow-2xl backdrop-blur-md">
          <CheckCircle2 size={18} />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <div className="relative z-10 max-w-[1600px] 2xl:max-w-[1840px] 3xl:max-w-[2200px] mx-auto rounded-3xl border border-white/[0.07] bg-[#0e0e0e]/80 px-5 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-8 border-b border-white/10 pb-7">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ef4f25] mb-2 hover:opacity-80 transition"
          >
            <ArrowLeft size={14} />
            Back to Website
          </Link>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black uppercase tracking-[-0.035em] text-white">
            Expo Brand <span className="text-[#ef4f25]">Wakers</span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-500 tracking-[0.16em] uppercase mt-1">
            Management & Analytics Control Panel
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {(activeTab === "inquiries" || activeTab === "subscribers") && <>
          <button
            onClick={exportToCSV}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#ef4f25]/50 text-sm font-semibold transition-all duration-300 hover:bg-white/[0.08] hover:-translate-y-0.5"
          >
            <Download size={15} className="text-[#ef4f25]" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() =>
              exportToExcel(activeTab === "inquiries" ? data.inquiries : data.subscribers, activeTab === "inquiries" ? "Expo-Brand-Wakers-Enquiries" : "Expo-Brand-Wakers-Subscribers")
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ef4f25]/10 border border-[#ef4f25]/30 hover:bg-[#ef4f25]/20 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
          >
            <Download size={15} className="text-[#ef4f25]" />
            <span>Export Excel</span>
          </button>
          </>}

          <button
            onClick={fetchData}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ef4f25] hover:bg-[#d9421b] text-sm font-bold shadow-[0_8px_25px_rgba(239,79,37,0.22)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            <span>Refresh</span>
          </button>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/5 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white text-sm font-bold transition-all duration-300 hover:-translate-y-0.5"
          >
            <LogOut size={15} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      <div className="relative z-10 max-w-[1600px] 2xl:max-w-[1840px] 3xl:max-w-[2200px] mx-auto">
        {activeTab === "portfolio" && (
          <PortfolioManagement onBack={() => setActiveTab("overview")} />
        )}

        {activeTab === "gallery" && <GalleryManagement />}

        {activeTab === "country-projects" && <CountryProjectsManagement />}

        {activeTab === "content" && <ContentManagement />}

        {/* ==================================================
            OVERVIEW CARDS
        ================================================== */}
        {activeTab === "overview" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 2xl:gap-6 mb-9">
          {/* TOTAL */}
          <div className="p-5 sm:p-6 rounded-[22px] bg-[#131313] border border-white/10 flex items-center justify-between relative overflow-hidden group hover:border-[#ef4f25]/40 hover:-translate-y-0.5 shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition-all duration-300">
            <div className="absolute right-0 top-0 w-32 h-32 bg-[#ef4f25]/5 rounded-full blur-2xl" />

            <div className="relative z-10">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Total Inquiries
              </p>

              <h3 className="text-4xl sm:text-[42px] font-black tracking-tight text-white mt-2">
                {totalInquiries}
              </h3>

              <p className="text-xs text-gray-500 mt-1 font-medium">
                All received leads
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-[#ef4f25]/10 border border-[#ef4f25]/30 flex items-center justify-center text-[#ef4f25] relative z-10">
              <Layers size={26} />
            </div>
          </div>

          {/* NEW */}
          <div className="p-5 sm:p-6 rounded-[22px] bg-[#131313] border border-white/10 flex items-center justify-between relative overflow-hidden group hover:border-emerald-500/40 hover:-translate-y-0.5 shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition-all duration-300">
            <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl" />

            <div className="relative z-10">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                New Inquiries
              </p>

              <h3 className="text-4xl sm:text-[42px] font-black tracking-tight text-white mt-2">
                {newInquiries}
              </h3>

              <p className="text-xs text-emerald-400 mt-1 font-medium">
                Awaiting action
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 relative z-10">
              <Clock3 size={26} />
            </div>
          </div>

          {/* MONTH */}
          <div className="p-5 sm:p-6 rounded-[22px] bg-[#131313] border border-white/10 flex items-center justify-between relative overflow-hidden group hover:border-blue-500/40 hover:-translate-y-0.5 shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition-all duration-300">
            <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl" />

            <div className="relative z-10">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                This Month
              </p>

              <h3 className="text-4xl sm:text-[42px] font-black tracking-tight text-white mt-2">
                {thisMonthInquiries}
              </h3>

              <p className="text-xs text-blue-400 mt-1 font-medium">
                Current month leads
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 relative z-10">
              <CalendarDays size={26} />
            </div>
          </div>

          {/* SUBSCRIBERS */}
          <div className="p-5 sm:p-6 rounded-[22px] bg-[#131313] border border-white/10 flex items-center justify-between relative overflow-hidden group hover:border-purple-500/40 hover:-translate-y-0.5 shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition-all duration-300">
            <div className="absolute right-0 top-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl" />

            <div className="relative z-10">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                Subscribers
              </p>

              <h3 className="text-4xl sm:text-[42px] font-black tracking-tight text-white mt-2">
                {totalSubscribers}
              </h3>

              <p className="text-xs text-purple-400 mt-1 font-medium">
                Newsletter audience
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 relative z-10">
              <Mail size={26} />
            </div>
          </div>
        </div>

        )}

        {activeTab === "overview" && (
          <section
            aria-labelledby="follow-up-reminders-heading"
            className="mb-8 rounded-2xl border border-white/10 bg-[#131313] p-5 sm:p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25]">
                  Lead follow-up
                </p>
                <h2
                  id="follow-up-reminders-heading"
                  className="mt-1 text-lg font-bold text-white"
                >
                  Due &amp; upcoming reminders
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Overdue and next 7 days&apos; follow-ups. A daily email digest
                  for overdue and today&apos;s follow-ups is sent at 9:00 AM IST.
                </p>
              </div>
              {overdueFollowUpCount > 0 && (
                <span className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-bold text-red-400">
                  {overdueFollowUpCount} overdue
                </span>
              )}
            </div>

            {followUpReminders.length === 0 ? (
              <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-sm text-gray-500">
                No follow-ups due soon. Set a follow-up date in an inquiry to
                get a reminder here.
              </p>
            ) : (
              <div className="space-y-2">
                {followUpReminders.slice(0, 5).map((item) => {
                  const followUpDate = new Date(item.followUpAt);
                  const isOverdue = followUpDate.getTime() < now.getTime();

                  return (
                    <button
                      key={item._id}
                      type="button"
                      onClick={() => handleViewInquiry(item)}
                      aria-label={`Open follow-up for ${item.name || item.email || "inquiry"}`}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left transition hover:border-[#ef4f25]/30"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-white">
                          {item.name || item.email || "New inquiry"}
                        </span>
                        <span className="mt-1 block truncate text-xs text-gray-500">
                          {item.service || "General Inquiry"}
                          {item.assignedTo ? ` · Assigned to ${item.assignedTo}` : " · Unassigned"}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 text-right text-xs font-semibold ${
                          isOverdue ? "text-red-400" : "text-[#ef4f25]"
                        }`}
                      >
                        <span className="block">
                          {isOverdue ? "Overdue" : "Upcoming"}
                        </span>
                        <span className="mt-1 block text-[10px] font-medium text-gray-500">
                          {followUpDate.toLocaleString([], {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </span>
                      </span>
                    </button>
                  );
                })}
                {followUpReminders.length > 5 && (
                  <p className="pt-1 text-center text-xs text-gray-500">
                    Showing 5 of {followUpReminders.length} follow-ups.
                  </p>
                )}
              </div>
            )}
          </section>
        )}

        {/* ==================================================
            RECENT ACTIVITY & NOTIFICATIONS
        ================================================== */}
        {activeTab === "overview" && (
        <section className="mb-8 rounded-[24px] border border-white/10 bg-[#131313] p-5 sm:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.18)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25]">
                Workspace Updates
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <Activity size={22} className="text-[#ef4f25]" />
                Recent Activity
              </h2>
              <p className="mt-1 text-sm text-gray-500">
             Latest updates from your admin workspace.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-xl border border-[#ef4f25]/25 bg-[#ef4f25]/10 px-3 py-2 text-xs font-bold text-[#ef4f25]">
                {unreadActivityCount} unread
              </span>
              <button
                type="button"
                onClick={markAllActivitiesAsRead}
                disabled={unreadActivityCount === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-gray-300 transition hover:border-[#ef4f25]/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCheck size={15} />
                Mark all read
              </button>
              <button
                type="button"
                onClick={() => setNotificationsOpen((open) => !open)}
                aria-label="Toggle notification details"
                aria-expanded={notificationsOpen}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-300 transition hover:border-[#ef4f25]/50 hover:text-[#ef4f25]"
              >
                <Bell size={18} />
                {unreadActivityCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ef4f25] px-1 text-[10px] font-black text-white">
                    {unreadActivityCount > 9 ? "9+" : unreadActivityCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {notificationsOpen && (
            <div className="mb-5 rounded-2xl border border-[#ef4f25]/20 bg-[#ef4f25]/[0.04] p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#ef4f25]">
                Notification Centre
              </p>
              <p className="text-sm leading-6 text-gray-300">
                You have {unreadActivityCount} unread item
                {unreadActivityCount === 1 ? "" : "s"} in your recent activity.
                Select an activity to mark it as read. Enquiry updates can open their related enquiry when available.
              </p>
            </div>
          )}

          {recentActivities.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 px-5 py-10 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] text-gray-500">
                <Bell size={22} />
              </div>
              <p className="font-semibold text-white">No recent activity yet</p>
              <p className="mt-1 text-sm text-gray-500">
              New workspace updates will appear here when available.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {paginatedActivities.map((activity) => {
                const isRead = Boolean(activity.isRead);

                return (
                  <button
                    key={activity._id}
                    type="button"
                    onClick={() => openActivity(activity)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200 hover:border-[#ef4f25]/40 hover:bg-white/[0.035] ${
                      isRead
                        ? "border-white/[0.07] bg-white/[0.015]"
                        : "border-[#ef4f25]/20 bg-[#ef4f25]/[0.035]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isRead
                          ? "border-white/10 bg-white/[0.04] text-gray-400"
                          : "border-[#ef4f25]/25 bg-[#ef4f25]/10 text-[#ef4f25]"
                      }`}
                    >
                      <Mail size={18} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-white">
                          {activity.title || "Workspace update"}
                        </span>
                        {!isRead && (
                          <span className="h-2 w-2 rounded-full bg-[#ef4f25]" />
                        )}
                      </span>
                      <span className="mt-1 block text-xs text-gray-400">
                        By {activity.actor || "Admin"}
                        {activity.entityType ? ` · ${activity.entityType}` : ""}
                      </span>
                      <span className="mt-2 block text-sm text-gray-300">
                        {activity.message || "A workspace update occurred."}
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-lg border border-white/10 bg-black/20 px-2 py-1 text-[10px] font-semibold text-gray-300">
                          {activity.type || "activity"}
                        </span>
                        <span className="text-[11px] text-gray-500">
                          {new Date(activity.createdAt).toLocaleString()}
                        </span>
                      </span>
                    </span>

                    <Eye size={16} className="mt-1 shrink-0 text-gray-500" />
                  </button>
                );
              })}
            </div>
          )}

          {recentActivities.length > 0 && (
            <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                <label className="flex items-center gap-2">
                  <select
                    value={activityPageSize}
                    onChange={(e) => { setActivityPageSize(Number(e.target.value)); setActivityPage(1); }}
                    className="rounded-lg border border-white/10 bg-[#1b1b1b] px-2 py-1.5 text-xs text-white outline-none focus:border-[#ef4f25]/60"
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                  </select>
                </label>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActivityPage((page) => Math.max(1, page - 1))}
                  disabled={activityPage <= 1}
                  className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 hover:border-[#ef4f25]/50 disabled:cursor-not-allowed disabled:opacity-30"
                >Previous</button>
                <span className="min-w-[90px] text-center text-xs font-semibold text-white">Page {activityPage} of {activityPageCount}</span>
                <button
                  type="button"
                  onClick={() => setActivityPage((page) => Math.min(activityPageCount, page + 1))}
                  disabled={activityPage >= activityPageCount}
                  className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 hover:border-[#ef4f25]/50 disabled:cursor-not-allowed disabled:opacity-30"
                >Next</button>
              </div>
            </div>
          )}
        </section>

        )}

        {activeTab === "overview" && (
          <section className="mb-8 grid grid-cols-1 xl:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-white/10 bg-[#131313] p-5">
              <div className="mb-4 flex items-center justify-between gap-3"><div><h2 className="text-lg font-bold text-white">Recent Inquiries</h2><p className="text-xs text-gray-500 mt-1">Latest customer requests</p></div><button onClick={() => setActiveTab("inquiries")} className="text-xs font-bold text-[#ef4f25] hover:text-white">View all →</button></div>
              <div className="space-y-3">
                {data.inquiries.slice(0, 5).map((item) => <button key={item._id} onClick={() => handleViewInquiry(item)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left hover:border-[#ef4f25]/30"><span className="min-w-0"><span className="block truncate text-sm font-semibold text-white">{item.name || item.email || "New inquiry"}</span><span className="mt-1 block truncate text-xs text-gray-500">{item.service || "General Inquiry"}</span></span><span className="shrink-0 rounded-lg bg-[#ef4f25]/10 px-2 py-1 text-[10px] text-[#ef4f25]">{normalizeStatus(item.status)}</span></button>)}
                {data.inquiries.length === 0 && <p className="py-5 text-sm text-gray-500">No inquiries received yet.</p>}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#131313] p-5">
              <div className="mb-4 flex items-center justify-between gap-3"><div><h2 className="text-lg font-bold text-white">Recent Subscribers</h2><p className="text-xs text-gray-500 mt-1">Latest newsletter signups</p></div><button onClick={() => { setSearchTerm(""); setSubscriberPage(1); setActiveTab("subscribers"); }} className="text-xs font-bold text-[#ef4f25] hover:text-white">View all →</button></div>
              <div className="space-y-3">
                {data.subscribers.slice(0, 5).map((sub) => <div key={sub._id} className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3"><span className="min-w-0 truncate text-sm text-white">{sub.email}</span><span className="shrink-0 text-[10px] text-gray-500">{sub.subscribedAt ? new Date(sub.subscribedAt).toLocaleDateString() : "—"}</span></div>)}
                {data.subscribers.length === 0 && <p className="py-5 text-sm text-gray-500">No subscribers yet.</p>}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#131313] p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div><h2 className="text-lg font-bold text-white">Analytics Snapshot</h2><p className="mt-1 text-xs text-gray-500">Lead trends and conversion at a glance</p></div>
                <button onClick={() => setActiveTab("analytics")} className="text-xs font-bold text-[#ef4f25] hover:text-white">Full analytics →</button>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="rounded-xl border border-white/5 bg-white/[0.025] p-3"><p className="text-xs text-gray-500">Total leads</p><p className="mt-1 text-2xl font-black text-white">{totalInquiries}</p></div>
                <div className="rounded-xl border border-white/5 bg-white/[0.025] p-3"><p className="text-xs text-gray-500">Conversion rate</p><p className="mt-1 text-2xl font-black text-emerald-400">{conversionRate}%</p></div>
              </div>
              <p className="mb-3 text-xs font-semibold text-gray-400">Enquiries — last 6 months</p>
              <div className="flex h-24 items-end gap-3 border-b border-white/10 px-1">
                {monthlyAnalytics.map((item) => <div key={`overview-${item.label}`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"><span className="text-[10px] text-gray-400">{item.count}</span><div title={`${item.label}: ${item.count} enquiries`} className="w-full max-w-8 rounded-t-md bg-gradient-to-t from-[#ef4f25] to-[#ff8a68]" style={{ height: `${item.count === 0 ? 4 : Math.max(12, (item.count / maxMonthlyCount) * 72)}%` }} /><span className="text-[9px] text-gray-500">{item.label}</span></div>)}
              </div>
              {serviceAnalytics.length > 0 && <div className="mt-4 space-y-2">{serviceAnalytics.slice(0, 3).map(([service, count]) => <div key={`overview-service-${service}`} className="flex items-center justify-between gap-3 text-xs"><span className="truncate text-gray-400">{service}</span><span className="font-bold text-[#ef4f25]">{count}</span></div>)}</div>}
            </div>
          </section>
        )}

        {/* ==================================================
            STEP 10 — ANALYTICS
        ================================================== */}
        {activeTab === "analytics" && (
        <section id="analytics-section" className="mb-8 scroll-mt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef4f25]">
                Business Intelligence
              </p>

              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Lead Analytics
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Track enquiries, pipeline progress and conversions.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5">
              <BarChart3 size={15} className="text-[#ef4f25]" />
              Live dashboard data
            </div>
          </div>

          {/* ANALYTICS SUMMARY */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 2xl:gap-6 mb-6">
            <div className="rounded-[22px] bg-[#131313] border border-white/10 p-5 sm:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.16)] hover:border-white/15 transition-colors">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#ef4f25]/10 border border-[#ef4f25]/20 flex items-center justify-center text-[#ef4f25]">
                  <Users size={21} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Total Leads
                </span>
              </div>

              <h3 className="text-3xl sm:text-[36px] font-black tracking-tight mt-5">
                {totalInquiries}
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                All enquiries received
              </p>
            </div>

            <div className="rounded-[22px] bg-[#131313] border border-white/10 p-5 sm:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.16)] hover:border-white/15 transition-colors">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Target size={21} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Conversion
                </span>
              </div>

              <h3 className="text-3xl sm:text-[36px] font-black tracking-tight mt-5 text-emerald-400">
                {conversionRate}%
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Confirmed projects / total leads
              </p>
            </div>

            <div className="rounded-[22px] bg-[#131313] border border-white/10 p-5 sm:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.16)] hover:border-white/15 transition-colors">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <BriefcaseBusiness size={21} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Confirmed
                </span>
              </div>

              <h3 className="text-3xl sm:text-[36px] font-black tracking-tight mt-5 text-purple-400">
                {projectConfirmed}
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Projects successfully confirmed
              </p>
            </div>

            <div className="rounded-[22px] bg-[#131313] border border-white/10 p-5 sm:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.16)] hover:border-white/15 transition-colors">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
                  <TrendingUp size={21} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Proposal Sent
                </span>
              </div>

              <h3 className="text-3xl sm:text-[36px] font-black tracking-tight mt-5 text-yellow-400">
                {proposalSent}
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Leads currently in proposal stage
              </p>
            </div>
          </div>

          {/* CHARTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 2xl:gap-8">
            {/* MONTHLY TREND */}
            <div className="rounded-[22px] bg-[#131313] border border-white/10 p-5 sm:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.16)]">
              <div className="flex items-center justify-between mb-7">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Monthly Enquiries
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">Last 6 months</p>
                </div>

                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <TrendingUp size={19} />
                </div>
              </div>

              <div className="h-56 flex items-end gap-3 sm:gap-5 border-b border-white/10">
                {monthlyAnalytics.map((item) => {
                  const height =
                    item.count === 0
                      ? 4
                      : Math.max(12, (item.count / maxMonthlyCount) * 100);

                  return (
                    <div
                      key={`${item.label}-${item.count}`}
                      className="flex-1 h-full flex flex-col justify-end items-center gap-2"
                    >
                      <span className="text-[11px] font-bold text-gray-300">
                        {item.count}
                      </span>

                      <div
                        className="w-full max-w-[42px] rounded-t-lg bg-gradient-to-t from-[#ef4f25] to-[#ff8a68] transition-all duration-500"
                        style={{
                          height: `${height}%`,
                        }}
                        title={`${item.label}: ${item.count} enquiries`}
                      />

                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 translate-y-6">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="h-7" />
            </div>

            {/* SERVICE BREAKDOWN */}
            <div className="rounded-[22px] bg-[#131313] border border-white/10 p-5 sm:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.16)]">
              <div className="flex items-center justify-between mb-7">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Service-wise Enquiries
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Most requested services
                  </p>
                </div>

                <div className="w-10 h-10 rounded-xl bg-[#ef4f25]/10 border border-[#ef4f25]/20 flex items-center justify-center text-[#ef4f25]">
                  <BriefcaseBusiness size={19} />
                </div>
              </div>

              {serviceAnalytics.length === 0 ? (
                <div className="h-56 flex items-center justify-center text-sm text-gray-500">
                  No service data available yet.
                </div>
              ) : (
                <div className="space-y-5">
                  {serviceAnalytics.map(([service, count]) => {
                    const width = (count / maxServiceCount) * 100;

                    return (
                      <div key={service}>
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <p className="text-xs sm:text-sm font-semibold text-gray-300 truncate">
                            {service}
                          </p>

                          <span className="shrink-0 text-xs font-bold text-[#ef4f25]">
                            {count}
                          </span>
                        </div>

                        <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#ef4f25] transition-all duration-500"
                            style={{
                              width: `${width}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* PIPELINE */}
          <div className="mt-5 rounded-[22px] bg-[#131313] border border-white/10 p-5 sm:p-6 shadow-[0_12px_35px_rgba(0,0,0,0.16)]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-white">Lead Pipeline</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Current enquiry distribution
                </p>
              </div>

              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <BarChart3 size={19} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5 2xl:gap-6">
              {statusAnalytics.map((status) => {
                const width = (status.value / maxStatusCount) * 100;

                return (
                  <div
                    key={status.label}
                    className={`rounded-2xl border p-4 sm:p-5 hover:-translate-y-0.5 transition-all duration-300 ${status.className}`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-bold">{status.label}</span>

                      <span className="text-lg font-black">{status.value}</span>
                    </div>

                    <div className="h-1.5 rounded-full bg-black/20 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${status.barClass}`}
                        style={{
                          width: `${width}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        )}

        {(activeTab === "inquiries" || activeTab === "subscribers") && (
        <>
        <div id="records-section" className="scroll-mt-6" />

        {/* ==================================================
            TOOLBAR
        ================================================== */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-6 p-2 rounded-2xl bg-white/[0.02] border border-white/5">
          <div className="flex gap-3">
            <button
              onClick={() => {
                setActiveTab("inquiries");
                clearFilters();
              }}
              className={`px-5 py-3 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                activeTab === "inquiries"
                  ? "bg-[#ef4f25] text-white shadow-[0_4px_15px_rgba(239,79,37,0.4)]"
                  : "bg-[#141414] text-gray-400 hover:text-white border border-white/5"
              }`}
            >
              Inquiries ({data.inquiries.length})
            </button>

            <button
              onClick={() => {
                setActiveTab("subscribers");
                clearFilters();
              }}
              className={`px-5 py-3 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                activeTab === "subscribers"
                  ? "bg-[#ef4f25] text-white shadow-[0_4px_15px_rgba(239,79,37,0.4)]"
                  : "bg-[#141414] text-gray-400 hover:text-white border border-white/5"
              }`}
            >
              Subscribers ({data.subscribers.length})
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-3 w-full md:w-auto 2xl:flex-1 2xl:justify-end">
            <div className="relative w-full lg:w-72">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#141414] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#ef4f25] transition"
              />
            </div>

            {activeTab === "inquiries" && (
              <>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full lg:w-44 bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ef4f25] transition cursor-pointer"
                >
                  <option value="All">All Status</option>

                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <select
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  className="w-full lg:w-48 bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ef4f25] transition cursor-pointer"
                >
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service === "All" ? "All Services" : service}
                    </option>
                  ))}
                </select>

                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-full lg:w-40 bg-[#141414] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ef4f25] transition cursor-pointer"
                >
                  <option value="All">All Time</option>
                  <option value="Today">Today</option>
                  <option value="This Week">This Week</option>
                  <option value="This Month">This Month</option>
                </select>

                <button
                  type="button"
                  onClick={clearFilters}
                  disabled={!hasActiveFilters}
                  className={`px-4 py-3 rounded-xl text-sm font-bold border transition ${
                    hasActiveFilters
                      ? "border-[#ef4f25]/40 bg-[#ef4f25]/10 text-[#ef4f25] hover:bg-[#ef4f25] hover:text-white"
                      : "border-white/5 bg-white/[0.02] text-gray-600 cursor-not-allowed"
                  }`}
                >
                  Clear
                </button>
              </>
            )}
          </div>
        </div>

        {/* RESULT COUNT */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <p className="text-sm font-medium text-gray-400">
            Showing{" "}
            <span className="text-white font-bold">
              {activeTab === "inquiries"
                ? filteredInquiries.length
                : filteredSubscribers.length}
            </span>{" "}
            of{" "}
            <span className="text-white font-bold">
              {activeTab === "inquiries"
                ? data.inquiries.length
                : data.subscribers.length}
            </span>{" "}
            {activeTab === "inquiries" ? "enquiries" : "subscribers"}
          </p>

          {activeTab === "inquiries" && hasActiveFilters && (
            <p className="text-xs text-[#ef4f25] font-semibold">
              Filters applied
            </p>
          )}
        </div>

        {/* ERROR */}
        {error && (
          <div className="p-4 mb-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* ==================================================
            TABLE
        ================================================== */}
        <div className="bg-[#111111] border border-white/10 rounded-[24px] overflow-hidden shadow-[0_18px_55px_rgba(0,0,0,0.25)]">
          {loading ? (
            <div className="p-16 text-center text-gray-400 flex flex-col items-center gap-3">
              <RefreshCw className="animate-spin text-[#ef4f25]" size={30} />

              <p className="text-sm font-semibold">Loading dashboard data...</p>
            </div>
          ) : activeTab === "inquiries" ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] 2xl:min-w-[1280px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.01] text-xs font-bold uppercase tracking-wider text-gray-400">
                    <th className="p-4">Client & Email</th>

                    <th className="p-4">Phone</th>

                    <th className="p-4">Service Requested</th>

                    <th className="p-4">Status</th>

                    <th className="p-4">Message</th>

                    <th className="p-4">Date</th>

                    <th className="p-4 text-right whitespace-nowrap">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5 text-sm">
                  {filteredInquiries.length === 0 ? (
                    <tr>
                      <td
                        colSpan="7"
                        className="p-12 text-center text-gray-500"
                      >
                        {hasActiveFilters
                          ? "No inquiries match the selected filters."
                          : "No inquiries received yet."}
                      </td>
                    </tr>
                  ) : (
                    paginatedInquiries.map((item) => (
                      <tr
                        key={item._id}
                        className="hover:bg-white/[0.035] transition-colors duration-200 group"
                      >
                        <td className="p-4">
                          <p className="font-bold text-white group-hover:text-[#ef4f25] transition">
                            {item.name}
                          </p>

                          <p className="text-xs text-gray-400">{item.email}</p>
                        </td>

                        <td className="p-4 text-gray-300 font-mono text-xs">
                          {item.phone || "N/A"}
                        </td>

                        <td className="p-4">
                          <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#ef4f25]/15 text-[#ef4f25] border border-[#ef4f25]/30">
                            {item.service || "General Inquiry"}
                          </span>
                        </td>

                        <td className="p-4">
                          <select
                            value={normalizeStatus(item.status)}
                            onChange={(e) =>
                              handleStatusChange(item._id, e.target.value)
                            }
                            className="bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#ef4f25] cursor-pointer"
                          >
                            {STATUS_OPTIONS.map((status) => (
                              <option
                                key={status}
                                value={status}
                                className="bg-[#141414]"
                              >
                                {status}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="p-4 text-gray-400 max-w-xs truncate leading-6">
                          {item.message}
                        </td>

                        <td className="p-4 text-xs text-gray-400 whitespace-nowrap">
                          {item.createdAt
                            ? new Date(item.createdAt).toLocaleDateString()
                            : "N/A"}
                        </td>

                        <td className="p-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleViewInquiry(item)}
                              className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-[#ef4f25] hover:text-white hover:border-[#ef4f25] transition"
                              title="View Enquiry"
                            >
                              <Eye size={16} />
                            </button>

                            <button
                              onClick={() => handleDelete("inquiry", item._id)}
                              className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
                              title="Delete Inquiry"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] 2xl:min-w-[1280px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.01] text-xs font-bold uppercase tracking-wider text-gray-400">
                    <th className="p-4">Subscriber Email</th>

                    <th className="p-4">Subscribed Date</th>

                    <th className="p-4 text-right whitespace-nowrap">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5 text-sm">
                  {filteredSubscribers.length === 0 ? (
                    <tr>
                      <td
                        colSpan="3"
                        className="p-12 text-center text-gray-500"
                      >
                        {searchTerm
                          ? "No matching subscribers found."
                          : "No newsletter subscribers yet."}
                      </td>
                    </tr>
                  ) : (
                    paginatedSubscribers.map((sub) => (
                      <tr
                        key={sub._id}
                        className="hover:bg-white/[0.035] transition-colors duration-200 group"
                      >
                        <td className="p-4 font-medium text-white group-hover:text-[#ef4f25] transition">
                          {sub.email}
                        </td>

                        <td className="p-4 text-xs text-gray-400">
                          {sub.subscribedAt
                            ? new Date(sub.subscribedAt).toLocaleDateString()
                            : "N/A"}
                        </td>

                        <td className="p-4 text-right whitespace-nowrap">
                          <button
                            onClick={() => handleDelete("subscriber", sub._id)}
                            className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
                            title="Delete Subscriber"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#131313] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <select aria-label="Entries per page" value={activeTab === "inquiries" ? inquiryPageSize : subscriberPageSize} onChange={(e) => { const size = Number(e.target.value); if (activeTab === "inquiries") { setInquiryPageSize(size); setInquiryPage(1); } else { setSubscriberPageSize(size); setSubscriberPage(1); } }} className="rounded-lg border border-white/10 bg-[#090909] px-2 py-2 text-white outline-none focus:border-[#ef4f25]">
              <option value={5}>5</option><option value={10}>10</option><option value={20}>20</option><option value={50}>50</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button disabled={(activeTab === "inquiries" ? inquiryPage : subscriberPage) <= 1} onClick={() => activeTab === "inquiries" ? setInquiryPage((page) => Math.max(1, page - 1)) : setSubscriberPage((page) => Math.max(1, page - 1))} className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 hover:border-[#ef4f25]/50 disabled:cursor-not-allowed disabled:opacity-30">Previous</button>
            <span className="min-w-[90px] text-center text-xs font-semibold text-white">Page {activeTab === "inquiries" ? inquiryPage : subscriberPage} of {activeTab === "inquiries" ? inquiryPageCount : subscriberPageCount}</span>
            <button disabled={activeTab === "inquiries" ? inquiryPage >= inquiryPageCount : subscriberPage >= subscriberPageCount} onClick={() => activeTab === "inquiries" ? setInquiryPage((page) => Math.min(inquiryPageCount, page + 1)) : setSubscriberPage((page) => Math.min(subscriberPageCount, page + 1))} className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 hover:border-[#ef4f25]/50 disabled:cursor-not-allowed disabled:opacity-30">Next</button>
          </div>
        </div>
        </>
        )}
      </div>

      {/* ==================================================
          ENQUIRY DETAIL MODAL
      ================================================== */}
      {detailModalOpen && selectedInquiry && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeInquiryDetail();
            }
          }}
        >
          <div className="relative w-full max-w-3xl 2xl:max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-[#121212] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.55)]">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-5 bg-[#121212]/95 backdrop-blur-xl border-b border-white/10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#ef4f25]">
                  Enquiry Details
                </p>

                <h2 className="mt-1 text-xl sm:text-2xl font-black text-white">
                  {selectedInquiry.name || "Unnamed Client"}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeInquiryDetail}
                className="shrink-0 w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition flex items-center justify-center"
                title="Close"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {/* Client Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-4 sm:p-5 hover:border-white/15 transition-colors">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                    Client Name
                  </p>

                  <p className="text-sm font-semibold text-white">
                    {selectedInquiry.name || "N/A"}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-4 sm:p-5 hover:border-white/15 transition-colors">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                    Service
                  </p>

                  <p className="text-sm font-semibold text-[#ef4f25]">
                    {selectedInquiry.service || "General Inquiry"}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-4 sm:p-5 hover:border-white/15 transition-colors">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                    Email
                  </p>

                  <a
                    href={`mailto:${selectedInquiry.email || ""}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#ef4f25] transition break-all"
                  >
                    <Mail size={15} className="shrink-0 text-[#ef4f25]" />
                    {selectedInquiry.email || "N/A"}
                  </a>
                </div>

                <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-4 sm:p-5 hover:border-white/15 transition-colors">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                    Phone
                  </p>

                  {selectedInquiry.phone ? (
                    <a
                      href={`tel:${selectedInquiry.phone}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#ef4f25] transition"
                    >
                      <Phone size={15} className="shrink-0 text-[#ef4f25]" />
                      {selectedInquiry.phone}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-gray-400">N/A</p>
                  )}
                </div>
              </div>

              {/* Status + Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-4 sm:p-5 hover:border-white/15 transition-colors">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                    Current Status
                  </p>

                  <select
                    value={normalizeStatus(selectedInquiry.status)}
                    onChange={async (e) => {
                      const newStatus = e.target.value;

                      await handleStatusChange(selectedInquiry._id, newStatus);

                      setSelectedInquiry((prev) =>
                        prev
                          ? {
                              ...prev,
                              status: newStatus,
                            }
                          : prev,
                      );
                    }}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#ef4f25] cursor-pointer"
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option
                        key={status}
                        value={status}
                        className="bg-[#141414]"
                      >
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-4 sm:p-5 hover:border-white/15 transition-colors">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                    Enquiry Date & Time
                  </p>

                  <p className="text-sm font-semibold text-white">
                    {selectedInquiry.createdAt
                      ? new Date(selectedInquiry.createdAt).toLocaleString()
                      : "N/A"}
                  </p>
                </div>
              </div>


              {/* CRM MANAGEMENT */}
              <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-5 sm:p-6 space-y-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#ef4f25]">
                    Enquiry CRM
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Lead Management
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Priority */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-2">
                      Priority
                    </label>
                    <select
                      value={selectedInquiry.priority || "Normal"}
                      onChange={(e) =>
                        setSelectedInquiry((prev) => ({
                          ...prev,
                          priority: e.target.value,
                        }))
                      }
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-[#ef4f25]"
                    >
                      {["Low", "Normal", "High", "Urgent"].map((priority) => (
                        <option key={priority} value={priority}>
                          {priority}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Assigned To */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-2">
                      Assigned To
                    </label>
                    <input
                      type="text"
                      maxLength={100}
                      value={selectedInquiry.assignedTo || ""}
                      onChange={(e) =>
                        setSelectedInquiry((prev) => ({
                          ...prev,
                          assignedTo: e.target.value,
                        }))
                      }
                      placeholder="Sales team member"
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-3 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#ef4f25]"
                    />
                  </div>

                  {/* Follow-up Date */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-400 mb-2">
                      Follow-up Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      value={
                        selectedInquiry.followUpAt
                          ? new Date(
                              new Date(selectedInquiry.followUpAt).getTime() -
                                new Date().getTimezoneOffset() * 60000,
                            )
                              .toISOString()
                              .slice(0, 16)
                          : ""
                      }
                      onChange={(e) =>
                        setSelectedInquiry((prev) => ({
                          ...prev,
                          followUpAt: e.target.value
                            ? new Date(e.target.value).toISOString()
                            : null,
                        }))
                      }
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-[#ef4f25]"
                    />
                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      Overdue and next 7 days&apos; follow-ups appear on the
                      dashboard. Overdue and today&apos;s follow-ups are emailed
                      daily at 9:00 AM IST.
                    </p>
                    {selectedInquiry.followUpAt && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedInquiry((prev) => ({
                            ...prev,
                            followUpAt: null,
                          }))
                        }
                        className="mt-2 text-xs text-red-400 hover:text-red-300"
                      >
                        Clear follow-up date
                      </button>
                    )}
                  </div>

                  {/* Internal Notes */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-400 mb-2">
                      Internal Notes (admin only)
                    </label>
                    <textarea
                      rows={4}
                      maxLength={5000}
                      value={selectedInquiry.internalNotes || ""}
                      onChange={(e) =>
                        setSelectedInquiry((prev) => ({
                          ...prev,
                          internalNotes: e.target.value,
                        }))
                      }
                      placeholder="Add call notes, client requirements, budget, next steps..."
                      className="w-full resize-y bg-[#0a0a0a] border border-white/10 rounded-xl px-3 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#ef4f25]"
                    />
                    <p className="mt-1 text-right text-xs text-gray-500">
                      {(selectedInquiry.internalNotes || "").length}/5000
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSaveCRM}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#ef4f25] hover:bg-[#d9421b] px-5 py-3 text-sm font-bold text-white transition"
                >
                  Save CRM Details
                </button>
              </div>


              {/* Message */}
              <div className="rounded-2xl bg-white/[0.025] border border-white/10 p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3">
                  Client Message
                </p>

                <p className="text-sm leading-7 text-gray-300 whitespace-pre-wrap break-words">
                  {selectedInquiry.message || "No message provided."}
                </p>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {selectedInquiry.email && (
                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#ef4f25] hover:bg-[#d9421b] px-5 py-3 text-sm font-bold text-white transition"
                  >
                    <Mail size={17} />
                    Email Client
                  </a>
                )}

                {selectedInquiry.phone && (
                  <a
                    href={`tel:${selectedInquiry.phone}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 px-5 py-3 text-sm font-bold text-white transition"
                  >
                    <Phone size={17} />
                    Call Client
                  </a>
                )}

                {selectedInquiry.phone && (
                  <button
                    type="button"
                    onClick={() => handleWhatsApp(selectedInquiry)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white px-5 py-3 text-sm font-bold text-emerald-400 transition"
                  >
                    <MessageCircle size={17} />
                    WhatsApp Client
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    handleDelete("inquiry", selectedInquiry._id);

                    closeInquiryDetail();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-500/10 border border-red-500/30 hover:bg-red-500 hover:text-white px-5 py-3 text-sm font-bold text-red-400 transition"
                >
                  <Trash2 size={17} />
                  Delete
                </button>
              </div>

              <button
                type="button"
                onClick={closeInquiryDetail}
                className="w-full rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/5 px-5 py-3 text-sm font-bold text-gray-300 hover:text-white transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

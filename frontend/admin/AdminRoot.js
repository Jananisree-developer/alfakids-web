import React, { useLayoutEffect, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import bootstrapCss from "bootstrap/dist/css/bootstrap.min.css?url";
import adminCss from "./admin.css?url";

import AdminLogin from "./auth/Login";
import AdminDashboard from "./pages/dashboard";
import Post from "./pages/posts/List";
// Add one import per page, using your real file names from frontend/admin/pages
// import Teachers from "./pages/teachers";
// import Students from "./pages/students";

const ADMIN_CSS = [bootstrapCss, adminCss];

export default function AdminRoot() {
  // Load admin CSS only while on /admin, remove it when leaving
  useLayoutEffect(() => {
    const links = ADMIN_CSS.map((href) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
      return link;
    });
    return () => links.forEach((l) => l.remove());
  }, []);

  // Mobile burger button only (submenus are handled inside Sidebar.js)
  useEffect(() => {
    const onClick = (e) => {
      if (e.target.closest(".burger-btn")) {
        e.preventDefault();
        document.getElementById("sidebar")?.classList.toggle("active");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />

      {/* Add one line per page, for example: */}
      <Route path="admin/posts" element={<Post />} />
      {/* <Route path="/admin/students" element={<Students />} /> */}

      {/* Unknown admin URL goes back to the dashboard */}
      <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}

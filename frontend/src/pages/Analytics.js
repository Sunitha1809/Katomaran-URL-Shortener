import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/url/analytics/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setData(res.data);
      } catch (error) {
        toast.error("Failed to fetch analytics");
      }
      setLoading(false);
    };
    fetchAnalytics();
  }, [id]);

  const getChartData = () => {
    if (!data || !data.recentVisits) return [];
    const counts = {};
    data.recentVisits.forEach((visit) => {
      const date = new Date(visit.visitedAt).toLocaleDateString();
      counts[date] = (counts[date] || 0) + 1;
    });
    return Object.entries(counts).map(([date, clicks]) => ({ date, clicks }));
  };

  if (loading) return <p style={{ textAlign: "center", marginTop: "3rem" }}>Loading analytics...</p>;
  if (!data) return <p style={{ textAlign: "center", marginTop: "3rem" }}>No data found</p>;

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto", padding: "0 1rem" }}>
      <button onClick={() => navigate("/dashboard")}
        style={{ marginBottom: "1rem", padding: "0.5rem 1rem", background: "#e2e8f0", border: "none", borderRadius: "5px", cursor: "pointer" }}>
        ← Back to Dashboard
      </button>

      <h2 style={{ color: "#2563eb", marginBottom: "1.5rem" }}>📊 Analytics</h2>

      {/* URL Info */}
      <div style={{ background: "white", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", marginBottom: "1.5rem" }}>
        <h3 style={{ marginBottom: "1rem" }}>URL Details</h3>
        <p><strong>Original URL:</strong> <a href={data.originalUrl} target="_blank" rel="noreferrer" style={{ color: "#2563eb" }}>{data.originalUrl}</a></p>
        <p><strong>Short URL:</strong> <a href={`http://localhost:5000/r/${data.shortCode}`} target="_blank" rel="noreferrer" style={{ color: "#16a34a" }}>localhost:5000/r/{data.shortCode}</a></p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
        <div style={{ background: "#dbeafe", padding: "1.5rem", borderRadius: "10px", textAlign: "center" }}>
          <h1 style={{ color: "#2563eb", margin: 0 }}>{data.totalClicks}</h1>
          <p style={{ color: "#1e40af", margin: "0.5rem 0 0" }}>Total Clicks</p>
        </div>
        <div style={{ background: "#dcfce7", padding: "1.5rem", borderRadius: "10px", textAlign: "center" }}>
          <h3 style={{ color: "#16a34a", margin: 0 }}>
            {data.lastVisited ? new Date(data.lastVisited).toLocaleString() : "Never"}
          </h3>
          <p style={{ color: "#15803d", margin: "0.5rem 0 0" }}>Last Visited</p>
        </div>
      </div>

      {/* Chart */}
      <div style={{ background: "white", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", marginBottom: "1.5rem" }}>
        <h3 style={{ marginBottom: "1rem" }}>📈 Click Trends</h3>
        {getChartData().length === 0 ? (
          <p style={{ color: "#64748b" }}>No visits yet to show chart</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={getChartData()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="clicks" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Recent Visits */}
      <div style={{ background: "white", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
        <h3 style={{ marginBottom: "1rem" }}>🕐 Recent Visits</h3>
        {data.recentVisits.length === 0 ? (
          <p style={{ color: "#64748b" }}>No visits yet</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ background: "#f8fafc" }}>
              <tr>
                <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e2e8f0" }}>#</th>
                <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "1px solid #e2e8f0" }}>Visited At</th>
              </tr>
            </thead>
            <tbody>
              {data.recentVisits.map((visit, index) => (
                <tr key={index} style={{ borderBottom: "1px solid #e2e8f0" }}>
                  <td style={{ padding: "0.75rem" }}>{index + 1}</td>
                  <td style={{ padding: "0.75rem" }}>{new Date(visit.visitedAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Analytics;
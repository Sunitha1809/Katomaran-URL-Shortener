import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { QRCodeSVG } from "qrcode.react";

const Dashboard = () => {
  const [urls, setUrls] = useState([]);
  const [originalUrl, setOriginalUrl] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [qrUrl, setQrUrl] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editUrl, setEditUrl] = useState("");
  const { token } = useAuth();
  const navigate = useNavigate();

  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchUrls = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/url/my-urls", config);
      setUrls(res.data);
    } catch (error) {
      toast.error("Failed to fetch URLs");
    }
    setFetching(false);
  };

  useEffect(() => { fetchUrls(); }, []);

  const handleShorten = async (e) => {
    e.preventDefault();
    if (!originalUrl) return toast.error("Please enter a URL");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/url/shorten", { originalUrl, expiryDate, customAlias }, config);
      toast.success("Short URL created!");
      setOriginalUrl("");
      setExpiryDate("");
      setCustomAlias("");
      fetchUrls();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to shorten URL");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this URL?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/url/${id}`, config);
      toast.success("URL deleted!");
      fetchUrls();
    } catch (error) {
      toast.error("Failed to delete URL");
    }
  };

  const handleEdit = async (id) => {
    if (!editUrl) return toast.error("Please enter a URL");
    try {
      await axios.put(`http://localhost:5000/api/url/${id}`, { originalUrl: editUrl }, config);
      toast.success("URL updated!");
      setEditId(null);
      setEditUrl("");
      fetchUrls();
    } catch (error) {
      toast.error("Failed to update URL");
    }
  };

  const handleCopy = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
    toast.success("Copied to clipboard!");
  };

  return (
    <div style={{ maxWidth: "900px", margin: "2rem auto", padding: "0 1rem" }}>
      <h2 style={{ color: "#2563eb", marginBottom: "1.5rem" }}>My Dashboard</h2>

      {/* Shorten URL Form */}
      <div style={{ background: "white", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", marginBottom: "2rem" }}>
        <h3 style={{ marginBottom: "1rem" }}>🔗 Shorten a URL</h3>
        <form onSubmit={handleShorten} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ display: "flex", gap: "1rem" }}>
            <input
              type="text"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              placeholder="Enter long URL here..."
              style={{ flex: 1, padding: "0.75rem", borderRadius: "5px", border: "1px solid #cbd5e1", fontSize: "1rem" }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{ padding: "0.75rem 1.5rem", background: "#2563eb", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold", fontSize: "1rem" }}
            >
              {loading ? "Shortening..." : "Shorten"}
            </button>
          </div>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <label style={{ fontWeight: "bold" }}>Custom Alias:</label>
              <input
                type="text"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
                placeholder="e.g. my-link"
                style={{ padding: "0.5rem", borderRadius: "5px", border: "1px solid #cbd5e1" }}
              />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <label style={{ fontWeight: "bold" }}>Expiry Date:</label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                style={{ padding: "0.5rem", borderRadius: "5px", border: "1px solid #cbd5e1" }}
              />
            </div>
          </div>
        </form>
      </div>

      {/* QR Code Modal */}
      {qrUrl && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
          <div style={{ background: "white", padding: "2rem", borderRadius: "10px", textAlign: "center" }}>
            <h3 style={{ marginBottom: "1rem" }}>QR Code</h3>
            <QRCodeSVG value={qrUrl} size={200} />
            <p style={{ marginTop: "1rem", color: "#64748b", fontSize: "0.875rem" }}>{qrUrl}</p>
            <button onClick={() => setQrUrl(null)} style={{ marginTop: "1rem", padding: "0.5rem 1.5rem", background: "#2563eb", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editId && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
          <div style={{ background: "white", padding: "2rem", borderRadius: "10px", width: "400px" }}>
            <h3 style={{ marginBottom: "1rem" }}>✏️ Edit URL</h3>
            <input
              type="text"
              value={editUrl}
              onChange={(e) => setEditUrl(e.target.value)}
              placeholder="Enter new destination URL"
              style={{ width: "100%", padding: "0.75rem", borderRadius: "5px", border: "1px solid #cbd5e1", boxSizing: "border-box", marginBottom: "1rem" }}
            />
            <div style={{ display: "flex", gap: "1rem" }}>
              <button onClick={() => handleEdit(editId)}
                style={{ flex: 1, padding: "0.75rem", background: "#2563eb", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                Save
              </button>
              <button onClick={() => setEditId(null)}
                style={{ flex: 1, padding: "0.75rem", background: "#e2e8f0", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* URLs Table */}
      <div style={{ background: "white", borderRadius: "10px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", overflow: "hidden" }}>
        <h3 style={{ padding: "1.5rem", margin: 0, borderBottom: "1px solid #e2e8f0" }}>📋 My URLs</h3>
        {fetching ? (
          <p style={{ padding: "1.5rem", textAlign: "center" }}>Loading...</p>
        ) : urls.length === 0 ? (
          <p style={{ padding: "1.5rem", textAlign: "center", color: "#64748b" }}>No URLs yet. Create your first one!</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ background: "#f8fafc" }}>
              <tr>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e2e8f0" }}>Original URL</th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e2e8f0" }}>Short URL</th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e2e8f0" }}>Clicks</th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e2e8f0" }}>Expiry</th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e2e8f0" }}>Created</th>
                <th style={{ padding: "1rem", textAlign: "left", borderBottom: "1px solid #e2e8f0" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {urls.map((url) => (
                <tr key={url._id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                  <td style={{ padding: "1rem", maxWidth: "150px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    <a href={url.originalUrl} target="_blank" rel="noreferrer" style={{ color: "#2563eb" }}>
                      {url.originalUrl}
                    </a>
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <a href={`http://localhost:5000/r/${url.shortCode}`} target="_blank" rel="noreferrer" style={{ color: "#16a34a" }}>
                      {`localhost:5000/r/${url.shortCode}`}
                    </a>
                  </td>
                  <td style={{ padding: "1rem" }}>🖱️ {url.clicks}</td>
                  <td style={{ padding: "1rem" }}>
                    {url.expiryDate ? (
                      <span style={{ color: new Date() > new Date(url.expiryDate) ? "#dc2626" : "#16a34a" }}>
                        {new Date(url.expiryDate).toLocaleDateString()}
                      </span>
                    ) : "No expiry"}
                  </td>
                  <td style={{ padding: "1rem" }}>{new Date(url.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: "1rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                      <button onClick={() => handleCopy(`http://localhost:5000/r/${url.shortCode}`)}
                        style={{ padding: "0.4rem 0.8rem", background: "#e2e8f0", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                        📋 Copy
                      </button>
                      <button onClick={() => setQrUrl(`http://localhost:5000/r/${url.shortCode}`)}
                        style={{ padding: "0.4rem 0.8rem", background: "#f0fdf4", color: "#16a34a", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                        📱 QR
                      </button>
                      <button onClick={() => navigate(`/analytics/${url._id}`)}
                        style={{ padding: "0.4rem 0.8rem", background: "#dbeafe", color: "#2563eb", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                        📊 Stats
                      </button>
                      <button onClick={() => { setEditId(url._id); setEditUrl(url.originalUrl); }}
                        style={{ padding: "0.4rem 0.8rem", background: "#fef9c3", color: "#854d0e", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                        ✏️ Edit
                      </button>
                      <button onClick={() => handleDelete(url._id)}
                        style={{ padding: "0.4rem 0.8rem", background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
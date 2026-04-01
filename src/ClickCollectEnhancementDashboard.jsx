import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const initialStories = [
  {
    id: "US-101",
    title: "As a shopper, I want to see pickup slots in real time",
    epic: "Pickup Experience",
    priority: "High",
    points: 8,
    sprint: "Sprint 1",
    status: "Done",
    owner: "Product Team",
  },
  {
    id: "US-102",
    title: "As a shopper, I want order-ready notifications by SMS/email",
    epic: "Customer Experience",
    priority: "High",
    points: 5,
    sprint: "Sprint 1",
    status: "Done",
    owner: "Dev Team",
  },
  {
    id: "US-103",
    title: "As a shopper, I want store pickup instructions on my receipt",
    epic: "Pickup Experience",
    priority: "Medium",
    points: 3,
    sprint: "Sprint 1",
    status: "In Progress",
    owner: "UX Team",
  },
  {
    id: "US-104",
    title: "As a store associate, I want fast order lookup for arriving customers",
    epic: "Store Logistics",
    priority: "High",
    points: 8,
    sprint: "Sprint 2",
    status: "To Do",
    owner: "Store Ops",
  },
  {
    id: "US-105",
    title: "As a shopper, I want to see exclusive online inventory availability",
    epic: "Inventory Visibility",
    priority: "High",
    points: 13,
    sprint: "Sprint 2",
    status: "To Do",
    owner: "Inventory Team",
  },
  {
    id: "US-106",
    title: "As a shopper, I want to change my pickup time after checkout",
    epic: "Customer Experience",
    priority: "Medium",
    points: 8,
    sprint: "Sprint 3",
    status: "Backlog",
    owner: "Dev Team",
  },
];

const burndownData = [
  { day: "Day 1", ideal: 29, actual: 29 },
  { day: "Day 2", ideal: 24, actual: 27 },
  { day: "Day 3", ideal: 19, actual: 24 },
  { day: "Day 4", ideal: 14, actual: 18 },
  { day: "Day 5", ideal: 10, actual: 12 },
  { day: "Day 6", ideal: 5, actual: 7 },
  { day: "Day 7", ideal: 0, actual: 3 },
];

const velocityData = [
  { sprint: "Sprint 1", planned: 21, completed: 16 },
  { sprint: "Sprint 2", planned: 24, completed: 20 },
  { sprint: "Sprint 3", planned: 26, completed: 22 },
  { sprint: "Sprint 4", planned: 25, completed: 24 },
];

const statuses = ["Backlog", "To Do", "In Progress", "Done"];

export default function ClickCollectEnhancementDashboard() {
  const [stories, setStories] = useState(initialStories);
  const [search, setSearch] = useState("");
  const [filterSprint, setFilterSprint] = useState("All");

  const filteredStories = useMemo(() => {
    return stories.filter((story) => {
      const matchesSearch =
        story.title.toLowerCase().includes(search.toLowerCase()) ||
        story.id.toLowerCase().includes(search.toLowerCase()) ||
        story.epic.toLowerCase().includes(search.toLowerCase());

      const matchesSprint =
        filterSprint === "All" || story.sprint === filterSprint;

      return matchesSearch && matchesSprint;
    });
  }, [stories, search, filterSprint]);

  const totalPoints = stories.reduce((sum, story) => sum + story.points, 0);
  const completedPoints = stories
    .filter((story) => story.status === "Done")
    .reduce((sum, story) => sum + story.points, 0);

  const progress = totalPoints === 0 ? 0 : Math.round((completedPoints / totalPoints) * 100);

  const moveStatus = (id, newStatus) => {
    setStories((prev) =>
      prev.map((story) =>
        story.id === id ? { ...story, status: newStatus } : story
      )
    );
  };

  const cardStyle = {
    background: "white",
    border: "1px solid #ddd",
    borderRadius: "14px",
    padding: "16px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  };

  const buttonStyle = {
    padding: "6px 10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    background: "#f8f8f8",
    cursor: "pointer",
    fontSize: "12px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f6f8fb",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
        color: "#1f2937",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
          Click & Collect Enhancement
        </h1>
        <p style={{ marginBottom: "24px", color: "#4b5563" }}>
          Agile delivery dashboard for user stories, sprint planning, and progress tracking.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div style={cardStyle}>
            <div style={{ fontSize: "14px", color: "#6b7280" }}>User Stories</div>
            <div style={{ fontSize: "28px", fontWeight: "bold" }}>{stories.length}</div>
          </div>

          <div style={cardStyle}>
            <div style={{ fontSize: "14px", color: "#6b7280" }}>Story Points</div>
            <div style={{ fontSize: "28px", fontWeight: "bold" }}>{totalPoints}</div>
          </div>

          <div style={cardStyle}>
            <div style={{ fontSize: "14px", color: "#6b7280" }}>Completed Points</div>
            <div style={{ fontSize: "28px", fontWeight: "bold" }}>{completedPoints}</div>
          </div>

          <div style={cardStyle}>
            <div style={{ fontSize: "14px", color: "#6b7280", marginBottom: "10px" }}>
              Delivery Progress
            </div>
            <div
              style={{
                width: "100%",
                height: "12px",
                background: "#e5e7eb",
                borderRadius: "999px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background: "#2563eb",
                }}
              />
            </div>
            <div style={{ marginTop: "8px", fontWeight: 600 }}>
              {completedPoints} / {totalPoints} points delivered
            </div>
          </div>
        </div>

        <div style={{ ...cardStyle, marginBottom: "24px" }}>
          <h2 style={{ marginTop: 0 }}>Prioritized Backlog</h2>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "16px",
            }}
          >
            <input
              type="text"
              placeholder="Search by ID, title, or epic"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: "1 1 260px",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <select
              value={filterSprint}
              onChange={(e) => setFilterSprint(e.target.value)}
              style={{
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            >
              <option value="All">All Sprints</option>
              <option value="Sprint 1">Sprint 1</option>
              <option value="Sprint 2">Sprint 2</option>
              <option value="Sprint 3">Sprint 3</option>
            </select>
          </div>

          <div style={{ display: "grid", gap: "12px" }}>
            {filteredStories.map((story) => (
              <div
                key={story.id}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  padding: "14px",
                  background: "#fff",
                }}
              >
                <div style={{ fontWeight: "bold", marginBottom: "6px" }}>
                  {story.id} — {story.title}
                </div>
                <div style={{ color: "#4b5563", fontSize: "14px" }}>
                  Epic: {story.epic} | Priority: {story.priority} | Sprint: {story.sprint} |
                  Owner: {story.owner} | Status: {story.status} | Points: {story.points}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "24px" }}>
          <h2>Sprint Board</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "16px",
            }}
          >
            {statuses.map((status) => (
              <div key={status} style={cardStyle}>
                <h3 style={{ marginTop: 0 }}>{status}</h3>

                <div style={{ display: "grid", gap: "10px" }}>
                  {stories
                    .filter((story) => story.status === status)
                    .map((story) => (
                      <div
                        key={story.id}
                        style={{
                          border: "1px solid #e5e7eb",
                          borderRadius: "10px",
                          padding: "12px",
                          background: "#fafafa",
                        }}
                      >
                        <div style={{ fontWeight: "bold", marginBottom: "6px" }}>
                          {story.id}
                        </div>
                        <div style={{ fontSize: "14px", marginBottom: "8px" }}>
                          {story.title}
                        </div>
                        <div style={{ fontSize: "12px", color: "#6b7280", marginBottom: "10px" }}>
                          {story.sprint} | {story.points} pts
                        </div>

                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                          {statuses
                            .filter((s) => s !== status)
                            .map((nextStatus) => (
                              <button
                                key={nextStatus}
                                onClick={() => moveStatus(story.id, nextStatus)}
                                style={buttonStyle}
                              >
                                Move to {nextStatus}
                              </button>
                            ))}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "16px",
          }}
        >
          <div style={cardStyle}>
            <h2 style={{ marginTop: 0 }}>Burn-down Chart</h2>
            <div style={{ width: "100%", height: "320px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={burndownData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="ideal" stroke="#8884d8" strokeWidth={2} />
                  <Line type="monotone" dataKey="actual" stroke="#82ca9d" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={cardStyle}>
            <h2 style={{ marginTop: 0 }}>Velocity Chart</h2>
            <div style={{ width: "100%", height: "320px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={velocityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="sprint" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="planned" fill="#8884d8" />
                  <Bar dataKey="completed" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { ShoppingBag, ListTodo, BarChart3, Search, CheckCircle2 } from "lucide-react";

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

const statusColors = {
  Backlog: "bg-slate-100 text-slate-700",
  "To Do": "bg-blue-100 text-blue-700",
  "In Progress": "bg-amber-100 text-amber-700",
  Done: "bg-emerald-100 text-emerald-700",
};

const pieColors = ["#94a3b8", "#60a5fa", "#fbbf24", "#34d399"];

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
      const matchesSprint = filterSprint === "All" || story.sprint === filterSprint;
      return matchesSearch && matchesSprint;
    });
  }, [stories, search, filterSprint]);

  const totalPoints = stories.reduce((sum, story) => sum + story.points, 0);
  const completedPoints = stories
    .filter((story) => story.status === "Done")
    .reduce((sum, story) => sum + story.points, 0);
  const progress = Math.round((completedPoints / totalPoints) * 100);

  const statusSummary = ["Backlog", "To Do", "In Progress", "Done"].map((status) => ({
    name: status,
    value: stories.filter((story) => story.status === status).length,
  }));

  const moveStatus = (id, nextStatus) => {
    setStories((prev) => prev.map((story) => (story.id === id ? { ...story, status: nextStatus } : story)));
  };

  const columns = ["Backlog", "To Do", "In Progress", "Done"];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Click & Collect Enhancement</h1>
            <p className="mt-1 text-slate-600">
              Agile delivery dashboard for improving pickup flow, inventory visibility, and customer experience.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-sm">
            <ShoppingBag className="h-5 w-5 text-slate-700" />
            <div>
              <p className="text-sm text-slate-500">Project Progress</p>
              <p className="text-lg font-semibold text-slate-900">{progress}% complete</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">User Stories</p>
                  <p className="text-2xl font-bold">{stories.length}</p>
                </div>
                <ListTodo className="h-8 w-8 text-slate-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Story Points</p>
                  <p className="text-2xl font-bold">{totalPoints}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-slate-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Completed Points</p>
                  <p className="text-2xl font-bold">{completedPoints}</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-slate-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-5">
              <p className="mb-2 text-sm text-slate-500">Delivery Progress</p>
              <Progress value={progress} className="h-3" />
              <p className="mt-2 text-sm font-medium text-slate-700">{completedPoints} / {totalPoints} points delivered</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="backlog" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 rounded-2xl bg-white p-1 shadow-sm">
            <TabsTrigger value="backlog" className="rounded-xl">Backlog</TabsTrigger>
            <TabsTrigger value="board" className="rounded-xl">Sprint Board</TabsTrigger>
            <TabsTrigger value="insights" className="rounded-xl">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="backlog">
            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle>Prioritized Backlog</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex flex-col gap-3 md:flex-row">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by ID, title, or epic"
                      className="pl-9"
                    />
                  </div>
                  <Select value={filterSprint} onValueChange={setFilterSprint}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Filter by sprint" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Sprints</SelectItem>
                      <SelectItem value="Sprint 1">Sprint 1</SelectItem>
                      <SelectItem value="Sprint 2">Sprint 2</SelectItem>
                      <SelectItem value="Sprint 3">Sprint 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-4">
                  {filteredStories.map((story) => (
                    <div
                      key={story.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:shadow-sm"
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline">{story.id}</Badge>
                            <Badge>{story.epic}</Badge>
                            <Badge className={statusColors[story.status]}>{story.status}</Badge>
                          </div>
                          <h3 className="text-base font-semibold text-slate-900">{story.title}</h3>
                          <p className="text-sm text-slate-600">
                            Priority: <span className="font-medium">{story.priority}</span> · Sprint: <span className="font-medium">{story.sprint}</span> · Owner: <span className="font-medium">{story.owner}</span>
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-500">Story Points</p>
                          <p className="text-2xl font-bold text-slate-900">{story.points}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="board">
            <div className="grid gap-4 lg:grid-cols-4">
              {columns.map((column) => (
                <Card key={column} className="rounded-2xl shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">{column}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {stories
                      .filter((story) => story.status === column)
                      .map((story) => (
                        <div key={story.id} className="rounded-2xl border bg-slate-50 p-3">
                          <div className="mb-2 flex items-center justify-between">
                            <Badge variant="outline">{story.id}</Badge>
                            <span className="text-sm font-semibold">{story.points} pts</span>
                          </div>
                          <p className="text-sm font-medium text-slate-800">{story.title}</p>
                          <p className="mt-2 text-xs text-slate-500">{story.sprint}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {columns
                              .filter((status) => status !== column)
                              .map((status) => (
                                <Button
                                  key={status}
                                  size="sm"
                                  variant="outline"
                                  onClick={() => moveStatus(story.id, status)}
                                  className="rounded-xl text-xs"
                                >
                                  Move to {status}
                                </Button>
                              ))}
                          </div>
                        </div>
                      ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="insights">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                  <CardTitle>Burn-down Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={burndownData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="ideal" strokeWidth={3} />
                        <Line type="monotone" dataKey="actual" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                  <CardTitle>Velocity by Sprint</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={velocityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="sprint" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="planned" radius={[10, 10, 0, 0]} />
                        <Bar dataKey="completed" radius={[10, 10, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl shadow-sm lg:col-span-2">
                <CardHeader>
                  <CardTitle>Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2 md:items-center">
                    <div className="h-80 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={statusSummary} dataKey="value" nameKey="name" outerRadius={110} label>
                            {statusSummary.map((entry, index) => (
                              <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-3">
                      {statusSummary.map((item, index) => (
                        <div key={item.name} className="flex items-center justify-between rounded-2xl border p-4">
                          <div className="flex items-center gap-3">
                            <span
                              className="h-4 w-4 rounded-full"
                              style={{ backgroundColor: pieColors[index % pieColors.length] }}
                            />
                            <span className="font-medium text-slate-800">{item.name}</span>
                          </div>
                          <span className="text-lg font-bold">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

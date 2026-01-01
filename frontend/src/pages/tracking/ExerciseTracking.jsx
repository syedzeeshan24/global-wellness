import React, { useState, useEffect, useMemo } from "react";
import { saveAs } from "file-saver";
import {
  Container,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Alert,
  IconButton,
  FormControl,
  InputLabel,
  LinearProgress,
  Switch,
  FormControlLabel,
  Tooltip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
} from "chart.js";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  ChartTooltip,
  Legend
);

const ExerciseTracking = () => {
  const { width, height } = useWindowSize();
  const [activity, setActivity] = useState("");
  const [type, setType] = useState("Cardio");
  const [duration, setDuration] = useState("");
  const [date, setDate] = useState(new Date().toISOString().substr(0, 10));
  const [notes, setNotes] = useState("");
  const [logs, setLogs] = useState([]);
  const [message, setMessage] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [goal, setGoal] = useState(150);
  const [showConfetti, setShowConfetti] = useState(false);

  // Search & filter
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");

  // Load logs from localStorage
  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem("exerciseLogs")) || [];
    setLogs(savedLogs);
  }, []);

  // Goal achievement confetti
  const totalMinutes = logs.reduce((acc, log) => acc + Number(log.duration), 0);
  useEffect(() => {
    if (totalMinutes >= goal && goal > 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [logs, goal, totalMinutes]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!activity || !duration) return;

    const newLog = { activity, type, duration, date, notes };
    let updatedLogs = [...logs];

    if (editIndex !== null) {
      updatedLogs[editIndex] = newLog;
      setEditIndex(null);
    } else {
      updatedLogs.push(newLog);
    }

    setLogs(updatedLogs);
    localStorage.setItem("exerciseLogs", JSON.stringify(updatedLogs));
    setMessage(`Logged ${type} exercise: ${activity} for ${duration} min on ${date}.`);
    setActivity("");
    setDuration("");
    setNotes("");
  };

  // Delete log
  const handleDelete = (index) => {
    const updatedLogs = logs.filter((_, idx) => idx !== index);
    setLogs(updatedLogs);
    localStorage.setItem("exerciseLogs", JSON.stringify(updatedLogs));
  };

  // Edit log
  const handleEdit = (index) => {
    const log = logs[index];
    setActivity(log.activity);
    setType(log.type);
    setDuration(log.duration);
    setDate(log.date);
    setNotes(log.notes);
    setEditIndex(index);
  };

  // Export CSV
  const handleExportCSV = () => {
    if (!logs.length) return alert("No exercise logs to export!");
    const csvContent = [
      ["Date", "Activity", "Type", "Duration (min)", "Notes"],
      ...logs.map((log) => [log.date, log.activity, log.type, log.duration, log.notes]),
    ]
      .map((row) => row.join(","))
      .join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "exercise_logs.csv");
  };

  // Export JSON
  const handleExportJSON = () => {
    if (!logs.length) return alert("No exercise logs to export!");
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: "application/json" });
    saveAs(blob, "exercise_logs.json");
  };

  // Calculate type statistics
  const typeStats = useMemo(() => {
    const map = { Cardio: 0, Strength: 0, Flexibility: 0, Balance: 0 };
    logs.forEach((log) => {
      if (map[log.type] !== undefined) map[log.type] += Number(log.duration);
    });
    return map;
  }, [logs]);

  // Calculate streak
  const streak = useMemo(() => {
    if (!logs.length) return 0;
    const sorted = [...logs].sort((a, b) => new Date(b.date) - new Date(a.date));
    let count = 0;
    for (let i = 0; i < sorted.length; i++) {
      if (Number(sorted[i].duration) > 0) count++;
      else break;
    }
    return count;
  }, [logs]);

  // Filtered logs
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      return (
        (filterType === "All" || log.type === filterType) &&
        (log.activity.toLowerCase().includes(search.toLowerCase()) ||
          (log.notes || "").toLowerCase().includes(search.toLowerCase()))
      );
    });
  }, [logs, search, filterType]);

  // Chart data
  const typeData = {
    labels: Object.keys(typeStats),
    datasets: [
      {
        label: "Minutes by Type",
        data: Object.values(typeStats),
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4CAF50"],
      },
    ],
  };

  const dailyData = {
    labels: logs.map((log) => log.date),
    datasets: [
      {
        label: "Minutes Exercised",
        data: logs.map((log) => log.duration),
        backgroundColor: "rgba(75,192,192,0.6)",
      },
    ],
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode: darkMode ? "dark" : "light", primary: { main: "#4caf50" } },
      }),
    [darkMode]
  );

  const getTypeColor = (type) => {
    switch (type) {
      case "Cardio":
        return "#FF8A65";
      case "Strength":
        return "#4DB6AC";
      case "Flexibility":
        return "#BA68C8";
      case "Balance":
        return "#FFD54F";
      default:
        return "#90A4AE";
    }
  };

  return (
    <ThemeProvider theme={theme}>
      {showConfetti && <Confetti width={width} height={height} />}
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Paper sx={{ p: 4, borderRadius: 3 }} elevation={6}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="h4">Exercise Tracker</Typography>
            <FormControlLabel
              control={<Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />}
              label="Dark Mode"
            />
          </Box>

          {message && (
            <Alert severity="success" sx={{ my: 2 }}>
              {message}
            </Alert>
          )}

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
            <TextField
              label="Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              fullWidth
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 2 }}
            />
            <TextField
              label="Activity"
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Type</InputLabel>
              <Select value={type} onChange={(e) => setType(e.target.value)}>
                <MenuItem value="Cardio">Cardio</MenuItem>
                <MenuItem value="Strength">Strength</MenuItem>
                <MenuItem value="Flexibility">Flexibility</MenuItem>
                <MenuItem value="Balance">Balance</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Duration (minutes)"
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              fullWidth
              required
              sx={{ mb: 2 }}
            />
            <TextField
              label="Notes (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              fullWidth
              sx={{ mb: 2 }}
            />
            <TextField
              label="Weekly Goal (minutes)"
              type="number"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              fullWidth
              sx={{ mb: 2 }}
            />
            <Button type="submit" variant="contained" fullWidth>
              {editIndex !== null ? "Update Log" : "Log Exercise"}
            </Button>
          </Box>

          {/* Search & Filter */}
          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <TextField
              label="Search Activity/Notes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              fullWidth
            />
            <FormControl>
              <InputLabel>Filter Type</InputLabel>
              <Select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Cardio">Cardio</MenuItem>
                <MenuItem value="Strength">Strength</MenuItem>
                <MenuItem value="Flexibility">Flexibility</MenuItem>
                <MenuItem value="Balance">Balance</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Summary */}
          <Divider sx={{ my: 3 }} />
          <Typography variant="h6">Summary</Typography>
          <Typography>Total Minutes Exercised: {totalMinutes}</Typography>
          <Typography>
            Current Streak: {streak} days <EmojiEventsIcon sx={{ color: "#FFD700" }} />
          </Typography>
          <LinearProgress
            variant="determinate"
            value={Math.min((totalMinutes / goal) * 100 || 0, 100)}
            sx={{ mt: 1, mb: 2, height: 10, borderRadius: 5 }}
          />
          <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
            <Button variant="outlined" onClick={handleExportCSV} fullWidth>
              Export Logs as CSV
            </Button>
            <Button variant="outlined" onClick={handleExportJSON} fullWidth>
              Export Logs as JSON
            </Button>
          </Box>

          {/* Charts */}
          {logs.length ? (
            <>
              <Typography variant="h6">Activity Type Distribution</Typography>
              <Doughnut data={typeData} />
              <Typography variant="h6" sx={{ mt: 3 }}>
                Daily Exercise Minutes
              </Typography>
              <Bar data={dailyData} />
            </>
          ) : null}

          {/* Logs */}
          <Divider sx={{ my: 3 }} />
          <Typography variant="h6">All Logs</Typography>
          {filteredLogs.length === 0 ? (
            <Typography>No exercises logged yet.</Typography>
          ) : (
            <List>
              {filteredLogs.map((log, idx) => (
                <Tooltip key={idx} title={log.notes || "No notes"} arrow>
                  <ListItem
                    secondaryAction={
                      <>
                        <IconButton onClick={() => handleEdit(idx)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(idx)}>
                          <DeleteIcon />
                        </IconButton>
                      </>
                    }
                    sx={{
                      mb: 1,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${getTypeColor(log.type)} 0%, #ffffff 100%)`,
                      boxShadow: 3,
                      transition: "transform 0.3s, box-shadow 0.3s",
                      "&:hover": { transform: "scale(1.05)", boxShadow: 6 },
                    }}
                  >
                    <ListItemText
                      primary={`${log.date}: ${log.type} - ${log.activity} (${log.duration} min)`}
                      secondary={log.notes ? `Notes: ${log.notes}` : null}
                    />
                  </ListItem>
                </Tooltip>
              ))}
            </List>
          )}
        </Paper>
      </Container>
    </ThemeProvider>
  );
};

export default ExerciseTracking;

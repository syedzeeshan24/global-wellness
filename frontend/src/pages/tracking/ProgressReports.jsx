import React, { useEffect, useState, useMemo } from "react";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { saveAs } from "file-saver";
import dayjs from "dayjs";
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Switch,
  FormControlLabel,
  Card,
  CardContent,
  LinearProgress,
  Tooltip,
} from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip as ChartTooltip, Legend } from "chart.js";
import { createTheme, ThemeProvider } from "@mui/material/styles";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  ChartTooltip,
  Legend
);

const ProgressReports = () => {
  const [nutritionLogs, setNutritionLogs] = useState([]);
  const [exerciseLogs, setExerciseLogs] = useState([]);
  const [sleepLogs, setSleepLogs] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setNutritionLogs(JSON.parse(localStorage.getItem("nutritionLogs")) || []);
    setExerciseLogs(JSON.parse(localStorage.getItem("exerciseLogs")) || []);
    setSleepLogs(JSON.parse(localStorage.getItem("sleepLogs")) || []);
  }, []);

  const handleExportCSV = () => {
    const rows = [
      ["Type", "Date", "Detail", "Value", "Extra Notes"],
      ...nutritionLogs.map((log) => ["Nutrition", log.date, log.meal, log.calories, log.notes]),
      ...exerciseLogs.map((log) => ["Exercise", log.date, log.activity, log.duration, log.notes || ""]),
      ...sleepLogs.map((log) => ["Sleep", log.date, "Sleep Quality: " + log.sleepQuality, log.sleepHours, ""]),
    ];

    const csvContent = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "progress_report.csv");
  };

  // Summary stats
  const totalCalories = nutritionLogs.reduce((acc, log) => acc + Number(log.calories), 0);
  const totalExercise = exerciseLogs.reduce((acc, log) => acc + Number(log.duration), 0);
  const avgSleep = sleepLogs.length
    ? (sleepLogs.reduce((acc, log) => acc + Number(log.sleepHours), 0) / sleepLogs.length).toFixed(1)
    : 0;

  const nutritionChartData = {
    labels: nutritionLogs.map((log) => log.date),
    datasets: [
      {
        label: "Calories",
        data: nutritionLogs.map((log) => Number(log.calories)),
        backgroundColor: "rgba(34,197,94,0.6)",
      },
    ],
  };

  const exerciseChartData = {
    labels: exerciseLogs.map((log) => log.date),
    datasets: [
      {
        label: "Duration (min)",
        data: exerciseLogs.map((log) => Number(log.duration)),
        backgroundColor: "rgba(37,99,235,0.6)",
      },
    ],
  };

  const sleepChartData = {
    labels: sleepLogs.map((log) => log.date),
    datasets: [
      {
        label: "Hours Slept",
        data: sleepLogs.map((log) => Number(log.sleepHours)),
        borderColor: "rgba(234,179,8,0.8)",
        backgroundColor: "rgba(234,179,8,0.3)",
        tension: 0.3,
      },
    ],
  };

  // Doughnut chart for category proportions
  const nutritionByCategory = useMemo(() => {
    const categories = {};
    nutritionLogs.forEach((log) => {
      categories[log.category] = (categories[log.category] || 0) + log.calories;
    });
    return categories;
  }, [nutritionLogs]);

  const doughnutData = {
    labels: Object.keys(nutritionByCategory),
    datasets: [
      {
        label: "Calories by Category",
        data: Object.values(nutritionByCategory),
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4CAF50"],
      },
    ],
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: { main: "#4caf50" },
        },
      }),
    [darkMode]
  );

  // Streak calculation
  const streak = useMemo(() => {
    if (!nutritionLogs.length && !exerciseLogs.length && !sleepLogs.length) return 0;
    const allDates = [...nutritionLogs, ...exerciseLogs, ...sleepLogs].map((log) => log.date);
    const uniqueDates = [...new Set(allDates)].sort((a, b) => new Date(b) - new Date(a));
    let count = 0;
    for (let i = 0; i < uniqueDates.length; i++) {
      const diff = dayjs().diff(dayjs(uniqueDates[i]), "day");
      if (diff === count) count++;
      else break;
    }
    return count;
  }, [nutritionLogs, exerciseLogs, sleepLogs]);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg" sx={{ mt: 5 }}>
        <Paper sx={{ p: 4, borderRadius: 3 }} elevation={6}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="h4">Premium Progress Dashboard</Typography>
            <FormControlLabel
              control={<Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />}
              label="Dark Mode"
            />
          </Box>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 2, background: "linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%)" }}>
                <CardContent>
                  <Typography variant="h6">Total Calories</Typography>
                  <Typography variant="h4">{totalCalories}</Typography>
                  <LinearProgress variant="determinate" value={(totalCalories / 2500) * 100} sx={{ mt: 1 }} />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 2, background: "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%)" }}>
                <CardContent>
                  <Typography variant="h6">Total Exercise (min)</Typography>
                  <Typography variant="h4">{totalExercise}</Typography>
                  <LinearProgress variant="determinate" value={(totalExercise / 150) * 100} sx={{ mt: 1 }} />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ p: 2, background: "linear-gradient(135deg, #fff9c4 0%, #fff59d 100%)" }}>
                <CardContent>
                  <Typography variant="h6">Average Sleep</Typography>
                  <Typography variant="h4">{avgSleep} hrs</Typography>
                  <LinearProgress variant="determinate" value={(avgSleep / 8) * 100} sx={{ mt: 1 }} />
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Typography variant="subtitle1" sx={{ mt: 2 }}>
            Current Streak: {streak} days <EmojiEventsIcon sx={{ color: "#FFD700" }} />
          </Typography>

          <Button variant="outlined" onClick={handleExportCSV} sx={{ mt: 2, mb: 3 }}>
            Download Full Report as CSV
          </Button>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6">Nutrition Progress</Typography>
              {nutritionLogs.length > 0 ? <Bar data={nutritionChartData} /> : <Typography>No nutrition data yet.</Typography>}
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6">Calories by Category</Typography>
              {nutritionLogs.length > 0 ? <Doughnut data={doughnutData} /> : <Typography>No nutrition data yet.</Typography>}
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6">Exercise Progress</Typography>
              {exerciseLogs.length > 0 ? <Bar data={exerciseChartData} /> : <Typography>No exercise data yet.</Typography>}
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6">Sleep Progress</Typography>
              {sleepLogs.length > 0 ? <Line data={sleepChartData} /> : <Typography>No sleep data yet.</Typography>}
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </ThemeProvider>
  );
};

export default ProgressReports;

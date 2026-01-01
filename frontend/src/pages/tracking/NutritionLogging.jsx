import React, { useState, useEffect, useMemo } from "react";
import { saveAs } from "file-saver";
import dayjs from "dayjs";
import confetti from "canvas-confetti";
import {
  Container, Paper, Typography, TextField, Select, MenuItem, Button, Box,
  List, ListItem, ListItemText, Divider, Alert, IconButton, LinearProgress,
  Switch, FormControlLabel, FormControl, InputLabel, Grid, Stack, Tooltip
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement,
  LineElement, PointElement, Title, Tooltip as ChartTooltip, Legend
} from "chart.js";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, LineElement, PointElement, Title, ChartTooltip, Legend);

// Premium gradients for meal cards
const premiumColors = {
  Breakfast: "linear-gradient(135deg, #FF9A9E 0%, #FAD0C4 100%)",
  Lunch: "linear-gradient(135deg, #A1C4FD 0%, #C2E9FB 100%)",
  Dinner: "linear-gradient(135deg, #FBC2EB 0%, #A6C1EE 100%)",
  Snack: "linear-gradient(135deg, #84FAB0 0%, #8FD3F4 100%)",
};

// Quick add meal templates
const mealTemplates = [
  { meal: "Oatmeal with Berries", calories: 300, protein: 10, carbs: 50, fat: 5, category: "Breakfast" },
  { meal: "Grilled Chicken Salad", calories: 450, protein: 35, carbs: 20, fat: 18, category: "Lunch" },
  { meal: "Salmon with Quinoa", calories: 550, protein: 40, carbs: 45, fat: 22, category: "Dinner" },
  { meal: "Greek Yogurt & Nuts", calories: 200, protein: 12, carbs: 15, fat: 10, category: "Snack" },
];

// Achievements / badges
const badges = [
  { streak: 3, label: "Bronze Streak 🥉" },
  { streak: 7, label: "Silver Streak 🥈" },
  { streak: 14, label: "Gold Streak 🥇" },
  { streak: 30, label: "Platinum Streak 🏆" },
];

const NutritionTrackerPremium = () => {
  const [meal, setMeal] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");
  const [category, setCategory] = useState("Breakfast");
  const [logs, setLogs] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [calorieGoal, setCalorieGoal] = useState(2000);
  const [editId, setEditId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);

  // Load from localStorage
  useEffect(() => {
    const storedLogs = JSON.parse(localStorage.getItem("nutritionLogs")) || [];
    const storedPoints = Number(localStorage.getItem("nutritionPoints")) || 0;
    const storedLevel = Number(localStorage.getItem("nutritionLevel")) || 1;
    setLogs(storedLogs);
    setPoints(storedPoints);
    setLevel(storedLevel);
  }, []);

  // Save logs and points
  useEffect(() => { localStorage.setItem("nutritionLogs", JSON.stringify(logs)); }, [logs]);
  useEffect(() => { localStorage.setItem("nutritionPoints", points); localStorage.setItem("nutritionLevel", level); }, [points, level]);

  // Auto calculate macros if missing
  useEffect(() => {
    if (calories && (!protein && !carbs && !fat)) {
      const cal = Number(calories);
      setProtein(Math.round(cal * 0.3 / 4));
      setCarbs(Math.round(cal * 0.5 / 4));
      setFat(Math.round(cal * 0.2 / 9));
    }
  }, [calories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!meal || !calories) return;

    const newLog = {
      id: editId || Date.now(),
      meal,
      calories: Number(calories),
      protein: Number(protein),
      carbs: Number(carbs),
      fat: Number(fat),
      category,
      timestamp: new Date().toISOString(),
    };

    const updatedLogs = editId ? logs.map(log => log.id === editId ? newLog : log) : [newLog, ...logs];
    setLogs(updatedLogs);
    setMeal(""); setCalories(""); setProtein(""); setCarbs(""); setFat(""); setEditId(null);
    setMessage(`Logged ${meal} (${category}) with ${calories} cal`);

    // Points & levels
    const newPoints = points + 10;
    setPoints(newPoints);
    if (newPoints >= level * 100) setLevel(level + 1);

    // Celebrate streak
    const streakCount = calculateStreak(updatedLogs);
    if (badges.some(b => b.streak === streakCount)) confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
  };

  const handleEdit = (id) => {
    const log = logs.find(log => log.id === id);
    if (log) {
      setMeal(log.meal); setCalories(log.calories); setProtein(log.protein);
      setCarbs(log.carbs); setFat(log.fat); setCategory(log.category); setEditId(log.id);
    }
  };

  const handleDelete = (id) => setLogs(logs.filter(log => log.id !== id));

  // CSV Export
  const exportCSV = () => {
    if (!logs.length) return alert("No logs to export!");
    const header = "Meal,Category,Calories,Protein,Carbs,Fat,Timestamp\n";
    const rows = logs.map(log => `${log.meal},${log.category},${log.calories},${log.protein},${log.carbs},${log.fat},${log.timestamp}`).join("\n");
    saveAs(new Blob([header + rows], { type: "text/csv;charset=utf-8" }), "nutrition_logs.csv");
  };

  // PDF Export
  const exportPDF = async () => {
    const input = document.getElementById("premiumDashboard");
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("nutrition_report.pdf");
  };

  // Totals
  const totalCalories = logs.reduce((sum, log) => sum + log.calories, 0);
  const totalProtein = logs.reduce((sum, log) => sum + log.protein, 0);
  const totalCarbs = logs.reduce((sum, log) => sum + log.carbs, 0);
  const totalFat = logs.reduce((sum, log) => sum + log.fat, 0);

  const filteredLogs = logs.filter(log => log.meal.toLowerCase().includes(search.toLowerCase()) || log.category.toLowerCase().includes(search.toLowerCase()));

  // Category stats for charts
  const categoryStats = useMemo(() => {
    const stats = { Breakfast: 0, Lunch: 0, Dinner: 0, Snack: 0 };
    logs.forEach(log => stats[log.category] += log.calories);
    return stats;
  }, [logs]);

  const chartData = { labels: Object.keys(categoryStats), datasets: [{ label: "Calories by Category", data: Object.values(categoryStats), backgroundColor: ["#FF6384","#36A2EB","#FFCE56","#4CAF50"] }] };
  const weeklyStats = useMemo(() => Array.from({ length: 7 }, (_, i) => logs.filter(log => dayjs(log.timestamp).format("YYYY-MM-DD") === dayjs().subtract(i,"day").format("YYYY-MM-DD")).reduce((s, l) => s+l.calories,0)).reverse(), [logs]);
  const weeklyChartData = { labels: Array.from({ length: 7 }, (_, i) => dayjs().subtract(6-i,"day").format("ddd")), datasets:[{ label:"Weekly Calories", data:weeklyStats, fill:false, borderColor:"#4CAF50", tension:0.3, pointBackgroundColor:"#FF6384", pointRadius:5 }] };

  const theme = useMemo(() => createTheme({ palette:{mode:darkMode?"dark":"light", primary:{main:"#4caf50"}}, typography:{fontFamily:"Roboto, sans-serif"} }), [darkMode]);
  const streak = useMemo(() => calculateStreak(logs), [logs]);
  const currentBadge = badges.slice().reverse().find(b => streak>=b.streak)?.label;

  const suggested = useMemo(() => mealTemplates.filter(m => m.calories <= calorieGoal-totalCalories), [totalCalories, calorieGoal]);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg" sx={{ mt:5 }} id="premiumDashboard">
        <Paper sx={{ p:4, borderRadius:4, backdropFilter:"blur(8px)" }} elevation={10}>
          <Box sx={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <Typography variant="h4" sx={{ fontWeight:700 }}>Nutrition Tracker Premium</Typography>
            <FormControlLabel control={<Switch checked={darkMode} onChange={()=>setDarkMode(!darkMode)} />} label="Dark Mode" />
          </Box>

          {message && <Alert severity="success" sx={{ my:2 }}>{message}</Alert>}

          {/* Dashboard Summary */}
          <Grid container spacing={3} sx={{ mb:3 }}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p:2, borderRadius:2 }}>
                <Typography variant="h6">Daily Summary</Typography>
                <Typography>Calories: {totalCalories}/{calorieGoal}</Typography>
                <LinearProgress variant="determinate" value={(totalCalories/calorieGoal)*100} sx={{height:10,borderRadius:5,mt:1}} color={totalCalories>calorieGoal?"error":"primary"} />
                <Typography>Protein:{totalProtein}g | Carbs:{totalCarbs}g | Fat:{totalFat}g</Typography>
                <Typography sx={{ mt:1 }}>Streak: {streak} days {currentBadge && <EmojiEventsIcon sx={{color:"#FFD700"}}/>}</Typography>
                <Typography>Points: {points} | Level: {level}</Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper sx={{ p:2, borderRadius:2 }}>
                <Typography variant="h6">Suggested Meals</Typography>
                {suggested.length ? suggested.map((m,i)=><Paper key={i} sx={{p:1,mb:1,borderRadius:2}}><Typography>{m.meal} - {m.calories} cal | P:{m.protein} C:{m.carbs} F:{m.fat}</Typography></Paper>) : <Typography>No suggestions available</Typography>}
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper sx={{ p:2, borderRadius:2 }}>
                <Typography variant="h6">Achievements</Typography>
                {currentBadge && <Alert severity="info">{currentBadge} - Keep going!</Alert>}
              </Paper>
            </Grid>
          </Grid>

          {/* Quick Add Templates */}
          <Stack direction="row" spacing={1} sx={{ mb:3 }}>
            {mealTemplates.map((t,i)=>(
              <Button key={i} variant="outlined" onClick={()=>{setMeal(t.meal); setCalories(t.calories); setProtein(t.protein); setCarbs(t.carbs); setFat(t.fat); setCategory(t.category);}}>{t.meal}</Button>
            ))}
          </Stack>

          {/* Meal Logs Form */}
          <Paper sx={{ p:3, borderRadius:3, mb:3 }}>
            <Typography variant="h6" sx={{ mb:2 }}>Meal Logs</Typography>
            <TextField label="Search" value={search} onChange={(e)=>setSearch(e.target.value)} fullWidth sx={{ mb:2 }} />
            <Box component="form" onSubmit={handleSubmit} sx={{ mb:2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}><TextField label="Meal" value={meal} onChange={(e)=>setMeal(e.target.value)} fullWidth required /></Grid>
                <Grid item xs={6} md={2}><TextField label="Calories" type="number" value={calories} onChange={(e)=>setCalories(e.target.value)} fullWidth required /></Grid>
                <Grid item xs={6} md={2}><TextField label="Protein (g)" type="number" value={protein} onChange={(e)=>setProtein(e.target.value)} fullWidth /></Grid>
                <Grid item xs={6} md={2}><TextField label="Carbs (g)" type="number" value={carbs} onChange={(e)=>setCarbs(e.target.value)} fullWidth /></Grid>
                <Grid item xs={6} md={2}><TextField label="Fat (g)" type="number" value={fat} onChange={(e)=>setFat(e.target.value)} fullWidth /></Grid>
                <Grid item xs={6} md={2}><FormControl fullWidth><InputLabel>Category</InputLabel><Select value={category} onChange={(e)=>setCategory(e.target.value)}><MenuItem value="Breakfast">Breakfast</MenuItem><MenuItem value="Lunch">Lunch</MenuItem><MenuItem value="Dinner">Dinner</MenuItem><MenuItem value="Snack">Snack</MenuItem></Select></FormControl></Grid>
                <Grid item xs={12} md={2}><Button type="submit" variant="contained" fullWidth>{editId ? "Update" : "Log"}</Button></Grid>
              </Grid>
            </Box>

            <List>
              {filteredLogs.map(log=>(
                <ListItem key={log.id} secondaryAction={<><IconButton onClick={()=>handleEdit(log.id)}><EditIcon/></IconButton><IconButton onClick={()=>handleDelete(log.id)}><DeleteIcon/></IconButton></>} sx={{ mb:1, borderRadius:2, background:premiumColors[log.category], transition:"transform 0.2s", "&:hover":{transform:"scale(1.03)"}}}>
                  <ListItemText primary={`${log.meal} (${log.category}) - ${log.calories} cal`} secondary={`Protein: ${log.protein}g, Carbs: ${log.carbs}g, Fat: ${log.fat}g`} />
                </ListItem>
              ))}
            </List>
            <Stack direction="row" spacing={2} sx={{ mt:2 }}>
              <Button variant="outlined" onClick={exportCSV}>Export CSV</Button>
              <Button variant="contained" onClick={exportPDF}>Export PDF</Button>
            </Stack>
          </Paper>

          {/* Analytics */}
          <Paper sx={{ p:3, borderRadius:3 }}>
            <Typography variant="h6" sx={{ mb:2 }}>Analytics</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}><Doughnut data={chartData} /></Grid>
              <Grid item xs={12} md={6}><Line data={weeklyChartData} /></Grid>
            </Grid>
            <Typography variant="h6" sx={{ mt:3 }}>Calories per Meal</Typography>
            <Bar data={{ labels: logs.map(l=>l.meal), datasets:[{ label:"Calories", data:logs.map(l=>l.calories), backgroundColor:"#4CAF50" }] }} />
          </Paper>
        </Paper>
      </Container>
    </ThemeProvider>
  );
};

// Helper: calculate streak
const calculateStreak = (logs) => {
  if(!logs.length) return 0;
  const sorted = [...logs].sort((a,b)=>new Date(b.timestamp)-new Date(a.timestamp));
  let count=0;
  for(let i=0;i<sorted.length;i++){
    const diff = dayjs().diff(dayjs(sorted[i].timestamp),"day");
    if(diff===0 || diff===count) count++;
    else break;
  }
  return count;
};

export default NutritionTrackerPremium;

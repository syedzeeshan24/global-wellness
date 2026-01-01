import React, { useState, useEffect, useMemo } from "react";
import dayjs from "dayjs";
import { saveAs } from "file-saver";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import {
  Container, Typography, TextField, Select, MenuItem, Button, Box, Paper, Grid, Card, CardContent,
  Divider, Switch, FormControlLabel, List, ListItem, ListItemText, Chip, Alert, LinearProgress, IconButton, FormControl, InputLabel
} from "@mui/material";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import PsychologyIcon from "@mui/icons-material/Psychology";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip as ChartTooltip, Legend, Title
} from "chart.js";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { PDFDownloadLink, Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ChartTooltip, Legend, Title);

const QUALITY = { Poor: 1, Average: 2, Good: 3, Excellent: 4 };

const PREMIUM_TEMPLATES = {
  aurora: { bg: "linear-gradient(135deg,#00c6ff,#0072ff,#ff007f)", card: "rgba(255,255,255,0.1)" },
  nebula: { bg: "linear-gradient(135deg,#2b5876,#4e4376,#2c3e50)", card: "rgba(255,255,255,0.08)" },
  cosmos: { bg: "linear-gradient(135deg,#141e30,#243b55,#0f0c29)", card: "rgba(255,255,255,0.05)" },
};

// PDF Styles
const pdfStyles = StyleSheet.create({
  page: { padding: 20, fontSize: 12 },
  section: { marginBottom: 10 },
  header: { fontSize: 18, marginBottom: 10 },
  tableRow: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: "#ccc", borderBottomStyle: "solid", paddingVertical: 4 },
  tableCol: { flex: 1, textAlign: "center" },
});

// Goal Bird Animation Component
const GoalBird = () => (
  <motion.div
    initial={{ scale: 0, y: -50, opacity: 0 }}
    animate={{ scale: 1, y: 0, opacity: 1 }}
    exit={{ scale: 0, opacity: 0 }}
    transition={{ type: "spring", stiffness: 500, damping: 20, duration: 1 }}
    style={{
      position: "fixed",
      top: "20%",
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 9999,
      textAlign: "center",
    }}
  >
    <img src="/bird.png" alt="Goal Achieved Bird" style={{ width: 120, height: 120 }} />
    <motion.div
      animate={{ y: [0, -20, 0] }}
      transition={{ repeat: Infinity, duration: 0.6 }}
      style={{ fontSize: 24, color: "gold", fontWeight: "bold" }}
    >
      Goal Achieved! 🎉
    </motion.div>
  </motion.div>
);

const SleepTrackerPro = () => {
  const [logs, setLogs] = useState([]);
  const [sleepHours, setSleepHours] = useState("");
  const [sleepQuality, setSleepQuality] = useState("");
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [goal, setGoal] = useState(8);
  const [notes, setNotes] = useState("");
  const [template, setTemplate] = useState("aurora");
  const [darkMode, setDarkMode] = useState(true);
  const [editIndex, setEditIndex] = useState(null);
  const [message, setMessage] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [showGoalBird, setShowGoalBird] = useState(false); // new

  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem("sleepLogs")) || [];
    setLogs(savedLogs);
  }, []);

  const saveLogs = (data) => {
    setLogs(data);
    localStorage.setItem("sleepLogs", JSON.stringify(data));
  };

  const handleSubmit = () => {
    if (!sleepHours || !sleepQuality) return;
    const newLog = { date, sleepHours: Number(sleepHours), sleepQuality, notes };
    const updatedLogs = editIndex !== null
      ? logs.map((l, i) => (i === editIndex ? newLog : l))
      : [...logs, newLog];
    updatedLogs.sort((a,b)=> new Date(a.date) - new Date(b.date));
    saveLogs(updatedLogs);
    setSleepHours(""); setSleepQuality(""); setNotes(""); setEditIndex(null);
    setMessage(`Logged ${newLog.sleepHours}h (${newLog.sleepQuality}) on ${newLog.date}`);

    // Confetti for streak
    const streak = calculateStreak(updatedLogs, goal);
    if (streak > 0 && streak % 7 === 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
    }

    // Goal bird for achieving daily goal
    if (newLog.sleepHours >= goal) {
      setShowGoalBird(true);
      setTimeout(() => setShowGoalBird(false), 4000);
    }
  };

  const handleDelete = (index) => {
    const updatedLogs = logs.filter((_, i) => i !== index);
    saveLogs(updatedLogs);
  };

  const handleEdit = (index) => {
    const log = logs[index];
    setSleepHours(log.sleepHours);
    setSleepQuality(log.sleepQuality);
    setNotes(log.notes || "");
    setDate(log.date);
    setEditIndex(index);
  };

  const handleExportCSV = () => {
    if (!logs.length) return alert("No logs to export!");
    const csvContent = [
      ["Date", "Hours Slept", "Sleep Quality", "Notes"],
      ...logs.map(l => [l.date, l.sleepHours, l.sleepQuality, l.notes || ""])
    ].map(r => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "sleep_logs.csv");
  };

  const totalHours = logs.reduce((acc, l) => acc + Number(l.sleepHours), 0);
  const avgQuality = useMemo(() => logs.length ? (logs.reduce((a,l)=> a+(QUALITY[l.sleepQuality]||2),0)/logs.length).toFixed(2) : 0, [logs]);

  const calculateStreak = (logArray, goal) => {
    if (!logArray.length) return 0;
    const sorted = [...logArray].sort((a,b)=> new Date(b.date)-new Date(a.date));
    let count=0; for(let i=0;i<sorted.length;i++){if(sorted[i].sleepHours>=goal) count++; else break;} return count;
  };

  const streak = useMemo(() => calculateStreak(logs, goal), [logs, goal]);
  const healthIndex = useMemo(() => logs.length ? ((totalHours/(goal*logs.length))*50 + (avgQuality/4)*50).toFixed(0) : 0, [logs, totalHours, goal, avgQuality]);
  const premiumScore = Math.min(100, Math.round(healthIndex*0.7 + streak*5));
  const forecastScore = useMemo(() => {
    if (!logs.length) return 0;
    const last3 = logs.slice(-3); 
    const predicted = last3.reduce((acc,l)=> acc+l.sleepHours,0)/last3.length;
    return Math.min(Math.round((predicted/goal)*100),100);
  }, [logs, goal]);
  const tips = useMemo(() => {
    const t=[]; if(avgQuality<2) t.push("Maintain a consistent sleep schedule."); 
    if(totalHours/logs.length<goal) t.push("Increase sleep duration to meet your goal.");
    if(streak<3 && logs.length>=3) t.push("Focus on improving sleep consistency.");
    if(!t.length) t.push("You're doing great! Keep maintaining healthy sleep.");
    return t;
  }, [avgQuality, totalHours, logs.length, goal, streak]);

  const bedtimeAI = useMemo(() => {
    if (!logs.length) return dayjs().hour(23).minute(0).format("hh:mm A");
    const last7 = logs.slice(-7);
    const avgSleep = last7.reduce((a,l)=>a+l.sleepHours,0)/last7.length;
    const idealBedtime = dayjs().hour(7).minute(0).subtract(avgSleep,"hour");
    return idealBedtime.format("hh:mm A");
  }, [logs]);

  const chartData = {
    labels: logs.map(l=>l.date),
    datasets: [
      { label:"Sleep Hours", data:logs.map(l=>l.sleepHours), backgroundColor:"#ffffff" },
      { label:"Goal", data:logs.map(()=>goal), type:"line", borderColor:"#00ffe5", fill:false }
    ]
  };
  const forecastData = {
    labels: logs.map(l=>l.date),
    datasets:[{ label:"Forecast", data:logs.map(l=>Math.min((l.sleepHours/goal)*100,100)), borderColor:"#FFA500", backgroundColor:"#FFA50055", tension:0.4, fill:true }]
  };

  const theme = createTheme({ palette: { mode: darkMode?"dark":"light" } });

  const SleepPDF = () => (
    <Document>
      <Page style={pdfStyles.page}>
        <Text style={pdfStyles.header}>Sleep Tracker Report</Text>
        <Text>Total Hours: {totalHours}</Text>
        <Text>Average Quality: {avgQuality}/4</Text>
        <Text>Streak: {streak}</Text>
        <Text>Health Index: {healthIndex}</Text>
        <Text>Premium Score: {premiumScore}</Text>
        <Text>Forecast Score: {forecastScore}</Text>
        <Text style={{marginTop:10,fontSize:14}}>Logs:</Text>
        {logs.map((l,i)=>(<View key={i} style={pdfStyles.tableRow}>
          <Text style={pdfStyles.tableCol}>{l.date}</Text>
          <Text style={pdfStyles.tableCol}>{l.sleepHours}</Text>
          <Text style={pdfStyles.tableCol}>{l.sleepQuality}</Text>
          <Text style={pdfStyles.tableCol}>{l.notes||"-"}</Text>
        </View>))}
        <Text style={{marginTop:10,fontSize:14}}>Tips:</Text>
        {tips.map((tip,i)=><Text key={i}>- {tip}</Text>)}
      </Page>
    </Document>
  );

  return (
    <ThemeProvider theme={theme}>
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} />}
      {showGoalBird && <GoalBird />}
      <Container maxWidth="xl" sx={{ mt: 4 }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Paper sx={{ p: 5, borderRadius: 10, background: PREMIUM_TEMPLATES[template].bg, color: "white" }} elevation={30}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h3">🌌 Sleep Tracker Pro</Typography>
              <Box display="flex" alignItems="center">
                <Select value={template} onChange={(e)=>setTemplate(e.target.value)} sx={{color:"white",mr:2}}>
                  {Object.keys(PREMIUM_TEMPLATES).map(t=><MenuItem key={t} value={t}>{t}</MenuItem>)}
                </Select>
                <FormControlLabel control={<Switch checked={darkMode} onChange={()=>setDarkMode(!darkMode)}/>} label="Dark" />
              </Box>
            </Box>

            {message && <Alert severity="success" sx={{my:2}}>{message}</Alert>}

            <Grid container spacing={3} sx={{ mt: 4 }}>
              {[["Avg Sleep", totalHours/logs.length || 0],["Consistency", `${streak}`],["Sleep Debt", `${Math.max(0, goal*logs.length-totalHours)}h`],["Health Index", healthIndex],["Premium Score", premiumScore],["Forecast Score", forecastScore]].map(([label,value])=>(
                <Grid item xs={6} md={4} key={label}>
                  <Card sx={{ background: PREMIUM_TEMPLATES[template].card, backdropFilter: "blur(20px)", borderRadius: 6 }}>
                    <CardContent>
                      <Typography variant="subtitle2">{label}</Typography>
                      <Typography variant="h4">{value}</Typography>
                      {label==="Premium Score" && <LinearProgress variant="determinate" value={premiumScore} sx={{ mt: 1, height: 10, borderRadius: 5 }}/>}
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ my: 5 }} />
            <Alert icon={<PsychologyIcon />} severity={streak<3?"warning":"info"} sx={{ mb: 4 }}>
              {streak<3?"⚠️ Burnout risk detected. Prioritize recovery sleep.":"🧠 Sleep patterns are stable. Maintain consistency."}
            </Alert>

            <Grid container spacing={3}>
              <Grid item xs={12} md={2}><TextField type="date" fullWidth value={date} onChange={(e)=>setDate(e.target.value)} /></Grid>
              <Grid item xs={12} md={2}><TextField type="number" label="Hours" fullWidth value={sleepHours} onChange={(e)=>setSleepHours(e.target.value)} /></Grid>
              <Grid item xs={12} md={2}><FormControl fullWidth><InputLabel>Quality</InputLabel><Select value={sleepQuality} onChange={(e)=>setSleepQuality(e.target.value)}>
                {Object.keys(QUALITY).map(q=><MenuItem key={q} value={q}>{q}</MenuItem>)}
              </Select></FormControl></Grid>
              <Grid item xs={12} md={3}><TextField label="Notes" fullWidth value={notes} onChange={(e)=>setNotes(e.target.value)} /></Grid>
              <Grid item xs={12} md={3}><Button fullWidth variant="contained" onClick={handleSubmit}>{editIndex!==null?"Update Log":"Log Sleep"}</Button></Grid>
            </Grid>

            <Divider sx={{ my: 5 }} />
            <Box sx={{ mb: 5 }}><Bar data={chartData} /><Box sx={{ mt: 3 }}><Line data={forecastData} /></Box></Box>

            <Divider sx={{ my: 3 }}/>
            <Typography variant="h6">All Logs</Typography>
            {logs.length===0?<Typography>No logs yet.</Typography>:(<List>
              {logs.map((l,i)=>(<ListItem key={i} secondaryAction={<><IconButton onClick={()=>handleEdit(i)}><EditIcon/></IconButton><IconButton onClick={()=>handleDelete(i)}><DeleteIcon/></IconButton></>}>
                <ListItemText primary={`${l.date}: ${l.sleepHours}h (${l.sleepQuality})`} secondary={l.notes||null}/>
                {l.sleepHours>=goal && <Chip label="Goal Achieved!" color="success" size="small"/>}
              </ListItem>))}
            </List>)}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6">Personalized Sleep Tips</Typography>
            <List>{tips.map((tip,i)=><ListItem key={i}><ListItemText primary={`- ${tip}`}/></ListItem>)}</List>

            <Divider sx={{ my: 3 }} />
            <Box sx={{ display:"flex", gap:2 }}>
              <Button variant="outlined" onClick={handleExportCSV}>Export CSV</Button>
              <PDFDownloadLink document={<SleepPDF/>} fileName="sleep_report.pdf">{({loading})=><Button variant="outlined">{loading?"Generating PDF...":"Download PDF Report"}</Button>}</PDFDownloadLink>
            </Box>

            <Chip icon={<BedtimeIcon />} label={`AI Bedtime: ${bedtimeAI}`} color="success" sx={{ mt: 3 }} />

          </Paper>
        </motion.div>
      </Container>
    </ThemeProvider>
  );
};

export default SleepTrackerPro;

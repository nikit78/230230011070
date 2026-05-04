const express = require('express');
const axios = require('axios');
const sendLog = require('../logging middleware/logger'); 

const app = express();


const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJuaWtpdGd1cHRhNjFAZ21haWwuY29tIiwiZXhwIjoxNzc3ODc5MDMzLCJpYXQiOjE3Nzc4NzgxMzMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI4NmIzZGQ2OC02MTk4LTQ3OTQtYmRjMy02ZGFlZDNiNTNjYTkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJuaWtpdCBndXB0YSIsInN1YiI6ImM3MmY1N2Y2LTIwZWItNDllYS04MGRhLThmZmU0YWE0NmQzMSJ9LCJlbWFpbCI6Im5pa2l0Z3VwdGE2MUBnbWFpbC5jb20iLCJuYW1lIjoibmlraXQgZ3VwdGEiLCJyb2xsTm8iOiIxODMzNSIsImFjY2Vzc0NvZGUiOiJ1a3NkV1QiLCJjbGllbnRJRCI6ImM3MmY1N2Y2LTIwZWItNDllYS04MGRhLThmZmU0YWE0NmQzMSIsImNsaWVudFNlY3JldCI6IkFqQ3hEZENwZGN0dlVTSnAifQ.3VcLZXKl7jWCzEY5NB_P5l92hu4moZw6cnh_u_taJMQ";

app.get('/schedule', async (req, res) => {
    try {
        await sendLog("info", "controller", "Vehicle scheduling started");

    
        const depotRes = await axios.get('http://20.207.122.201/evaluation-service/depots', {
            headers: { 'Authorization': `Bearer ${ACCESS_TOKEN}` }
        });

    
        const vehicleRes = await axios.get('http://20.207.122.201/evaluation-service/vehicles', {
            headers: { 'Authorization': `Bearer ${ACCESS_TOKEN}` }
        });

        const mechanicHours = depotRes.data.depots[0].MechanicHours; 
        const tasks = vehicleRes.data.vehicles;

    
        tasks.sort((a, b) => b.Impact - a.Impact);

        let totalImpact = 0;
        let usedHours = 0;
        let scheduledTasks = [];

        for (let task of tasks) {
            if (usedHours + task.Duration <= mechanicHours) {
                usedHours += task.Duration;
                totalImpact += task.Impact;
                scheduledTasks.push(task.TaskID);
            }
        }

        await sendLog("info", "service", "Schedule generated successfully");

        res.json({
            status: "success",
            totalImpactScore: totalImpact,
            tasksScheduled: scheduledTasks
        });

    } catch (error) {
    
        console.error("Error Detail:", error.message);
        await sendLog("error", "handler", error.message);
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));
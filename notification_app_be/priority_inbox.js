const axios = require('axios');
const sendLog = require('../logging middleware/logger'); // Apna logger use karein

const ACCESS_TOKEN = "APKA_NAYA_TOKEN"; 

const weights = { "Placement": 3, "Result": 2, "Event": 1 };

async function fetchPriorityNotifications(n = 10) {
    try {
        const response = await axios.get('http://20.207.122.201/evaluation-service/notifications', {
            headers: { 'Authorization': `Bearer ${ACCESS_TOKEN}` }
        });

        const data = response.data.notifications;

        const sorted = data.sort((a, b) => {
            if (weights[b.Type] !== weights[a.Type]) {
                return weights[b.Type] - weights[a.Type];
            }
            return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        console.log(`Top ${n} Important Notifications:`, sorted.slice(0, n));
        await sendLog("info", "service", "Priority inbox generated successfully");

    } catch (err) {
        await sendLog("error", "handler", err.message);
    }
}

fetchPriorityNotifications(10);
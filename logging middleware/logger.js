const axios = require('axios');

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJuaWtpdGd1cHRhNjFAZ21haWwuY29tIiwiZXhwIjoxNzc3ODc5MDMzLCJpYXQiOjE3Nzc4NzgxMzMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI4NmIzZGQ2OC02MTk4LTQ3OTQtYmRjMy02ZGFlZDNiNTNjYTkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJuaWtpdCBndXB0YSIsInN1YiI6ImM3MmY1N2Y2LTIwZWItNDllYS04MGRhLThmZmU0YWE0NmQzMSJ9LCJlbWFpbCI6Im5pa2l0Z3VwdGE2MUBnbWFpbC5jb20iLCJuYW1lIjoibmlraXQgZ3VwdGEiLCJyb2xsTm8iOiIxODMzNSIsImFjY2Vzc0NvZGUiOiJ1a3NkV1QiLCJjbGllbnRJRCI6ImM3MmY1N2Y2LTIwZWItNDllYS04MGRhLThmZmU0YWE0NmQzMSIsImNsaWVudFNlY3JldCI6IkFqQ3hEZENwZGN0dlVTSnAifQ.3VcLZXKl7jWCzEY5NB_P5l92hu4moZw6cnh_u_taJMQ";

const sendLog = async (level, pkg, message) => {
    try {
        await axios.post('(http://20.207.122.201/evaluation-service/logs)', {
            stack: "backend",
            level: level,
            package: pkg,
            message: message
        }, {
            headers: {
                'Authorization': `Bearer ${ACCESS_TOKEN}`,
                'Content-Type': 'application/json'
            }
        });
    } catch (err) {
        
    }
};

module.exports = sendLog;
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/projects", (req, res) => {
    res.json([
       
        {
            title: "Sentiment-Based News Analysis System",
            description: "Machine learning based sentiment classification using Python and NLP."
        },
        {
            title: "IoT Gas Leakage Detection System",
            description: "ESP32 and MQ gas sensor based real-time gas detection system."
        },
        {
            title: "Hospital Management System",
            description: "System to manage patient records, appointments and billing."
        },
         {
            title: "Portfolio Website",
            description: "Full stack web project using HTML, CSS, JavaScript, Node.js and MongoDB."
         }
    ]);
});

app.listen(5000, () => console.log("Server running on port 5000"));
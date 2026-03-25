const axios = require('axios');
const fs = require('fs');

const testData = {
    age: 22,
    experience: 2,
    education: "B.Tech",
    department: "CSE",
    skills: "Python, Machine Learning",
    interests: "AI",
    score: 85
};

async function test() {
    let log = "";
    try {
        log += "Calling http://localhost:5173/api/ml/predict...\n";
        const response = await axios.post('http://localhost:5173/api/ml/predict', testData, { timeout: 30000 });
        log += "Response: " + JSON.stringify(response.data) + "\n";
    } catch (error) {
        log += "Error: " + (error.response ? JSON.stringify(error.response.data) : error.message) + "\n";
    }

    try {
        log += "\nCalling http://localhost:5173/api/ml/skills-map...\n";
        const response = await axios.get('http://localhost:5173/api/ml/skills-map');
        log += "Skills Map Success: " + (!!response.data.skill_map) + "\n";
    } catch (error) {
        log += "Error: " + (error.response ? JSON.stringify(error.response.data) : error.message) + "\n";
    }
    
    fs.writeFileSync('test_api_result.txt', log);
}

test().then(() => console.log("Log written to test_api_result.txt"));

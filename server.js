const express = require("express");
const fs = require("fs").promises;

const app = express();
const PORT = 3000;


//callback
app.get("/callback", (req, res) => {
    setTimeout(() => {
        try { 
            const data = {id: 1771143 , name: "Samuel" };
            res.json(data);
        } catch (error) {
            res.status(500).send("Callback error");
        }
    }, 1000);
});

//promise
function getDataPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ id: 1299222, name: "notSamuel" });
        }, 1000);
    });
}

app.get("/promise", (req, res) => {
    getDataPromise()
       .then(data => res.json(data))
       .catch(() => res.status(500).send("Promise Error"));
});

//async
async function getDataAsync() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ id: 11100222, name: "Leumas" });
        }, 1000);
    });
}

app.get("/async", async(req, res) => {
    try {
        const data = await getDataAsync();
        res.json(data);
    } catch (error) {
        res.status(500).send("Async/Await error");
    }
});

//fs.promises
app.get("/file", async (req, res) => {
    try {
        const content = await fs.readFile("data.txt", "utf-8");
        res.send(content);
    } catch (error) {
        res.status(500).send("File read error");
    }
});

//simulate delay
function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

app.get("/chain", async (req, res) => {
  try {
    const steps = [];

    await simulateDelay(500);
    steps.push("Login complete");

    await simulateDelay(500);
    steps.push("Fetched user data");

    await simulateDelay(500);
    steps.push("Rendered UI");

    res.json({ steps });
  } catch (error) {
    res.status(500).send("Chain error");
  }
});

//start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
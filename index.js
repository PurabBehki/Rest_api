const express = require('express');
const users = require('./MOCK_DATA.json');
const fs = require('fs');
const app = express();
const PORT = 8000;

app.use(express.urlencoded({ extended: false }));// plugin or middleware
app.get('/users', (req, res) => {
    const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul> 
    `;
    res.send(html);
});

//rest api
app.get('/api/users', (req, res) => {
    return res.json(users);
})
app.get("/api/users/:userid", (req, res) => {
    const userid = Number(req.params.userid);
    const user = users.find((user) => user.id === userid);
    return res.json(user);
});
app.post("/api/users", (req, res) => {
    const body = req.body;
    users.push({ ...body, id: users.length + 1 });
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, data) => {
        return res.json({ status: "success", id: users.length });
    });
});

app.patch("/api/users/:userid", (req, res) => {
    const userid = Number(req.params.userid);
    const updates = req.body;
    const user = users.find((user) => user.id === userid);
    if (!user) {
        return res.status(404).json({ error: "user not found" });
    }
    user.body = {
        ...user.body,
        ...updates
    }
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ error: "Write failed" });
        }
        return res.json({
            status: "success",
            user
        });
    })
});

app.delete("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const newUsers = users.filter((user) => user.id !== id);
    fs.writeFile(
        "./MOCK_DATA.json",
        JSON.stringify(newUsers),
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: "error"
                });
            }
            return res.json({
                status: "success"
            });
        }
    );
});

app.listen(PORT, () => console.log('server started'));
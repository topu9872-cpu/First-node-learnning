const express = require('express');
const app = express();
const port = process.env.PORT || 8000;
const cors = require('cors')

app.use(cors());
app.use(express.json())
const users = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
    { id: 3, name: "Charlie", email: "charlie@example.com" }
];

app.get('/users', (req, res) => {
    res.send(users)
})

app.post('/users', (req, res) => {
    console.log('data in the working', req.body)

const newUsers=req.body;
newUsers.id=users.length+1;
users.push(newUsers);


    res.send({ success: true, data:newUsers, message: 'users added Successfully' })
});


app.listen(port, () => {
    console.log(`server is running on port ${port}`)
});
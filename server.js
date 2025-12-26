const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let users = [];
let nextId = 1;

// 1. GET - Read All Users
app.get('/api/users', (req, res) => {
    res.json({
        success: true,
        message: 'Data users berhasil diambil',
        data: users
    });
});

// 2. POST - Create New User
app.post('/api/users', (req, res) => {
    const { name, email, age } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: 'Name dan email wajib diisi'
        });
    }

    const newUser = {
        id: nextId++,
        name,
        email,
        age: age || 0
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: 'User berhasil dibuat',
        data: newUser
    });
});

// 3. PUT - Update User
app.put('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email, age } = req.body;

    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User tidak ditemukan'
        });
    }

    users[userIndex] = {
        ...users[userIndex],
        name: name || users[userIndex].name,
        email: email || users[userIndex].email,
        age: age !== undefined ? age : users[userIndex].age
    };

    res.json({
        success: true,
        message: 'User berhasil diupdate',
        data: users[userIndex]
    });
});

// 4. DELETE - Delete User
app.delete('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User tidak ditemukan'
        });
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    res.json({
        success: true,
        message: 'User berhasil dihapus',
        data: deletedUser
    });
});

app.get('/', (req, res) => {
    res.send(`
    <h1>RESTful API - User Management</h1>
    <p>Server is running!</p>
    <h3>Available Endpoints:</h3>
    <ul>
      <li>GET /api/users - Get all users</li>
      <li>POST /api/users - Create new user</li>
      <li>PUT /api/users/:id - Update user</li>
      <li>DELETE /api/users/:id - Delete user</li>
    </ul>
    <p><a href="/index.html">Go to User Management UI</a></p>
  `);
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log(`API tersedia di http://localhost:${PORT}/api/users`);
    console.log(`UI tersedia di http://localhost:${PORT}/index.html`);
});

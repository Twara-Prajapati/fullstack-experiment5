let users = [];

// GET users
exports.getUsers = (req, res) => {
  try {
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE user
exports.createUser = (req, res) => {
  try {
    const user = req.body;
    users.push(user);
    res.status(201).json({ message: "User added", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
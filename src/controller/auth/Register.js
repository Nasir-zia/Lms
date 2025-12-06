import User from "../../model/user.schema.js";
import bcrypt from "bcrypt";

const register_user = async (req, res) => {
  try {
    const { username, lastname, email, password } = req.body;

    // Validate fields
    if (!username || !lastname || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check existing user
    const user_exits = await User.findOne({ email });
    if (user_exits) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user object
    const newUser = new User({
      username,
      lastname,
      email,
      password: hashedPassword,
      role: "user"
    });

    // Save user
    await newUser.save();

    // Response
    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error while registering user" });
  }
};

export default register_user;


import bcrypt from "bcryptjs";
import userData from "../model/userModel.js";
import loginData from "../model/login.js";
import Complaint from "../model/complaint.js";

// ✅ Create (Register) User
export const createUser = async (req, res) => {
  try {
    const {
      firstName,
      middleName,
      lastName,
      phone,
      email,
      password,
      address,
      pincode,
      state,
      district,
      city,
      latitude,
      longitude,
    } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !password || !address || !pincode) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    // Check duplicates
    const existingLogin = await loginData.findOne({ username: email });
    if (existingLogin) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const existingUser = await userData.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create login entry
    const login = await loginData.create({
      username: email,
      password: hashedPassword,
      role: "user",
    });

    // Create user entry
    const user = await userData.create({
      firstName,
      middleName,
      lastName,
      email,
      address,
      pincode,
      state,
      district,
      city,
      phone,
      latitude,
      longitude,
      commonKey: login._id,
    });

    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    console.error("❌ Error creating user:", error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get All Users
export const getUsers = async (req, res) => {
  try {
    const users = await userData.find().populate("commonKey", "username");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get User by ID
export const getUserById = async (req, res) => {
  try {
    const user = await userData.findById(req.params.id).populate("commonKey");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update User
export const updateUser = async (req, res) => {
  try {
    const user = await userData.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete User
export const deleteUser = async (req, res) => {
  try {
    const user = await userData.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Delete linked login record
    await loginData.findByIdAndDelete(user.commonKey);

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getUserByLoginId = async (req, res) => {
  console.log(req.params.id);
  
  try {
    const user = await userData.findOne({ commonKey: req.params.id }).populate("commonKey");
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.log(error);
    
    res.status(500).json({ message: error.message });
  }
};

// export const getComplaints = async (req,res)=>{
//   const{id} = req.params
//   try{
//     const complaints = await Complaint.find({userId:id}).populate("workerId bookingId")
//     console.log(complaints);
    
//   }
//   catch(e){
//     console.log(e);
    
//   }
// }

export const getComplaints = async (req, res) => {
  const { id } = req.params;

  try {
    const complaints = await Complaint.find({ userId: id })
      .populate("workerId", "name email phone image")      // populate worker
      .populate("bookingId", "date time status");    // populate booking

    return res.status(200).json({
      success: true,
      data: complaints,
    });

  } catch (e) {
    console.log(e);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch complaints",
    });
  }
};

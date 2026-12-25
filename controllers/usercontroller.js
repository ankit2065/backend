import { usermodel } from "../models/usermodal.schema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const createuser = async (req, res) => {
  try {
    const { firstName, lastName, phone, email, password } = req.body;

    const image = req.file.filename;
    if (!image)
      return res.status(400).json({
        message: "image is required",
      });

    if (!firstName || !lastName || !phone || !email || !password)
      return res.status(400).json({
        message: "all the fields are required",
      });

    const user = await usermodel.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "email is already register",
      });
    }
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const data = await usermodel.create({
      firstName,
      lastName,
      email,
      password: hashed,
      phone,
      image,
    });
    res.status(200).json({
      message: "user created successfully",
      data: data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server is unavailable",
    });
  }
};

export const getuser = async (req, res) => {
  try {
    const data = await usermodel.find();
    res.status(200).json({
      message: "fetch users sucessfully",
      user: data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server is unavailable",
    });
  }
};

export const getuserbyid = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await usermodel.findById(id);

    if (!data) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    res.status(200).json({
      message: "user fetched successfully",
      user: data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server is unavailable",
    });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await usermodel.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server is unavailable",
    });
  }
};
export const deleteuser = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await usermodel.findByIdAndDelete(id);
    res.status(200).json({
      message: "user deleted sucessfully",
      user: data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server is unavailable",
    });
  }
};
// aaja update yaha batw
export const edituser = async (req, res) => {
  try {
    const { id } = req.params;

    if (id !== req.user.id) {
      return res.status(403).json({
        message: "You cannot edit another user's profile",
      });
    }

    const { firstName, lastName, phone, email, password } = req.body;

    const updateData = {
      firstName,
      lastName,
      phone,
      email,
    };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    if (password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(password, salt);
    }

    const data = await usermodel
      .findByIdAndUpdate(id, updateData, {
        returnDocument: "after",
      })
      .select("-password");

    if (!data) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    res.status(200).json({
      message: "user updated successfully",
      user: data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server is unavailable",
    });
  }
};
export const logeed = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({
        message: "email or password required",
      });
    const user = await usermodel.findOne({ email });

    if (!user)
      return res.status(400).json({
        message: "doesnot exist user",
      });

    const comp = await bcrypt.compare(password, user.password);

    if (!comp)
      return res.status(400).json({
        message: "email or password is incorrect",
      });

    const payload = {
      id: user._id,
      firstName: user.firstName,
      email: user.email,
    };

    const token = await jwt.sign(payload, "ankit", {
      expiresIn: "1h",
    });

    res.cookie("token", token, {
      maxAge: 3600000,
      httpOnly: true, //NOT TO MODIFY ANY TOKEN SECURING THE TOKEN
    });

    res.status(200).json({
      message: "login successfull",
      token: token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server crashed",
    });
  }
};

export const profile = async (req, res) => {
  try {
    res.send({
      message: "i am from profile",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server crashed",
    });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
    });
    res.status(200).json({
      message: "you are logout",
    });
  } catch (error) {
    console.log(error);
  }
};
export const fetchme = async (req, res) => {
  try {
    const userdb = await usermodel.findById(req.user.id).select("-password"); // to desclose pass from the user

    if (!userdb) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User fetched successfully",
      user: userdb,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

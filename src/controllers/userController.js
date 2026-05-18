const User = require("../../src/models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Otp = require("../../src/models/otp.js");
const otpGenerator = require("otp-generator");
const sendEmail = require("../../src/utils/sendEmail.js");

// REGISTER
exports.createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        const userData = user.toObject();
        delete userData.password;

        res.status(201).json({
            message: "User registered successfully",
            data: userData
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// LOGIN
exports.loginUser = async (req,res)=>{
  try{
    const {email,password}=req.body;

    if(!email || !password){
      return res.status(400).json({
        success:false,
        message:"Email and Password are required"
      })
    }
                                                 
    const user = await User.findOne({email});

    if(!user){
      return res.status(400).json({
        success:false,
        message:"user not found"
      })
    }

    const isMatch =await bcrypt.compare(password,user.password)

    if(!isMatch){
      return res.status(400).json({
        success:false,
        message:"Invalid Password"
      })
    }

    if(user.token){
      try{
        jwt.verify(user.token,"secretkey");
        return res.status(200).json({
          success:true,
          message:"Login successful (existing token)",
          token:user.token,
          user
        });
      }catch(err){
        //
      }
    }
    
   
   const token = jwt.sign(
  { id: user._id.toString() },
  "secretkey",
  { expiresIn: "5h" }
);

user.token = token;
await user.save();




res.status(200).json({
  success: true,
  message: "Login successful",
  token,
  user,
});
  
  } catch(error){
    res.status(500).json({
      success:false,
      message:"Login error",
      error:error.message
    })
  } 
}

exports.logoutUser =async (req,res)=>{
    try{
      const userId = req.user.id;

      await User.findByIdAndUpdate(userId,{token:null});

      return res.status(200).json({
        success:true,
        message:"Logout successfull",
      });
    } 
    catch(error){
        return res.status(500).json({
          success:false,
          message:error.message
        });
    }
  }

  exports.forgotPassword = async(req,res)=>{
  try{
    const {email} = req.body;

    const user = await User.findOne({email});

    if(!user){
      return res.status(404).json({
        success:false,
        message:"User not found"
      });
    }

    if(!user.is_active || user.is_deleted){
      return res.status(400).json({
        success:false,
        message:"User is inactive or deleted"
      })
    }

    const otp = otpGenerator.generate(6,{
      digits:true,
      alphabets:false,
      upperCase:false,
      specialChars:false,
    });

    await Otp.create({
      userId:user._id,
      otp,
      expireAt: Date.now() + 5 * 60 * 1000,
    });

    await sendEmail(user.email,"Password reset Otp",otp);

    return res.status(200).json({
      success:true,
      message:"Otp sent successfully"
    })
  } catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    });
  } 
}

exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const otpRecord = await Otp.findOne({
      userId: user._id,
      otp
    });

    if (!otpRecord) {
      return res.status(400).json({
        message: "Invalid OTP"
      });
    }

    if (otpRecord.expireAt < Date.now()) {
      return res.status(400).json({
        message: "OTP expired"
      });
    }

    user.isOtpVerified = true;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "OTP verified"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email,newPassword,confirmPassword } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if(newPassword !== confirmPassword ){
      return res.status(400).json({
        message:"Passwords do not match"
      })
    }

    if(!user.isOtpVerified){
      return res.status(400).json({
        message:"OTP not verified"
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    user.isOtpVerified = false;  
    await user.save();

    await Otp.deleteMany({ userId: user._id });

    return res.status(200).json({

      success: true,
      message: "Password reset successful"
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.changePassword = async(req,res)=>{
  try{
    const  userId =req.user.id;
    const {oldPassword,newPassword,confirmPassword}=req.body;

    const user = await User.findById(userId);

    if(!user){
      return res.status(404).json({
        message:"user not found"
      })
    }
    console.log("TOKEN USER ID:", userId);
console.log("USER FROM DB:", user.email);
console.log("OLD INPUT:", oldPassword);
console.log("HASH IN DB:", user.password);

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    console.log("MATCH:", isMatch);

    if(!isMatch){
      return res.status(400).json({
        message:"Old password is incorrect"
      });
    }

    if(newPassword !== confirmPassword){
      return res.status(400).json({
        message:"new passwords do not match"
      })
    }

    const hashedPassword = await bcrypt.hash(newPassword,10);

    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({
      success:true,
      message:"Password changed successfully"
    })
  } catch(error){
    return res.status(500).json({
      message:error.message
    });
  }
}
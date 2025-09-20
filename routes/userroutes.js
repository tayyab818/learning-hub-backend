import { Router } from "express";
import { verifyjwt } from "../middleware/jwtverify.js";
import { 
  getCurrentUser, 
  resetPassword, 

  sendOtp,
  verifyOtp, 

  // ✅ fixed naming
} from "../controller/usercontroller.js";

const 
userrouter = Router();

// ✅ Protected route
userrouter.get("/getuserdetail", verifyjwt, getCurrentUser);

// ✅ OTP routes
userrouter.post("/getotp",sendOtp);
userrouter.post("/verifyotp", verifyOtp);

// ✅ Reset password
userrouter.post("/resetpassword", resetPassword);

export default userrouter;

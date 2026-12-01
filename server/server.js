const express = require("express");
const app = express();
const http = require("http");

const cors = require("cors");
const path = require("path");
const fs = require("fs");
const mongoose = require("mongoose");
const PORT = process.env.PORT || 5020;
//const multer = require("multer");
const functions = require("./functions");
const userfunctions = require("./userfunctions");
const challengeCollection = require("./models/challengeModel");
// const { challengeCollection: Challenge } = require("./models/newChallenge");
const Challenge = require("./models/newChallenge");
const clientCollection = require("./models/clients");
const commonfunctions = require("./commonfunctions");
const os = require("os");
const multer = require("multer");
const trendingRoutes = require("./routes/Trendingroute");
const challengeEntryModel = require("./models/challengeEntrySchema");
const studentImageDir = path.resolve(
  __dirname,
  "../assets/images/studentProfiles",
);
const setupRoutes = require("./routes");

// Create the folder automatically if it doesn't exist yet
if (!fs.existsSync(studentImageDir)) {
  fs.mkdirSync(studentImageDir, { recursive: true });
}

// Tell multer WHERE and with WHAT NAME to save each uploaded file
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, studentImageDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, "student-" + uniqueSuffix + path.extname(file.originalname));
  },
});

// Only allow image files
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
  allowedTypes.includes(file.mimetype)
    ? cb(null, true)
    : cb(new Error("Only .png, .jpg, .jpeg, .webp files are allowed"), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
});

// "image" must match formData.append("image", file) from your React frontend
const singleUpload = upload.single("image");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/***
 * socket

*/ //

const { Server } = require("socket.io");
const server = http.createServer(app);

var hostname = os.hostname();

var corsorigin = "";
if (hostname == "srv450604.hstgr.cloud") {
  corsorigin = "https://alfakidz.com";
}
if (hostname == "Amigoways") {
  corsorigin = "http://localhost:3000";
  //    corsorigin = 'http://localhost/instabuild';
}

const io = new Server(server, {
  wssEngine: ["ws", "wss"],
  transports: ["websocket", "polling"],
  allowEIO3: true,

  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  socket.on("join", (data) => {
    socket.join(data.token);
  });

  socket.on("sendmessage", (data) => {
    if (typeof data.messagetoken != "undefined") {
      socket.to(data.messagetoken).emit("receivemessage", data);
    }

    socket.to(data.token).emit("newmessagereceived", data);
  });

  socket.on("disconnect", () => {});

  socket.on("joinuser", (data) => {
    socket.join(data.token);
  });
  // socket.on("newmessage", (data) => {

  //  socket.to(data.token).emit("newmessagereceived", data);
  // });

  socket.on("newlike", (data) => {
    socket.to(data.token).emit("newlikereceived", data);
  });

  socket.on("newfollow", (data) => {
    socket.to(data.token).emit("newfollowreceived", data);
  });

  socket.on("newcomment", (data) => {
    socket.to(data.token).emit("newcommentreceived", data);
  });

  socket.on("newapproval", (data) => {
    socket.to(data.token).emit("newapprovalreceived", data);
  });

  socket.on("newrejection", (data) => {
    socket.to(data.token).emit("newrejectionreceived", data);
  });
});

// HANDLE ROUTES
app.use("/trending", trendingRoutes);

setupRoutes(app);

mongoose.connect("mongodb://127.0.0.1:27017/alfakidz");
app.listen(PORT, () => {
  console.log(`listening on ${PORT}`);
});

app.post("/check-site-status", async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "working",
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to login user",
    });
  }
});

app.post("/delete-old-invoices", async (req, res) => {
  try {
    const response = await userfunctions.deleteOldInvoices();

    res.status(200).json({
      success: true,
      message: "working",
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to login user",
    });
  }
});

app.post("/create-invoice", async (req, res) => {
  const response = await userfunctions.createInvoice();

  try {
    res.status(200).json({
      success: true,
      message: "working",
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to login user",
    });
  }
});

app.post("/register", async (req, res) => {
  const { name, username, email, password } = req.body;
  try {
    const response = await functions.loginUser(name, username, email, password);
    res.status(200).json({
      success: response.success,
      message: response.message,
      data: response.data,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to register user",
    });
  }
});
app.post("/login", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.loginUser(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
      data: response.data,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to login user",
    });
  }
});

app.post("/reset-password", async (req, res) => {
  const { postdata } = req.body;

  console.log("RESET PASSWORD REQUEST:", postdata);

  try {
    const response = await functions.resetPassword(postdata);

    console.log("RESET PASSWORD RESPONSE:", response);

    res.status(200).json({
      success: response?.success === true,
      message: response?.message || "Unable to reset password",
      data: response?.data || null,
    });
  } catch (error) {
    console.error("RESET PASSWORD ROUTE ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to reset password",
    });
  }
});

app.post("/verify-otp", async (req, res) => {
  const { postdata } = req.body;

  try {
    const response = await functions.verifyOTP(postdata);

    res.status(200).json({
      success: response.success,
      message: response.message,
      data: response.data,
    });
  } catch (error) {
    console.error("verify-otp error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to verify OTP",
    });
  }
});

app.post("/update-password", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updatePassword(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
      data: response.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update password",
    });
  }
});
app.post("/change-password", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.changePassword(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
});

app.post("/get-settings", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await functions.getSettings();
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});
const settingsUpload = functions.settingsimageUpload.fields([
  {
    name: "logo",
    maxCount: 1,
  },
  {
    name: "favicon",
    maxCount: 1,
  },
]);
app.post("/update-settings", settingsUpload, async (req, res) => {
  const postdata = req.body;
  let logoname = req.files.logo;
  if (typeof logoname !== "undefined") {
    let logo = logoname.map((obj) => {
      return obj.filename;
    });
    postdata.logo = logo[0];
  }
  let favicon = req.files.favicon;
  if (typeof favicon !== "undefined") {
    var faviconvalue = favicon.map((obj) => {
      return obj.filename;
    });
    postdata.favicon = faviconvalue[0];
  }
  try {
    const response = await functions.updateSettings(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
  /*Now do where ever you want to do*/
});
app.post("/update-smtp-settings", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateSmtpSettings(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
});
app.post("/update-seo-settings", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateSeoSettings(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
});
app.post("/update-footer-settings", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateFooterSettings(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
});
app.post("/update-ad-settings", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateAdSettings(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
});

app.post("/update-payment-settings", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updatePaymentSettings(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
});

app.post("/update-social-settings", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateSocialSettings(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update settings",
    });
  }
});
const profileUpload = functions.profileimageUpload.fields([
  {
    name: "profilepicture",
    maxCount: 1,
  },
]);
app.post("/update-profile", profileUpload, async (req, res) => {
  const postdata = req.body;
  let profilepicturevalues = req.files.profilepicture;
  if (typeof profilepicturevalues !== "undefined") {
    let profilepicture = profilepicturevalues.map((obj) => {
      return obj.filename;
    });
    postdata.profilepicture = profilepicture[0];
  }
  try {
    const response = await functions.updateProfile(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
  /*Now do where ever you want to do*/
});

app.post("/get-profile", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.getProfile(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
      data: response.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to reset password",
    });
  }
});
/*

app.post('/update-settings', async (req, res) => {

   const {postdata}=  req.body;
  

   try {
    const response = await functions.updateSettings(postdata);
       res.status(200).json({ success : response.success, message: response.message  });
   } catch (error) {
     
    res.status(500).json({ success :  false ,message: 'Failed to change password' });
  }



});
*/
app.post("/getusers", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getUsers(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
    count: response.count,
  });
});

app.post("/getuser", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getUsers(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
  });
});
app.post("/updateuser", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateUser(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update",
    });
  }
});
app.post("/deleteuser", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.deleteUser(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete",
    });
  }
});
app.post("/getroles", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getRoles(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
    count: response.count,
  });
});
app.post("/getrole", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getRoles(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
  });
});
app.post("/updaterole", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateRole(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update",
    });
  }
});
app.post("/deleterole", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.deleteRole(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete",
    });
  }
});
app.post("/getcms", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getCms(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
  });
});
app.post("/updatecms", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateCms(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update",
    });
  }
});
app.post("/getemailtemplates", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getEmailtemplates(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
  });
});

app.post("/getposts", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.getPosts(postdata);
    res.status(200).json({
      success: response.success,
      data: response.data,
      count: response.count,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update",
    });
  }
});

app.post("/update-post-status", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await userfunctions.updatePoststatus(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update",
    });
  }
});

app.post("/update-client-status", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await userfunctions.updateClientstatus(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update",
    });
  }
});

app.post("/updateemailtemplate", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateEmailtemplate(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update",
    });
  }
});
app.post("/getschools", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getSchools(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
    count: response.count,
  });
});
app.post("/getschool", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getSchools(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
  });
});
app.post("/updateschool", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateSchool(postdata);
    res.status(200).json({
      success: response.success,
      data: response.data,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update",
    });
  }
});
app.post("/deleteschool", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.deleteSchool(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete",
    });
  }
});

app.post("/addschool", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.addSchool(postdata);
    res.status(200).json({
      success: response.success,
      data: response.data,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add school",
    });
  }
});

// app.post("/getchallenges", async (req, res) => {
//   const { postdata } = req.body;
//   const response = await functions.getChallenges(postdata);
//   res.status(200).json({
//     success: response.success,
//     data: response.data,
//     count: response.count,
//   });
// });

app.post("/getchallenges", async (req, res) => {
  try {
    const postdata = req.body?.postdata ?? req.body ?? {};
    const response = await functions.getChallenges(postdata);

    return res.status(200).json({
      success: response?.success ?? false,
      data: response?.data ?? [],
      count: response?.count ?? 0,
      message: response?.message,
    });
  } catch (err) {
    console.error("POST /getchallenges error:", err);
    return res.status(500).json({
      success: false,
      data: [],
      count: 0,
      message: err.message,
    });
  }
});
app.post("/getchallenge", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getChallenges(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
  });
});
// app.post("/updatechallenge", async (req, res) => {
//   const { postdata } = req.body;
//   try {
//     const response = await functions.updateChallenge(postdata);
//     res.status(200).json({
//       success: response.success,
//       data: response.data,
//       message: response.message,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to update",
//     });
//   }
// });

app.post("/deletechallenge", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.deleteChallenge(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete",
    });
  }
});
app.post("/setcurrentchallenge", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.setCurrentChallenge(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete",
    });
  }
});

app.post("/update-challenge-winner", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateChallengewinner(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete",
    });
  }
});

app.post("/deletestream", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.deleteStream(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete",
    });
  }
});

app.post("/getsubjects", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getSubjects(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
    count: response.count,
  });
});
app.post("/getsubject", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getSubjects(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
  });
});
app.post("/updatesubject", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.updateSubject(postdata);
    res.status(200).json({
      success: response.success,
      data: response.data,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update",
    });
  }
});
app.post("/deletesubject", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await functions.deleteSubject(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete",
    });
  }
});
app.post("/dashboard", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getTableCounts(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
  });
});
app.post("/getclients", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getClients(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
    count: response.count,
  });
});

app.post("/getenquiries", async (req, res) => {
  const { postdata } = req.body;
  const response = await functions.getEnquiries(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
    count: response.count,
  });
});

app.post("/get-admin-notify-counts", async (req, res) => {
  const { postdata } = req.body;
  const response = await userfunctions.getAdminNotifycounts(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
    count: response.count,
  });
});

app.post("/get-admin-notifications", async (req, res) => {
  const { postdata } = req.body;
  const response = await userfunctions.getAdminnotifications(postdata);
  res.status(200).json({
    success: response.success,
    data: response.data,
    count: response.count,
  });
});

app.post("/update-admin-notifications", async (req, res) => {
  const { postdata } = req.body;
  const response = await userfunctions.updateadminNotificationViewed(postdata);
  res.status(200).json({
    success: response.success,
  });
});

app.post("/check-a-user", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await functions.checkAuser(postdata);

      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to register user",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/check-permissions", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await functions.checkPermissions(postdata);

      res.status(200).json({
        success: response.success,

        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to register user",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-entries-count", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await functions.getNewentriescount(postdata);

      res.status(200).json({
        success: response.success,

        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to register user",
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/update-entries-count", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await functions.updateNewentriescount(postdata);

      res.status(200).json({
        success: response.success,

        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to register user",
      });
    }
  } else {
    res.status(500).json({});
  }
});

/*******************Frontend**************************/

const checkHeaders = async (headers) => {
  return true;

  var checkheaders = JSON.parse(JSON.stringify(headers));
  host = checkheaders.host;
  origin = checkheaders.origin;
  if (
    origin == "http://localhost:3000" ||
    origin == "http://93.188.163.82:3000" ||
    origin == "http://localhost/instabuild"
  ) {
    return true;
  }
  return false;
};

app.post("/get-front-settings", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    // var checkheaders = JSON.parse((JSON.stringify(req.headers)))  ;

    const { postdata } = req.body;
    try {
      const response = await userfunctions.getFrontSettings();
      /*
            var firstjsonencode =     Buffer.from( JSON.stringify(response.data)  ).toString('base64') ;
            var secondjsonencode =     Buffer.from( firstjsonencode  ).toString('base64') ;
            constdecodedString = atob( secondjsonencode); // Decoded string  
            constdecodedStrings = atob( constdecodedString); // Decoded string  
            console.log(constdecodedStrings)*/
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/check-user", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.checkUser(postdata);

      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to register user",
      });
    }
  } else {
    res.status(500).json({});
  }
});

// app.post("/userregister", singleUpload, async (req, res) => {
//   console.log("postdata", req.body);
//   if (await checkHeaders(req.headers)) {
//     try {
//       // multipart/form-data sends flat fields, NOT nested under postdata
//       const postdata = {
//         email: req.body.email,
//         username: req.body.username,
//         name: req.body.name,
//         lastname: req.body.lastname,
//         mobile: req.body.mobile,
//         school: req.body.school,
//         standard: req.body.standard,
//         university: req.body.university,
//         password: req.body.password,
//         pincode: req.body.pincode,
//         usertype: req.body.usertype,
//         referred: req.body.referred || null,
//         profilepicture: req.file ? req.file.filename : "",
//         dob: req.body.dob || "",
//          subject: body.subject || "",
//       };

//       console.log("postdata", postdata);
//       const response = await userfunctions.registerUser(postdata);
//       res.status(200).json({
//         success: response.success,
//         message: response.message,
//         data: response.data,
//       });
//     } catch (error) {
//       console.error("REGISTER ROUTE ERROR:", error);
//       res.status(500).json({
//         error: "Failed to register user",
//       });
//     }
//   } else {
//     res.status(500).json({});
//   }
// });

app.post("/userregister", singleUpload, async (req, res) => {
  console.log("Incoming req.body:", req.body);

  if (await checkHeaders(req.headers)) {
    try {
      // 1. Handles both Students (flat fields) and Teachers (nested under req.body.postdata)
      let data = req.body;
      if (req.body.postdata) {
        data =
          typeof req.body.postdata === "string"
            ? JSON.parse(req.body.postdata)
            : req.body.postdata;
      }

      // 2. Clean and format the incoming fields
      const postdata = {
        email: data.email ? String(data.email).trim() : "",
        username:
          data.username || data.userName
            ? String(data.username || data.userName).trim()
            : "",
        name: data.name ? String(data.name).trim() : "",
        lastname: data.lastname ? String(data.lastname).trim() : "",
        mobile: data.mobile ? String(data.mobile).trim() : "",
        // Convert empty strings to null to avoid MongoDB ObjectId CastError
        school:
          data.school && String(data.school).trim()
            ? String(data.school).trim()
            : null,
        subject:
          data.subject && String(data.subject).trim()
            ? String(data.subject).trim()
            : null,
        standard: data.standard ? String(data.standard).trim() : "",
        university: data.university ? String(data.university).trim() : "",
        password: data.password || "",
        pincode: data.pincode ? String(data.pincode).trim() : "",
        usertype: data.usertype !== undefined ? Number(data.usertype) : 2,
        referred: data.referred || null,
        profilepicture: req.file
          ? req.file.filename
          : data.profilepicture || "",
        dob: data.dob || "",
      };

      console.log("Processed postdata:", postdata);

      // 3. Call registration function
      const response = await userfunctions.registerUser(postdata);

      return res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data || null,
      });
    } catch (error) {
      console.error("REGISTER ROUTE ERROR:", error);
      return res.status(500).json({
        success: false,
        error: error.message || "Failed to register user",
      });
    }
  } else {
    return res.status(500).json({ success: false, message: "Invalid headers" });
  }
});

app.post("/userlogin", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.loginUser(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        error: "Failed to login user",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-user-details", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    try {
      const { id } = req.body;

      const response = await userfunctions.getUserDetails(id);

      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      console.error("GET USER DETAILS ROUTE ERROR:", error);
      res.status(500).json({
        error: "Failed to fetch user details",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/user-forgot-password", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      console.log("FORGOT PASSWORD POSTDATA:", postdata);

      const response = await userfunctions.forgotPassword(postdata);

      console.log("FORGOT PASSWORD RESPONSE:", response);

      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      console.error("user-forgot-password ERROR:", error);

      res.status(500).json({
        success: false,
        message: error.message || "Failed to process forgot password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/user-verify-otp", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.verifyOtp(postdata);

      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      console.error("user-verify-otp:", error);

      res.status(500).json({
        success: false,
        message: "Failed to verify OTP",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/user-reset-password", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.resetPassword(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/user-update-password", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.updatePassword(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update password",
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/user-change-password", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.changePassword(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to change password",
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/getuseragreement", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.getUseragreement(postdata);
      res.status(200).json({
        data: response.data,
        success: response.success,
        message: response.message,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to get agreement",
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/updateuseragreement", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.updateUseragreement(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        count: response.count,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to upate agreement",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/getchallengesubmissionsauth", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await functions.getChallengesubmissionsAll(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        winner: response.winner,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-post", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await functions.getPostDetailInfo(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/get-user-profile", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getProfile(postdata);

      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      console.error("GET USER PROFILE ERROR:", error);

      res.status(500).json({
        success: false,
        message: "Failed to get user profile",
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/get-user-posts", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.getUserPosts(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/getfollowers", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.getFollowers(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to get",
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/getfollowings", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.getFollowings(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to get",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/update-stream", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.Updatestream(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/create-new-stream", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.createNewstream(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/check-stream", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.checkStream(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        count: response.count,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-stream", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getStreams(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        count: response.count,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/getstreams", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getStreams(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        count: response.count,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/getblog", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getBlog(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        count: response.count,
        data: response.data,
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/update-user-profile", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.updateuserProfile(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/update-user-notifications-settings", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.updateuserProfile(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/change-user-password", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.updateuserProfile(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

const userprofileUpload = userfunctions.userprofileimageUpload.fields([
  {
    name: "userprofilepicture",
    maxCount: 1,
  },
]);
app.post(
  "/update-user-profile-picture",
  userprofileUpload,
  async (req, res) => {
    if (await checkHeaders(req.headers)) {
      const postdata = req.body;
      let profilepicturevalues = req.files.userprofilepicture;
      if (typeof profilepicturevalues !== "undefined") {
        let userprofilepicture = profilepicturevalues.map((obj) => {
          return obj.filename;
        });
        postdata.userprofilepicture = userprofilepicture[0];
      }
      try {
        const response = await userfunctions.updateuserProfilePicture(postdata);
        res.status(200).json({
          success: response.success,
          message: response.message,
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: "Failed to update picture",
        });
      }
    } else {
      res.status(500).json({});
    }
  },
);

app.post("/get-show-profile", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getUserInfoByUsername(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-user-info", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getUserInfo(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

const challengeThumbnailUpload = userfunctions.challengeThumbnailupload.fields([
  {
    name: "thumbnail",
    maxCount: 1,
  },
]);

app.post(
  "/submit-challenge-post",
  challengeThumbnailUpload,
  async (req, res) => {
    if (await checkHeaders(req.headers)) {
      const postdata = req.body;
      let thumbnailvalues = req.files.thumbnail;
      if (typeof thumbnailvalues !== "undefined") {
        let thumbnail = thumbnailvalues.map((obj) => {
          return obj.filename;
        });
        postdata.thumbnail = thumbnail[0];
      }

      try {
        const response = await userfunctions.submitChallengepost(postdata);
        res.status(200).json({
          success: response.success,
          message: response.message,
          data: response.data,
          redirect: response.redirect,
        });
      } catch (error) {
        res.status(500).json({
          success: false,
        });
      }
    } else {
      res.status(500).json({});
    }
  },
);

const postThumbnailUpload = userfunctions.postThumbnailupload.fields([
  {
    name: "thumbnail",
    maxCount: 1,
  },
]);

app.post("/create-new-post", postThumbnailUpload, async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const postdata = req.body;
    let thumbnailvalues = req.files.thumbnail;
    if (typeof thumbnailvalues !== "undefined") {
      let thumbnail = thumbnailvalues.map((obj) => {
        return obj.filename;
      });
      postdata.thumbnail = thumbnail[0];
    }

    try {
      const response = await userfunctions.createNewpost(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

const adThumbnailupload = userfunctions.adThumbnailupload.fields([
  {
    name: "thumbnail",
    maxCount: 1,
  },
]);

app.post("/create-new-ad", adThumbnailupload, async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const postdata = req.body;
    let thumbnailvalues = req.files.thumbnail;
    if (typeof thumbnailvalues !== "undefined") {
      let thumbnail = thumbnailvalues.map((obj) => {
        return obj.filename;
      });
      postdata.thumbnail = thumbnail[0];
    }

    try {
      const response = await userfunctions.createNewad(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
        redirect: response.redirect,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/update-post", postThumbnailUpload, async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const postdata = req.body;
    let thumbnailvalues = req.files.thumbnail;
    if (typeof thumbnailvalues !== "undefined") {
      let thumbnail = thumbnailvalues.map((obj) => {
        return obj.filename;
      });
      postdata.thumbnail = thumbnail[0];
    }

    try {
      const response = await userfunctions.updatePost(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/check-order-status", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.checkOrderstatus(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

// app.post('/update-likes', async (req, res) => {
//     if (await checkHeaders(req.headers)) {

//         const { postdata } = req.body;

//         try {
//             const response = await userfunctions.updatepostLikes(postdata);
//             res.status(200).json({
//                 success: response.success,
//                 message: response.message,
//                 data: response.data
//             });
//         } catch (error) {

//             res.status(500).json({
//                 success: false
//             });
//         }
//     } else {
//         res.status(500).json({});
//     }
// })

app.post("/update-likes", async (req, res) => {
  try {
    const isAuthorized = await checkHeaders(req.headers);
    if (!isAuthorized) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // Handles both { postdata: { postId, userId } } and { postId, userId }
    const postdata = req.body.postdata || req.body;

    const response = await userfunctions.updatepostLikes(postdata);

    return res.status(200).json({
      success: response.success,
      message: response.message,
      data: {
        isLiked: response.isLiked,
        likesCount: response.likesCount,
      },
    });
  } catch (error) {
    console.error("Error in /update-likes:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
});
app.post("/check-likes", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.checkLikes(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-likes", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getLikes(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        count: response.count,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

// app.post("/get-saved", async (req, res) => {
//   if (await checkHeaders(req.headers)) {
//     const { postdata } = req.body;

//     try {
//       const response = await functions.getSaved(postdata);
//       res.status(200).json({
//         success: response.success,
//         message: response.message,
//         data: response.data,
//       });
//     } catch (error) {
//       res.status(500).json({
//         success: false,
//       });
//     }
//   } else {
//     res.status(500).json({});
//   }
// });

// app.post("/update-saves", async (req, res) => {
//   if (await checkHeaders(req.headers)) {
//     const { postdata } = req.body;

//     try {
//       const response = await userfunctions.updateSaves(postdata);
//       res.status(200).json({
//         success: response.success,
//         message: response.message,
//         data: response.data,
//       });
//     } catch (error) {
//       res.status(500).json({
//         success: false,
//       });
//     }
//   } else {
//     res.status(500).json({});
//   }
// });

app.post("/check-saves", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.checkSaves(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/remove-follower", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.removeFollower(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/update-follower", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.updateFollower(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/update-block", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.updateBlock(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/check-block", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.checkBlockExists(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/check-blockby", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.checkBlockbyExists(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/send-message", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.sendMessage(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-messages", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getMessages(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
        token: response.token,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/update-message-view", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.updateMessageViewed(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/update-noti-view", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.updateNotificationViewed(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-notifications", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getNotifications(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-suggestions", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getSuggestions(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-messages-users", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getMessagesUsers(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-m-counts", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getMessageNotifycounts(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        mcount: response.mcount,
        ncount: response.ncount,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

// app.post("/add-comments", async (req, res) => {
//   if (await checkHeaders(req.headers)) {
//     const { postdata } = req.body;

//     try {
//       const response = await userfunctions.addComment(postdata);
//       res.status(200).json({
//         success: response.success,
//         message: response.message,
//         data: response.data,
//       });
//     } catch (error) {
//       res.status(500).json({
//         success: false,
//       });
//     }
//   } else {
//     res.status(500).json({});
//   }
// });

app.post("/deletecomment", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await userfunctions.deleteComment(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete",
    });
  }
});

app.post("/create-inquiry", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.createEnquiries(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/check-message-request", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.checkMessagerequestExists(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
        type: response.type,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/send-message-request", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.sendMessagerequest(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
        type: response.type,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/accept-message-request", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.acceptMessagerequest(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
        type: response.type,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/search", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.searchData(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/getsearchhistory", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getsearchhistoryData(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/searchhistory", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.searchhistoryData(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/deletepost", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.deletePost(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-orders", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getOrders(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
        count: response.count,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-cms-data", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getCms(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/post-submit-vote", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.postSubmitvote(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});
app.post("/post-submit-guest-vote", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.postSubmitGuestvote(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/check-post-vote", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.checkChallengepostvote(postdata);
      res.status(200).json({
        success: response.success,
        showsubmitvote: response.showsubmitvote,
        showaskvote: response.showaskvote,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/ask-vote-request-message", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.askVoteRequestMessage(postdata);
      res.status(200).json({
        success: response.success,

        message: response.message,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/broadcast-vote-followers", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response =
        await userfunctions.broadcastVoteRequestMessage(postdata);
      res.status(200).json({
        success: response.success,

        message: response.message,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/getupcomingchallenges", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await functions.getUpcomingchallenges(postdata);
      res.status(200).json({
        success: response.success,
        data: response.data,
        message: response.message,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/getwinners", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await functions.getWinners(postdata);
      res.status(200).json({
        success: response.success,
        data: response.data,
        message: response.message,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/delete-user-profile", async (req, res) => {
  const { postdata } = req.body;
  try {
    const response = await userfunctions.deleteProfile(postdata);
    res.status(200).json({
      success: response.success,
      message: response.message,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete profile",
    });
  }
});

const challengeMediaUpload = upload.fields([{ name: "media", maxCount: 1 }]);

app.post("/create-challenge", challengeMediaUpload, async (req, res) => {
  try {
    if (await checkHeaders(req.headers)) {
      const challengeData = req.body;

      // Extract uploaded media filename
      if (req.files && req.files.media && req.files.media.length > 0) {
        challengeData.mediaUrl = req.files.media[0].filename;
      }

      const response = await userfunctions.createNewChallenge(challengeData);
      return res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } else {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized request" });
    }
  } catch (error) {
    console.error("Route /create-challenge error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.post("/createchallenge", async (req, res) => {
  try {
    const { type, title, description, prizeAmount, currency, userId } =
      req.body;

    // Validation
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    if (type === "prize" && (!prizeAmount || Number(prizeAmount) <= 0)) {
      return res.status(400).json({
        success: false,
        message: "Prize amount is mandatory for Prize Winning challenges",
      });
    }

    const newChallenge = new challengeCollection({
      type,
      title,
      description,
      prizeAmount: prizeAmount ? Number(prizeAmount) : 0,
      currency: currency || "INR",
      userId: userId || null,
      createddatetime: await commonfunctions.getCurrenttimeVal(),
    });

    await newChallenge.save();

    res.status(200).json({
      success: true,
      message: "Challenge created successfully!",
      data: newChallenge,
    });
  } catch (error) {
    console.error("CREATE CHALLENGE ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create challenge.",
      error: error.message,
    });
  }
});

// app.post("/challenge", async (req, res) => {
//   try {
//     const {
//       author,
//       title,
//       videoUrl,
//       description,
//       rules,
//       category,
//       difficulty,
//       duration,
//       participantLimit,
//       prizeType,
//       prizeAmount,
//       currency,
//       invitedFriends,
//     } = req.body;

//     if (!title || !description) {
//       return res.status(400).json({
//         success: false,
//         message: "Title and Description are required!",
//       });
//     }

//     const newChallenge = new Challenge({
//       userId: author || null,
//       title,
//       videoUrl: videoUrl || "",
//       description,
//       rules: rules || "",
//       category: category || "Robotics",
//       difficulty: difficulty || "Medium",
//       duration: duration || "7 Days",
//       participantLimit: participantLimit ? Number(participantLimit) : 50,
//       prizeType: prizeType || "None",
//       prizeAmount: prizeAmount ? Number(prizeAmount) : 0,
//       currency: currency || "INR",
//       friends: Array.isArray(invitedFriends) ? invitedFriends : [],
//       viewsCount: 0,
//       likesCount: 0,
//       commentsCount: 0,
//       savesCount: 0,
//       createddatetime: new Date(),
//     });

//     await newChallenge.save();

//     return res.status(200).json({
//       success: true,
//       message: "Challenge published successfully!",
//       data: newChallenge,
//     });
//   } catch (error) {
//     console.error("CHALLENGE ERROR:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// });

// app.get("/feed", async (req, res) => {
//   try {
//     const { type } = req.query;
//     let query = {};
//     let sort = { createddatetime: -1 };

//     switch (type) {
//       case "trending":
//         sort = { likesCount: -1, viewsCount: -1 };
//         break;
//       case "new":
//         sort = { createddatetime: -1 };
//         break;
//       case "skills":
//         query = {
//           category: { $in: ["Coding", "Robotics", "Science", "Chess"] },
//         };
//         break;
//       case "reels":
//         query = { videoUrl: { $ne: "" } };
//         break;
//       case "live":
//         query = { status: "live" };
//         break;
//       default:
//         break;
//     }

//     // 1. Fetch the 50 challenges
//     const feed = await Challenge.find(query).sort(sort).limit(50).lean();

//     if (!feed || feed.length === 0) {
//       return res.status(200).json({ success: true, data: [] });
//     }

//     // 2. Safely collect unique User IDs (support both ObjectId and string formats)
//     const rawUserIds = feed
//       .map((item) => item.userId || item.userid)
//       .filter(Boolean);

//     // Convert valid IDs to mongoose ObjectIds to avoid type mismatch
//     const objectIds = rawUserIds
//       .filter((id) => mongoose.Types.ObjectId.isValid(id))
//       .map((id) => new mongoose.Types.ObjectId(id));

//     // 3. Batch query clientCollection in ONE single call
//     const users = await clientCollection
//       .find({ _id: { $in: objectIds } })
//       .select("_id name lastname username profilepicture")
//       .lean();

//     // 4. Resolve image URLs using your commonfunctions in parallel
//     const userMap = {};
//     await Promise.all(
//       users.map(async (user) => {
//         let fullProfilePicUrl = "";

//         try {
//           fullProfilePicUrl = await commonfunctions.getImageExistsOrnot(
//             "user",
//             user.profilepicture || "",
//           );
//         } catch (imgErr) {
//           fullProfilePicUrl = "";
//         }

//         userMap[String(user._id)] = {
//           _id: user._id,
//           username: user.username || "",
//           name: `${user.name || ""} ${user.lastname || ""}`.trim(),
//           profilepicture: fullProfilePicUrl,
//         };
//       }),
//     );

//     // 5. Merge user profile info into every challenge item
//     const populatedFeed = feed.map((item) => {
//       const creatorId = String(item.userId || item.userid || "");
//       const creator = userMap[creatorId] || {
//         _id: creatorId,
//         username: "",
//         name: "",
//         profilepicture: "",
//       };

//       return {
//         ...item,
//         // Individual fields frontend expects:
//         userName: creator.username || creator.name,
//         profilepicture: creator.profilepicture,
//         // Full user object:
//         user: creator,
//       };
//     });

//     return res.status(200).json({
//       success: true,
//       data: populatedFeed,
//     });
//   } catch (error) {
//     console.error("FEED ERROR:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// });

// GET /challenges — active challenges for the DailyChallengeBanner

app.get("/challenges", async (req, res) => {
  try {
    const challengeCol = mongoose.connection.collection("challengecollections");
    const entryCol = mongoose.connection.collection("challenge_entries");

    // 1. Fetch all challenges
    const challenges = await challengeCol.find({}).sort({ _id: -1 }).toArray();

    // 2. Attach real participants for each challenge
    const enrichedChallenges = await Promise.all(
      challenges.map(async (ch) => {
        const chId = new mongoose.Types.ObjectId(ch._id);

        // Fetch real entries for this challenge
        const entries = await entryCol
          .find({ challengeId: chId, status: 1 })
          .sort({ _id: -1 })
          .toArray();

        // Extract unique participant user IDs (up to 3 for circular avatars)
        const participantUserIds = [];
        entries.forEach((e) => {
          if (
            e.userId &&
            !participantUserIds.some(
              (id) => id.toString() === e.userId.toString(),
            )
          ) {
            participantUserIds.push(new mongoose.Types.ObjectId(e.userId));
          }
        });

        // Fetch user profiles from clientCollection
        let users = [];
        if (participantUserIds.length > 0) {
          users = await clientCollection
            .find({ _id: { $in: participantUserIds.slice(0, 3) } })
            .select("name username profilepicture")
            .lean();
        }

        // Convert filenames to full URLs
        const participants = await Promise.all(
          users.map(async (u) => {
            const pic = u.profilepicture || u.avatar;
            const fullPic = await commonfunctions.getImageExistsOrnot(
              "user",
              pic,
            );
            return {
              _id: u._id.toString(),
              name: u.name || u.username || "Member",
              username: u.username || "",
              profilepicture: fullPic,
            };
          }),
        );

        return {
          ...ch,
          participants,
          participantsCount: entries.length,
        };
      }),
    );

    return res.status(200).json({
      success: true,
      data: enrichedChallenges,
    });
  } catch (error) {
    console.error("Error in GET /challenges:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

app.get("/feed", async (req, res) => {
  try {
    const { type, userId } = req.query; // 👈 1. Read userId from query
    let query = {};
    let sort = { createddatetime: -1 };

    switch (type) {
      case "trending":
        sort = { likesCount: -1, viewsCount: -1 };
        break;
      case "new":
        sort = { createddatetime: -1 };
        break;
      case "skills":
        query = {
          category: { $in: ["Coding", "Robotics", "Science", "Chess"] },
        };
        break;
      case "reels":
        query = { videoUrl: { $ne: "" } };
        break;
      case "live":
        query = { status: "live" };
        break;
      default:
        break;
    }

    // 1. Fetch challenges
    const Challenge =
      mongoose.models.challengeCollection ||
      mongoose.model("challengeCollection");
    const feed = await Challenge.find(query).sort(sort).limit(50).lean();

    if (!feed || feed.length === 0) {
      return res.status(200).json({ success: true, data: [] });
    }

    // 2. Safely collect unique User IDs
    const rawUserIds = feed
      .map((item) => item.userId || item.userid)
      .filter(Boolean);

    const objectIds = rawUserIds
      .filter((id) => mongoose.Types.ObjectId.isValid(id))
      .map((id) => new mongoose.Types.ObjectId(id));

    // 3. Batch query clientCollection in ONE call
    const clientCollection =
      mongoose.models.clients || mongoose.model("clients");
    const users = await clientCollection
      .find({ _id: { $in: objectIds } })
      .select("_id name lastname username profilepicture")
      .lean();

    // 4. Resolve image URLs in parallel
    const userMap = {};
    await Promise.all(
      users.map(async (user) => {
        let fullProfilePicUrl = "";
        try {
          fullProfilePicUrl = await commonfunctions.getImageExistsOrnot(
            "user",
            user.profilepicture || "",
          );
        } catch (imgErr) {
          fullProfilePicUrl = "";
        }

        userMap[String(user._id)] = {
          _id: user._id,
          username: user.username || "",
          name: `${user.name || ""} ${user.lastname || ""}`.trim(),
          profilepicture: fullProfilePicUrl,
          avatar: fullProfilePicUrl,
        };
      }),
    );

    // 5. 👈 Check Likes & Saves for logged-in user
    let likedIds = new Set();
    let savedIds = new Set();

    if (userId && feed.length > 0) {
      const LikeModel = mongoose.models.likes || mongoose.model("likes");
      const SaveModel =
        mongoose.models.savedlists || mongoose.model("savedlists");
      const challengeIds = feed.map((item) => item._id);

      const [userLikes, userSaves] = await Promise.all([
        LikeModel.find({
          userId: new mongoose.Types.ObjectId(userId),
          postId: { $in: challengeIds },
        }),
        SaveModel.find({
          userId: new mongoose.Types.ObjectId(userId),
          postId: { $in: challengeIds },
        }),
      ]);

      likedIds = new Set(userLikes.map((l) => l.postId.toString()));
      savedIds = new Set(userSaves.map((s) => s.postId.toString()));
    }

    // 6. Merge user profile info, isLiked, and isSaved into every challenge item
    const populatedFeed = feed.map((item) => {
      const creatorId = String(item.userId || item.userid || "");
      const creator = userMap[creatorId] || {
        _id: creatorId,
        username: "",
        name: "AlfaKidz Member",
        profilepicture: "",
        avatar: "",
      };

      return {
        ...item,
        // 👈 NEW: Added isLiked & isSaved
        isLiked: likedIds.has(item._id.toString()),
        isSaved: savedIds.has(item._id.toString()),
        // User details formatted so both item.user and item.userId work:
        userName: creator.username || creator.name,
        profilepicture: creator.profilepicture,
        user: creator,
        userId: creator,
      };
    });

    return res.status(200).json({
      success: true,
      data: populatedFeed,
    });
  } catch (error) {
    console.error("FEED ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

app.get("/challenges", async (req, res) => {
  try {
    const challenges = await Challenge.find({ status: { $ne: "closed" } })
      .sort({ createddatetime: -1 })
      .limit(20);
    return res.status(200).json({ success: true, data: challenges });
  } catch (error) {
    console.error("CHALLENGES ERROR:", error);
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
});

// 1. TOGGLE SAVE
app.post("/update-saves", async (req, res) => {
  try {
    const postdata = req.body.postdata || req.body;
    const response = await userfunctions.updateSaves(postdata);
    return res.status(200).json(response);
  } catch (error) {
    console.error("update-saves error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// 2. ADD COMMENT
app.post("/add-comments", async (req, res) => {
  try {
    const postdata = req.body.postdata || req.body;
    const response = await userfunctions.addComment(postdata);
    return res.status(200).json(response);
  } catch (error) {
    console.error("add-comments error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// 3. GET COMMENTS
app.get("/get-comments", async (req, res) => {
  try {
    const { postId } = req.query;
    const response = await userfunctions.getComments(postId);
    return res.status(200).json(response);
  } catch (error) {
    console.error("get-comments error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

app.post("/update-views", async (req, res) => {
  try {
    const postdata = req.body.postdata || req.body;
    const response = await userfunctions.updateViews(postdata);
    return res.status(200).json(response);
  } catch (error) {
    console.error("update-views error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

app.post("/get-discover-users", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;
    try {
      const response = await userfunctions.getDiscoverUsers(postdata);
      res.status(200).json({
        success: response.success,
        message: response.message,
        data: response.data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to fetch discover users",
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-saved", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getSaved(postdata);
      res.status(200).json({
        success: response.success,
        data: response.data,
      });
    } catch (error) {
      console.log("Error in /get-saved:", error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  } else {
    res.status(500).json({});
  }
});

app.post("/get-user-videos", async (req, res) => {
  if (await checkHeaders(req.headers)) {
    const { postdata } = req.body;

    try {
      const response = await userfunctions.getUserVideos(postdata);
      res.status(200).json({
        success: response.success,
        data: response.data,
      });
    } catch (error) {
      console.log("Error in /get-user-videos:", error);
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  } else {
    res.status(500).json({
      success: false,
      message: "Unauthorized header check failed",
    });
  }
});

app.post("/get-friends", async (req, res) => {
  try {
    const postdata = req.body.postdata || req.body;
    const response = await userfunctions.getFriends(postdata);
    return res.status(200).json(response);
  } catch (error) {
    console.error("get-friends error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// POST /join-challenge
// POST /join-challenge
app.post("/join-challenge", async (req, res) => {
  try {
    const postData = req.body.postdata || req.body;
    const { challengeId, userId, title, videoUrl, description } = postData;

    if (!challengeId || !userId || !title || !videoUrl) {
      return res.status(400).json({
        success: false,
        message: "challengeId, userId, title, and videoUrl are required",
      });
    }

    const chId = new mongoose.Types.ObjectId(challengeId);
    const uId = new mongoose.Types.ObjectId(userId);

    // 1. Insert into challenge_entries
    const entryCollection = mongoose.connection.collection("challenge_entries");

    const newEntry = {
      challengeId: chId,
      userId: uId,
      title,
      videoUrl,
      description: description || "",
      status: 1,
      createddatetime: new Date().toISOString(),
    };

    await entryCollection.insertOne(newEntry);

    // 2. Count actual entries for this challenge
    const totalCount = await entryCollection.countDocuments({
      challengeId: chId,
      status: 1,
    });

    // 3. 👈 UPDATE 'challengecollections' (This is your real collection in Compass!)
    const updateResult = await mongoose.connection
      .collection("challengecollections")
      .updateOne(
        { $or: [{ _id: chId }, { _id: challengeId }] },
        { $set: { participantsCount: totalCount } },
      );

    // Also update fallback collections if exists
    await mongoose.connection
      .collection("challenges")
      .updateOne({ _id: chId }, { $set: { participantsCount: totalCount } });
    await mongoose.connection
      .collection("challengesfroms")
      .updateOne({ _id: chId }, { $set: { participantsCount: totalCount } });

    console.log("Challenge updated in DB:", {
      challengeId,
      matched: updateResult.matchedCount,
      modified: updateResult.modifiedCount,
      newCount: totalCount,
    });

    return res.status(200).json({
      success: true,
      message: "Successfully joined challenge!",
      participantsCount: totalCount,
      data: newEntry,
    });
  } catch (error) {
    console.error("Join challenge error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});
// ─── Multer for Category Images ──────────────────────
const categoryImageDir = path.resolve(
  __dirname,
  "../assets/images/challengeCategories",
);
if (!fs.existsSync(categoryImageDir)) {
  fs.mkdirSync(categoryImageDir, { recursive: true });
}

const categoryStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, categoryImageDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `cat-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const categoryUpload = multer({
  storage: categoryStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  },
}).fields([{ name: "image", maxCount: 1 }]);

// ─── Challenge Category Routes ───────────────────────

// LIST
app.post("/getchallengecategories", async (req, res) => {
  try {
    const postdata = req.body.postdata || req.body;
    const response = await userfunctions.getChallengeCategories(postdata);
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// SINGLE
app.post("/getchallengecategory", async (req, res) => {
  try {
    const postdata = req.body.postdata || req.body;
    const response = await userfunctions.getChallengeCategory(postdata);
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// CREATE / UPDATE (multipart with image)
app.post("/updatechallengecategory", (req, res) => {
  categoryUpload(req, res, async (err) => {
    // multer errors (file too big, wrong type) return a clean message
    if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }

    try {
      let postdata = req.body.postdata || req.body;
      if (typeof postdata === "string") postdata = JSON.parse(postdata);
      postdata = { ...postdata };

      // attach the uploaded filename only when a new image was sent
      if (req.files?.image?.length > 0) {
        postdata.image = req.files.image[0].filename;
      }

      const response = await userfunctions.updateChallengeCategory(postdata);
      res.status(200).json(response);
    } catch (error) {
      console.error("UPDATE CATEGORY ERROR:", error);
      res.status(500).json({ success: false, message: error.message });
    }
  });
});

// DELETE
app.post("/deletechallengecategory", async (req, res) => {
  try {
    const postdata = req.body.postdata || req.body;
    const response = await userfunctions.deleteChallengeCategory(postdata);
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// REORDER
app.post("/reorderchallengecategories", async (req, res) => {
  try {
    const items =
      req.body.items ||
      req.body.postdata?.items ||
      (Array.isArray(req.body.postdata) ? req.body.postdata : []);
    const response = await userfunctions.reorderChallengeCategories(items);
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post("/gettrendingchallengecategories", async (req, res) => {
  try {
    const postdata = req.body.postdata || req.body;
    const response =
      await userfunctions.getTrendingChallengeCategories(postdata);
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

const challengeImageDir = path.resolve(
  __dirname,
  "../assets/images/challengeImages",
);
if (!fs.existsSync(challengeImageDir)) {
  fs.mkdirSync(challengeImageDir, { recursive: true });
}

const challengeUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, challengeImageDir),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      cb(
        null,
        `challenge-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`,
      );
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    file.mimetype.startsWith("image/")
      ? cb(null, true)
      : cb(new Error("Only image files are allowed")),
}).fields([{ name: "image", maxCount: 1 }]);

app.post("/updatechallenge", (req, res) => {
  challengeUpload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
    try {
      let postdata = req.body.postdata || req.body;
      if (typeof postdata === "string") postdata = JSON.parse(postdata);
      postdata = { ...postdata };

      if (req.files?.image?.length > 0) {
        postdata.image = req.files.image[0].filename;
      }

      const response = await functions.updateChallenge(postdata);
      res.status(200).json({
        success: response.success,
        data: response.data,
        message: response.message,
      });
    } catch (error) {
      console.error("UPDATE CHALLENGE ERROR:", error);
      res.status(500).json({ success: false, message: "Failed to update" });
    }
  });
});

app.post("/getagegroups", async (req, res) => {
  const postdata = req.body?.postdata ?? req.body ?? {};
  const response = await functions.getAgeGroups(postdata);
  return res.status(200).json(response);
});

app.post("/getchallengesbycategory", async (req, res) => {
  try {
    const postdata = req.body?.postdata ?? req.body ?? {};
    const response = await functions.getChallengesByCategory(postdata);
    return res.status(200).json({
      success: response?.success ?? false,
      data: response?.data ?? [],
      count: response?.count ?? 0,
      message: response?.message,
    });
  } catch (err) {
    console.error("POST /getchallengesbycategory error:", err);
    return res
      .status(500)
      .json({ success: false, data: [], count: 0, message: err.message });
  }
});

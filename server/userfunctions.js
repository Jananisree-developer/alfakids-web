const nodemailer = require("nodemailer");
const crypto = require("crypto");
const assert = require("assert");
const md5 = require("md5");
const multer = require("multer");
var path = require("path");
var request = require("request");
const axios = require("axios");
var sha256 = require("js-sha256");
const fs = require("fs");
const strtotime = require("strtotime");
const parsehtml = require("html-react-parser");
const https = require("https");
const ObjectId = require("mongodb").ObjectId;
const { getImageExistsOrnot } = require("./commonfunctions");
var os = require("os");
const pdf = require("html-pdf");
const commonfunctions = require("./commonfunctions");
const userCollection = require("./models/users");
const mongoose = require("mongoose");
var hostname = os.hostname();
if (hostname == "Amigoways") {
  var frontUrl = "http://localhost:3000/";
} else {
  var frontUrl = "https://www.alfakidz.com/";
}
/***Models****/
let clientCollection = require("./models/clients");
let agreementCollection = require("./models/agreements");
let settingsCollection = require("./models/settings");
let emailtemplateCollection = require("./models/emailtemplate");
let followerCollection = require("./models/followers");
let followingCollection = require("./models/followings");
let postCollection = require("./models/posts");
let likeCollection = require("./models/likes");
let saveCollection = require("./models/savedlists");
let enquiryCollection = require("./models/enquiries");
let streamCollection = require("./models/livestreams");
let commentCollection = require("./models/comments");
let follower_following = require("./models/followers_followings");
let messageCollection = require("./models/messages");
let conversationCollection = require("./models/conversations");
let notificationCollection = require("./models/notifications");
let blockedCollection = require("./models/blockedlists");
let orderCollection = require("./models/orders");
let refundCollection = require("./models/refunds");
let adminnotificationCollection = require("./models/adminnotifications");
let messagerequestsCollection = require("./models/messagerequests");
let searchhistoryCollection = require("./models/searchhistory");
let cmsCollection = require("./models/cms");
let challengesubmissionsCollection = require("./models/challengesubmissions");
let challengespostvotesCollection = require("./models/challengespostsvotes");
let schoolCollection = require("./models/school");
let subjectCollection = require("./models/subject");
let blogCollection = require("./models/blog");
let challengeCollection = require("./models/newChallenge");
let categoryCollection = require("./models/ChallengeCategory");
const UserStats = require("./models/userStats");
/***Models****/
/***Variables****/
let folderStorage = "assets/";
let logofolderStorage = `${folderStorage}images/`;
let profilefolderStorage = `${folderStorage}images/users/`;
let postfolderStorage = `${folderStorage}images/posts/`;
/***Variables****/
/**Date & Time**/
/*
const new_date = new Date()
const seconds = new_date.getSeconds()
const date = new_date.getDate()
const month = new_date.getMonth()+1
const year = new_date.getFullYear()
var dateIST = new Date(new_date.getTime() );
dateIST.setHours(dateIST.getHours() + 4); 
dateIST.setMinutes(dateIST.getMinutes() + 30);
 let createddatetime = strtotime(year + '-'+month+ '-'+date+ ' '+dateIST.getHours()+ ':'+dateIST.getMinutes()+ ':'+seconds);
*/
var current_date = new Date();
var currentyear = current_date.getFullYear();
var currentmonth =
  current_date.getMonth() + 1 < 10
    ? "0" + (current_date.getMonth() + 1)
    : current_date.getMonth() + 1;
var today =
  current_date.getDate() < 10
    ? "0" + current_date.getDate()
    : current_date.getDate();
var currenthours =
  current_date.getHours() < 10
    ? "0" + current_date.getHours()
    : current_date.getHours();
var currentminutes =
  current_date.getMinutes() < 10
    ? "0" + current_date.getMinutes()
    : current_date.getMinutes();
var createddatetime =
  currentyear +
  "-" +
  currentmonth +
  "-" +
  today +
  "T" +
  currenthours +
  ":" +
  currentminutes +
  ":00.000Z";
/****/
//Profile Storage
const profileStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, profilefolderStorage);
  },
  filename: function (req, file, cb) {
    var _extension = path.extname(file.originalname);
    var logofilePath = `${profilefolderStorage}${file.fieldname}${_extension}`;
    if (fs.existsSync(logofilePath)) {
      fs.unlinkSync(logofilePath);
    }
    var imagenamedyn =
      Date.now() + "-" + Math.floor(Math.random() * 100000000 + 1);
    cb(null, `${imagenamedyn}${_extension}`);
  },
});
const userprofileimageUpload = multer({
  storage: profileStorage,
});
const postStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, postfolderStorage);
  },
  filename: function (req, file, cb) {
    var _extension = path.extname(file.originalname);
    var logofilePath = `${postfolderStorage}${file.fieldname}${_extension}`;
    if (fs.existsSync(logofilePath)) {
      fs.unlinkSync(logofilePath);
    }
    var imagenamedyn =
      Date.now() + "-" + Math.floor(Math.random() * 100000000 + 1);
    cb(null, `${imagenamedyn}${_extension}`);
  },
});
const postThumbnailupload = multer({
  storage: postStorage,
});
const adThumbnailupload = multer({
  storage: postStorage,
});
const challengeThumbnailupload = multer({
  storage: postStorage,
});
//File Storage
const settingsAll = async function () {
  try {
    var result = settingsCollection
      .findOne()
      .then(async (data) => {
        return {
          data: data,
          success: true,
          message: "Data Fetched",
        };
      })
      .catch((err) => {
        return {
          data: user,
          success: false,
          message: "Something went wrong",
        };
      });
    global.smtpemail = result;
    return result;
  } catch (error) {
    return error;
  }
};
// const sendMail = async function (from, to, sub, emailBody, attachment = "") {
//   const smtpdata = await settingsAll();
//   var smtpConfigdata = smtpdata.data;
//   const transporter = nodemailer.createTransport({
//     host: smtpConfigdata.smtphost,
//     port: smtpConfigdata.smtpport,
//     secure: true,
//     auth: {
//       user: smtpConfigdata.smtpusername,
//       pass: smtpConfigdata.smtppassword,
//     },
//   });
//   if (attachment != "") {
//     var mailOption = {
//       from: `${from}`,
//       to: `${to}`,
//       subject: `${sub}`,
//       template: "template",
//       html: `${emailBody}`,
//       attachments: [
//         {
//           filename: attachment,
//           path: folderStorage + attachment,
//         },
//       ],
//     };
//   } else {
//     var mailOption = {
//       from: `${from}`,
//       to: `${to}`,
//       subject: `${sub}`,
//       template: "template",
//       html: `${emailBody}`,
//     };
//   }
//   transporter.sendMail(mailOption, (err, info) => {
//     if (err) {
//       return false;
//     } else {
//       return true;
//     }
//   });
// };

const sendMail = async function (from, to, sub, emailBody, attachment = "") {
  try {
    const smtpdata = await settingsAll();
    const smtpConfigdata = smtpdata.data;

    console.log("SMTP HOST:", smtpConfigdata.smtphost);
    console.log("SMTP PORT:", smtpConfigdata.smtpport);
    console.log("SMTP USER:", smtpConfigdata.smtpusername);

    const transporter = nodemailer.createTransport({
      host: smtpConfigdata.smtphost,
      port: Number(smtpConfigdata.smtpport),
      secure: Number(smtpConfigdata.smtpport) === 465,
      auth: {
        user: smtpConfigdata.smtpusername,
        pass: smtpConfigdata.smtppassword,
      },
    });

    const mailOption = {
      from: from,
      to: to,
      subject: sub,
      html: emailBody,
    };

    if (attachment !== "") {
      mailOption.attachments = [
        {
          filename: attachment,
          path: folderStorage + attachment,
        },
      ];
    }

    const info = await transporter.sendMail(mailOption);

    console.log("EMAIL SENT SUCCESSFULLY:", info.messageId);

    return true;
  } catch (error) {
    console.error("SEND MAIL ERROR:", error);

    return false;
  }
};

const getEmailtemplatebyname = async (param) => {
  let name = param;
  var result = await emailtemplateCollection
    .find({
      name: name,
    })
    .then(async (emailtemplate) => {
      return {
        data: emailtemplate,
        success: true,
        message: "Password reset link has been sent to your email",
      };
    })
    .catch((err) => {});
  return result;
};
const checkUser = async (postData) => {
  let checkrows = await clientCollection.find({
    $and: [
      {
        _id: postData.userid,
      },
      {
        status: 1,
      },
    ],
  });
  if (checkrows.length > 0) {
    return {
      success: true,
    };
  } else {
    return {
      success: false,
    };
  }
};
const randomcodegenerator = async () => {
  let result = "";
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < 5) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  let checkExistrows = await clientCollection.find({
    referralcode: result,
  });
  if (checkExistrows.length > 0) {
    await randomcodegenerator();
  } else {
    return result;
  }
};
const deleteOldInvoices = async () => {
  var path = require("path");
  fs.readdirSync(folderStorage).map((fileName) => {
    var ext = path.extname(folderStorage + fileName);
    if (ext == ".pdf") {
      // console.log(folderStorage+fileName)
      fs.unlinkSync(folderStorage + fileName);
    }
  });
};
const generatePDFfromHTML = async (htmlContent, outputPath) => {
  pdf.create(htmlContent).toFile(outputPath, (err, res) => {
    // if (err) return  ;
    //console.log('PDF generated successfully:', res);
  });
};
const createInvoice = async (postData) => {
  await commonfunctions.getRandomnumber();
  var orderid = postData.orderid;
  var sendemail = postData.sendmail;
  //var type=postData.type;
  var orderResult = await orderCollection.findOne({
    _id: orderid,
  });
  var userid = orderResult.userId;
  var date = await commonfunctions.convertTimeStampval(
    orderResult.createddatetime,
  );
  var invoiceno = orderResult.ordernumber;
  var userInfo = await getUserInfo({
    userid: userid,
    paymentfields: 1,
  });
  var postResult = await postCollection.findOne({
    _id: orderResult.postId,
  });
  var ordertype = "";
  if (
    typeof postResult.advertisement != "undefined" &&
    postResult.advertisement == 1
  ) {
    ordertype = "Advertisement";
  }
  if (typeof postResult.challenge != "undefined" && postResult.challenge == 1) {
    ordertype = "Challenge";
  }
  var amount = orderResult.price;
  var logoimage = await commonfunctions.getLogoImage();
  var sitesettings = await settingsCollection.findOne();
  var companyname = sitesettings.companyname;
  var email = sitesettings.email;
  var mobile = sitesettings.mobile;
  var address = sitesettings.address;
  var city = sitesettings.city;
  var state = sitesettings.state;
  var website = sitesettings.website;
  if (fs.existsSync(folderStorage + invoiceno + ".pdf")) {
    fs.unlinkSync(folderStorage + invoiceno + ".pdf");
  }
  generatePDFfromHTML(
    '<div style="padding:50px;"> <table width="100%" style=" padding: 10px;"> <tbody> <tr> <td valign="top" width="30%" align="left"> <div style="width:150px;max-width: 150px;"> <img class="" src="' +
      logoimage +
      '" style="max-width: 150px;"> </div> </td> <td valign="top" width="70%" align="right"> <table cellpadding="1"> <tbody> <tr> <td> <p class="invoice-header-title">' +
      companyname +
      " </p> </td> </tr> <tr> <td> <table> <tbody> <tr> <td> " +
      address +
      " </td> </tr> </tbody> </table> </td> </tr> <tr> <td> <table> <tbody> <tr> <td>" +
      email +
      " </td> </tr> </tbody> </table> </td> </tr> <tr> <td> <table> <tbody> <tr> <td> " +
      mobile +
      '</td> <td> </td> </tr> </tbody> </table> </td> </tr> </tbody> </table> </td> </tr> </tbody> </table> <style> h2{ color: #1b2336; font-family: Khula, sans-serif; letter-spacing: 0px; font-weight: 700; } .view-order-con .order-list-header { border-width: 0px 0px 1px 0px; } .order-list-header { background: #f9f9f9; border: 1px solid #e6e6e6; border-radius: 3px 3px 0px 0px; padding: 10px; overflow: hidden; width: 100%; font-weight: 700; } .margin_top_30 { margin-top: 30px; } .margin_bottom_30{ margin-bottom: 30px; } .right { float: right !important; } .table-view-order{ border-collapse: collapse; } .table-view-order tr, .table-view-order td , .table-view-order th { padding: 10px; } .dashboard_right{ width: 100%; } .full-width{ width: 100%; float: left; } .half-width{ width: 50%; float: left; } .float_right{ float: right; } .margin_left_50{ margin-left: 50%; } .margin_left_75{ margin-left: 75%; } .text-right{ text-align: right; } h1{ background: #000; color: #fff; font-size: 24px; text-align: center; padding: 10px 0px; } .invoice-header-title{ font-size: 20px; font-weight: bold; } .invoice-header{ margin-bottom: 30px; } .invoice-header p{ margin: 0 !important; } .bg-gray{ background: #ddd; } .border-bottom{ border-bottom: 1px solid #ddd; } .bg-yellow{ background: #3b055d; color:#fff; } </style> <div class="dashboard_right"> <div class="view-order-con" style="min-height:700px;height:700px"> <div class="full-width paddingzero"> </div> <div class="full-width paddingzero"> <table width="100%"> <tbody> <tr> <td width="50%"> <table width="100%" style=" padding: 10px;"> <tbody> <tr> <td> Billing to :</td> </tr> <tr> <td> <b> ' +
      userInfo.data.username +
      "</b> </td> </tr> <tr> <td>Phone : " +
      userInfo.data.mobile +
      ' </td> </tr> </tbody> </table> </td> <td width="50%" align="right"> <table width="100%" style=" padding: 10px;"> <tbody> <tr> <td> <p class="invoice-header-title">Invoice</p> </td> </tr> <tr> <td> Invoice No : ' +
      invoiceno +
      " </td> </tr> <tr> <td>Date : " +
      date +
      ' </td> </tr> </tbody> </table> </td> </tr> </tbody> </table> <div class="padding10 "> <div class="order-pro-details"> <table cellpadding="10" class="full-width margin_top_30 table-view-order" border="0" style="border: none !important" width="100%"> <thead> <tr> <th class="bg-yellow" width="50%" align="left"> Description </th> <th class="bg-yellow" width="50%" align="right"> Amount</th> </tr> </thead> <tbody> <tr> <td style="border-left: 1px solid #3b055d; border-bottom: 1px solid #3b055d; " width="50%" align="left">Submission of ' +
      ordertype +
      ' Post </td> <td width="50%" style="border-right: 1px solid #3b055d; border-bottom: 1px solid #3b055d; " align="right"> ' +
      amount +
      ' </td> </tr> <tr> <td class=" ">Subtotal</td> <td align="right">' +
      amount +
      '</td> </tr> <tr> <td class=" bg-yellow"><b>Grand Total</b></td> <td class=" bg-yellow" align="right"><b> ' +
      amount +
      '</b></td> </tr> </tbody> </table> </div> </div> </div> </div> <p style="text-align:center;"> This is a system generated invoice </p> </div> <table width="100%" cellpadding="5"> <tbody> <tr> <td width="30%" valign="top" align="left"> <table> <tbody> <tr> <td> </td> <td> ' +
      mobile +
      ' </td> </tr> </tbody> </table> </td> <td width="30%" align="center"> <table> <tbody> <tr> <td>' +
      email +
      ' </td> </tr> </tbody> </table> </td> <td width="30%" align="right"> <table> <tbody> <tr> <td>' +
      website +
      " </td> </tr> </tbody> </table> </td> </tr> </tbody> </table> </div>",
    folderStorage + invoiceno + ".pdf",
  );
  if (typeof sendemail != "undefined" && parseInt(sendemail) == parseInt(1)) {
    if (
      typeof userInfo.data.email != "undefined" &&
      userInfo.data.email != ""
    ) {
      await sendMail(
        email,
        userInfo.data.email,
        companyname + " - Order Confirmation - " + ordertype,
        "<p>Your Order has been successfully created.</p>",
        invoiceno + ".pdf",
      );
    }
  }
};

// const registerUser = async (postData) => {
//   // var referralcode = await randomcodegenerator();
//   let referralcode;
//   console.log("register", postData);

//   try {
//     referralcode = await randomcodegenerator();
//  let email = postData.email ? postData.email.trim() : "";
//     let mobile = postData.mobile ? postData.mobile.trim() : "";
//     // If username is missing, fallback to empty string so toLowerCase() NEVER crashes:
//     let username = postData.username ? postData.username.trim().toLowerCase() : "";

//     // Build query only for fields that exist:
//     let orConditions = [];
//     if (email) orConditions.push({ email: email });
//     if (mobile) orConditions.push({ mobile: mobile });
//     if (username) orConditions.push({ username: username });

//     let checkExistrows = orConditions.length > 0
//       ? await clientCollection.find({ $or: orConditions })
//       : [];

//     if (checkExistrows.length > 0) {
//       var checkExistemail = email ? await clientCollection.find({ email: email }) : [];
//       var checkExistmobile = mobile ? await clientCollection.find({ mobile: mobile }) : [];
//       var checkExistusername = username ? await clientCollection.find({ username: username }) : [];

//       var message = "";
//       if (checkExistusername.length > 0) {
//         message = "Username Already Exists";
//       } else if (checkExistmobile.length > 0) {
//         message = "Mobile Already Exists";
//       } else if (checkExistemail.length > 0) {
//         message = "Email Already Exists";
//       }

//       return {
//         success: false,
//         message: message,
//       };
//     } else {
//       let username = postData.username;
//       let name = postData.name;
//       let lastname = postData.lastname;
//       let school = postData.school;
//       let subject = postData.subject;
//       let standard = postData.standard;
//       let university = postData.university;
//       let pincode = postData.pincode;
//       let password = md5(postData.password);
//       let verified = 1;
//       let usertype = postData.usertype;

//       // Latitude and Longitude from Pincode
//       var geoapikey = "60873dc82f47446b9e18cf6883720bd6";
//       let config = {
//         method: "GET",
//         maxBodyLength: Infinity,
//         url:
//           "https://api.geoapify.com/v1/geocode/search?text=india," +
//           pincode +
//           "&format=json&apiKey=" +
//           geoapikey,
//       };

//       var latitude = "";
//       var longitude = "";

//       try {
//         var response = await axios.request(config);

//         if (typeof response.data.results[1] != "undefined") {
//           latitude = response.data.results[1].lat;
//           longitude = response.data.results[1].lon;
//         } else if (typeof response.data.results[0] != "undefined") {
//           latitude = response.data.results[0].lat;
//           longitude = response.data.results[0].lon;
//         }
//       } catch (geoError) {
//         console.log(
//           "GEO LOOKUP FAILED (continuing without lat/lng):",
//           geoError.message,
//         );
//         // don't let a geocoding failure block registration
//       }

//       const newclient = new clientCollection({
//         username: username.toLowerCase(),
//         name: name,
//         lastname: lastname,
//         email: email,
//         dob: postData.dob || "",
//         mobile: mobile,
//         school: school,
//         subject: subject,
//         standard: standard,
//         university: university,
//         pincode: pincode,
//         password: password,
//         verified: 1,
//         status: 1,
//         usertype: usertype,
//         referralcode: referralcode,
//         referredby: postData.referred,
//         latitude: latitude,
//         longitude: longitude,
//         profilepicture: postData.profilepicture || "",
//         createddatetime: await commonfunctions.getCurrenttimeVal(),
//       });

//       // IMPORTANT: await this so newclient._id is guaranteed to exist below
//       await newclient.save();

//       const newagreement = new agreementCollection({
//         userId: newclient._id,
//         postcontent: 0,
//         adultpostcontent: 0,
//         youtubepostcontent: 0,
//         afterpostcontent: 0,
//         advcontent: 0,
//         invitecontent: 0,
//         kidscontent: 0,
//       });
//       await newagreement.save();

//       if (newclient.usertype == 1) {
//         await commonfunctions.updateAdminnewentries("teachers");
//       }
//       if (newclient.usertype == 2) {
//         await commonfunctions.updateAdminnewentries("students");
//       }

//       return {
//         success: true,
//         message: "Registered successfully",
//         data: {
//           _id: newclient._id,
//           usertype: newclient.usertype,
//           username: newclient.username,
//         },
//       };
//     }
//   } catch (error) {
//     console.log("REGISTER USER ERROR:", error); // now logs the REAL error
//     return {
//       success: false,
//       message: error.message || "Registration failed due to a server error.",
//     };
//   }
// };
const registerUser = async (postData) => {
  console.log("Starting registerUser with:", postData);

  try {
    const referralcode = await randomcodegenerator();
    const email = postData.email ? postData.email.trim() : "";
    const mobile = postData.mobile ? postData.mobile.trim() : "";
    // Safe lowercase conversion (will NEVER crash on undefined)
    const username = postData.username
      ? postData.username.trim().toLowerCase()
      : "";

    // 1. Build check conditions only for values that exist
    const orConditions = [];
    if (email) orConditions.push({ email: email });
    if (mobile) orConditions.push({ mobile: mobile });
    if (username) orConditions.push({ username: username });

    if (orConditions.length > 0) {
      const checkExistrows = await clientCollection.find({ $or: orConditions });

      if (checkExistrows.length > 0) {
        let message = "Account already exists";
        const checkExistusername = username
          ? await clientCollection.find({ username: username })
          : [];
        const checkExistmobile = mobile
          ? await clientCollection.find({ mobile: mobile })
          : [];
        const checkExistemail = email
          ? await clientCollection.find({ email: email })
          : [];

        if (checkExistusername.length > 0) {
          message = "Username Already Exists";
        } else if (checkExistmobile.length > 0) {
          message = "Mobile Already Exists";
        } else if (checkExistemail.length > 0) {
          message = "Email Already Exists";
        }

        return {
          success: false,
          message: message,
        };
      }
    }

    // 2. Geocoding from Pincode
    let latitude = "";
    let longitude = "";
    const pincode = postData.pincode ? postData.pincode.trim() : "";

    if (pincode) {
      try {
        const geoapikey = "60873dc82f47446b9e18cf6883720bd6";
        const config = {
          method: "GET",
          maxBodyLength: Infinity,
          url: `https://api.geoapify.com/v1/geocode/search?text=india,${pincode}&format=json&apiKey=${geoapikey}`,
          timeout: 4000,
        };

        const response = await axios.request(config);
        if (
          response.data &&
          response.data.results &&
          response.data.results.length > 0
        ) {
          latitude = String(response.data.results[0].lat || "");
          longitude = String(response.data.results[0].lon || "");
        }
      } catch (geoError) {
        console.log(
          "GEO LOOKUP FAILED (continuing without lat/lng):",
          geoError.message,
        );
      }
    }

    // 3. Create New Client in MongoDB
    const newclient = new clientCollection({
      username: username,
      name: postData.name || "",
      lastname: postData.lastname || "",
      email: email,
      dob: postData.dob || "",
      mobile: mobile,
      // Pass valid ObjectId or null (prevents CastError on empty strings)
      school:
        postData.school && String(postData.school).trim()
          ? postData.school
          : null,
      subject:
        postData.subject && String(postData.subject).trim()
          ? postData.subject
          : null,
      standard: postData.standard || "",
      university: postData.university || "",
      pincode: pincode,
      password: md5(postData.password),
      verified: 1,
      status: 1,
      usertype: postData.usertype,
      referralcode: referralcode,
      referredby: postData.referred || null,
      latitude: latitude,
      longitude: longitude,
      profilepicture: postData.profilepicture || "",
      createddatetime: await commonfunctions.getCurrenttimeVal(),
    });

    await newclient.save();

    // 4. Agreement entry
    const newagreement = new agreementCollection({
      userId: newclient._id,
      postcontent: 0,
      adultpostcontent: 0,
      youtubepostcontent: 0,
      afterpostcontent: 0,
      advcontent: 0,
      invitecontent: 0,
      kidscontent: 0,
    });
    await newagreement.save();

    // 5. Update admin counters
    if (newclient.usertype == 1) {
      await commonfunctions.updateAdminnewentries("teachers");
    } else if (newclient.usertype == 2) {
      await commonfunctions.updateAdminnewentries("students");
    }

    return {
      success: true,
      message: "Registered successfully",
      data: {
        _id: newclient._id,
        usertype: newclient.usertype,
        username: newclient.username,
      },
    };
  } catch (error) {
    console.log("REGISTER USER ERROR:", error);
    return {
      success: false,
      message: error.message || "Registration failed due to a server error.",
    };
  }
};

const loginUser = async (postData) => {
  try {
    let clientname = postData.email;
    let clientpassword = md5(postData.password);
    var emailresult = await clientCollection.findOne({
      email: clientname,
    });
    var usernameresult = await clientCollection.findOne({
      username: clientname.toLowerCase(),
    });
    if (emailresult == null && usernameresult == null) {
      return {
        success: false,
        message: "Not registered",
      };
    }
    var result = await clientCollection
      .findOne({
        $and: [
          {
            $or: [
              {
                username: clientname.toLowerCase(),
              },
              {
                email: clientname,
              },
            ],
          },
          {
            password: clientpassword,
          },
        ],
      })
      .then(async (client) => {
        if (client != null) {
          if (client.verified != 1) {
            return {
              success: false,
              message: "User unverified",
            };
          } else if (client.status == 0) {
            return {
              success: false,
              message: "User Inactive. Contact Support.",
            };
          } else {
            //Latitude and Longitude from Pincode
            try {
              if (client.pincode != "") {
                if (
                  typeof client.latitude == "undefined" ||
                  client.latitude == ""
                ) {
                  let geoapikey = "60873dc82f47446b9e18cf6883720bd6";
                  let config = {
                    method: "GET",
                    maxBodyLength: Infinity,
                    url:
                      "https://api.geoapify.com/v1/geocode/search?text=india," +
                      client.pincode +
                      "&format=json&apiKey=" +
                      geoapikey,
                  };
                  var response = await axios
                    .request(config)
                    .then((response) => {
                      return response;
                    });
                  var latitude = "";
                  var longitude = "";
                  try {
                    if (typeof response.data.results[1] != "undefined") {
                      var latitude = response.data.results[1].lat;
                      var longitude = response.data.results[1].lon;
                    } else {
                      var latitude = response.data.results[0].lat;
                      var longitude = response.data.results[0].lon;
                    }
                  } catch (error) {}
                  await clientCollection.findOneAndUpdate(
                    {
                      _id: client._id,
                    },
                    {
                      $set: {
                        latitude: latitude,
                        longitude: longitude,
                      },
                    },
                  );
                }
              }
            } catch (error) {}
            //Latitude and Longitude from Pincode
            return {
              data: client,
              success: true,
              message: "Logged in successfully",
            };
          }
        } else {
          return {
            data: client,
            success: false,
            message: "Invalid credentials",
          };
        }
      })
      .catch((err) => {
        return {
          data: client,
          success: false,
          message: "Something went wrong",
        };
      });
    return result;
  } catch (error) {}
};

const getUserDetails = async (id) => {
  try {
    if (!id) {
      return {
        success: false,
        message: "User ID is required",
      };
    }

    const user = await clientCollection
      .findById(id)
      .select("-password")
      .populate({ path: "school", select: "name" })
      .populate({ path: "subject", select: "name" })
      .lean();

    if (!user) {
      return {
        success: false,
        message: "User not found",
      };
    }

    // CHANGED: Use "studentProfiles" to match the folder structure
    const imageUrl = await commonfunctions.getImageExistsOrnot(
      "studentProfiles",
      user.profilepicture,
    );

    return {
      success: true,
      data: {
        ...user,
        imageUrl,
      },
    };
  } catch (error) {
    console.error("Get User Details Error:", error);
    return {
      success: false,
      message: error.message,
    };
  }
};

// const forgotPassword = async (postData) => {
//     try {
//         const email = postData.email?.trim();

//         if (!email) {
//             return {
//                 success: false,
//                 message: "Email is required"
//             };
//         }

//         // IMPORTANT:
//         // Use clientCollection because your existing
//         // resetPassword() and changePassword() use clients.
//         const user = await clientCollection.findOne({
//             email: email
//         });

//         if (!user) {
//             return {
//                 success: false,
//                 message: "Email has not been registered"
//             };
//         }

//         // Generate 6 digit OTP
//         const otp = Math.floor(
//             100000 + Math.random() * 900000
//         ).toString();

//         // OTP valid for 10 minutes
//         const expiresAt = new Date(
//             Date.now() + 10 * 60 * 1000
//         );

//         await clientCollection.findOneAndUpdate(
//             { email: email },
//             {
//                 $set: {
//                     resetOtp: otp,
//                     resetOtpExpiresAt: expiresAt
//                 }
//             }
//         );

//         console.log("Generated OTP:", otp);

//         // TEMPORARY:
//         // First test that OTP is generated and saved.
//         // We will connect email sending after this works.

//         return {
//             success: true,
//             message: "OTP has been generated successfully"
//         };

//     } catch (error) {

//         console.error(
//             "forgotPassword error:",
//             error
//         );

//         return {
//             success: false,
//             message: "Something went wrong"
//         };
//     }
// };

const forgotPassword = async (postData) => {
  try {
    const email = postData.email?.trim();

    console.log("FORGOT PASSWORD EMAIL:", email);

    if (!email) {
      return {
        success: false,
        message: "Email is required",
      };
    }

    // Find user
    const user = await clientCollection.findOne({
      email: email,
    });

    if (!user) {
      console.log("User not found:", email);

      return {
        success: false,
        message: "Email has not been registered",
      };
    }

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    console.log("Generated OTP:", otp);

    // OTP expires after 10 minutes
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    // Save OTP
    await clientCollection.findOneAndUpdate(
      { email: email },
      {
        $set: {
          resetOtp: otp,
          resetOtpExpiresAt: expiresAt,
        },
      },
    );

    // Get SMTP/admin settings
    const settingsData = await settingsAll();
    const settingsDataValues = settingsData.data;

    const adminemail = settingsDataValues.email;
    const companyname = settingsDataValues.companyname;

    const emailBody = `
    <div>
        <h2>Password Reset OTP</h2>
        <p>Hello ${user.name || "User"},</p>
        <p>Your OTP for resetting your password is:</p>
        <h1>${otp}</h1>
        <p>This OTP is valid for 10 minutes.</p>
        <p>If you did not request a password reset, please ignore this email.</p>
        <p>Regards,<br>${companyname}</p>
    </div>
    `;

    await sendMail(
      adminemail,
      email,
      companyname + " - Password Reset OTP",
      emailBody,
    );

    // Send OTP email
    const mailSent = await sendMail(
      adminemail,
      email,
      companyname + " - Password Reset OTP",
      emailBody,
    );

    if (!mailSent) {
      return {
        success: false,
        message: "OTP generated but email could not be sent",
      };
    }

    console.log("OTP email sent successfully");

    return {
      success: true,
      message: "OTP has been sent to your email",
    };
  } catch (error) {
    console.error("forgotPassword error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

const resetPassword = async (postData) => {
  const settingsData = await settingsAll();
  var settingsDataValues = settingsData.data;
  var adminemail = settingsDataValues.email;
  var companyname = settingsDataValues.companyname;
  try {
    let emailid = postData.email;
    let token = md5(emailid);
    await clientCollection.findOneAndUpdate(
      {
        email: emailid,
      },
      {
        $set: {
          token: token,
        },
      },
    );
    var templateData = await getEmailtemplatebyname("forgot-password");
    var templateContent = templateData.data[0]["content"];
    var result = await clientCollection
      .find({
        email: emailid,
      })
      .then(async (user) => {
        if (user != null && user.length > 0) {
          var resetPasswordMessage = templateContent;
          resetPasswordMessage = resetPasswordMessage.replace(
            /__url__/g,
            postData.url + "reset-password/" + token,
          );
          resetPasswordMessage = resetPasswordMessage.replace(
            /__name__/g,
            user[0].name,
          );
          resetPasswordMessage = resetPasswordMessage.replace(
            /__email__/g,
            adminemail,
          );
          resetPasswordMessage = resetPasswordMessage.replace(
            /__company_name__/g,
            companyname,
          );
          sendMail(
            adminemail,
            emailid,
            companyname + " - Reset Password",
            resetPasswordMessage,
          );
          return {
            success: true,
            message: "Password reset link has been sent to your email",
          };
        } else {
          return {
            success: false,
            message: "Email has not been registered",
          };
        }
      })
      .catch((err) => {
        return {
          success: false,
          message: "Something went wrong",
        };
      });
    return result;
  } catch (error) {}
};

const updatePassword = async (postData) => {
  try {
    const token = postData.token;
    const password = postData.password;

    if (!token || !password) {
      return {
        success: false,
        message: "Token and password are required",
      };
    }

    const user = await userCollection.findOne({
      resetToken: token,
    });

    if (!user) {
      return {
        success: false,
        message: "The reset session is invalid or expired",
      };
    }

    await userCollection.findOneAndUpdate(
      {
        resetToken: token,
      },
      {
        $set: {
          password: password,
          resetToken: "",
          resetOtp: "",
          resetOtpExpiresAt: null,
        },
      },
    );

    return {
      success: true,
      message: "Password updated successfully",
    };
  } catch (error) {
    console.error("updatePassword error:", error);

    return {
      success: false,
      message: "Failed to update password",
    };
  }
};

const changePassword = async (postData) => {
  let _id = postData.userid;
  let currentpassword = md5(postData.currentpassword);
  let newpassword = md5(postData.newpassword);
  let currentPasswordOk = await clientCollection
    .find({
      $and: [
        {
          _id: _id,
        },
        {
          password: currentpassword,
        },
      ],
    })
    .then(async (user) => {
      if (user != null && user.length > 0) {
        return {
          success: true,
        };
      } else {
        return {
          success: false,
          message: "Password wrong",
        };
      }
    });
  if (currentPasswordOk.success) {
    await clientCollection.findOneAndUpdate(
      {
        _id: _id,
      },
      {
        $set: {
          password: newpassword,
        },
      },
    );
    return {
      success: true,
      message: "Updated successfully",
    };
  } else {
    return currentPasswordOk;
  }
};
const removeFollower = async (postData) => {
  var result = await clientCollection.findOne(
    { username: postData.myfollower },
    {
      _id: 1,
    },
  );
  var myfollowerid = result._id;
  var currentuser = postData.currentuser;
  await follower_following.deleteMany({
    $and: [
      {
        userId: currentuser,
      },
      {
        followers: myfollowerid,
      },
    ],
  });
  return {
    success: true,
    message: "Updated successfully",
  };
};
const updateFollower = async (postData) => {
  var result = await clientCollection.findOne(
    { username: postData.following },
    {
      _id: 1,
    },
  );
  var currentuser = postData.follower;
  var clickeduser = result._id;
  var result = await follower_following.find({
    $and: [
      {
        userId: clickeduser,
      },
      {
        followers: currentuser,
      },
    ],
  });
  if (parseInt(result.length) > parseInt(0)) {
    await follower_following.deleteMany({
      $and: [
        {
          userId: clickeduser,
        },
        {
          followers: currentuser,
        },
      ],
    });
  } else {
    const newfollowers_followings = new follower_following({
      userId: clickeduser,
      followers: currentuser,
    });
    newfollowers_followings.save();
    await notifyUser({
      notifytype: 2,
      notifytouserid: clickeduser,
      notifyfromuserid: currentuser,
    });
  }
  /*
      var result = await clientCollection.findOne({username:postData.following}, {
                _id:1
            });
      //To update followings for current session user
var followingdataExists = await followingCollection.findOne({ userId: currentuser})
         if(followingdataExists != null){
try{
            var followingdata = JSON.parse(followingdataExists.followings)   
            var followingdatalength=    Object.keys(followingdata).length ;
            var  clickeduserdata=[];
            for(var update=0;update<followingdatalength;update++){
            clickeduserdata[update]=followingdata[update]
            }
            clickeduserdata[update]= clickeduser.toString();
  var uniqueclickeduserdata = [...new Set(clickeduserdata)];
            var toupdateclickeduserdata = Object.assign({},  uniqueclickeduserdata);
            console.log(toupdateclickeduserdata)
             await followingCollection.findOneAndUpdate({
                        userId: currentuser
                    }, {
                        $set: {
                            followings: JSON.stringify(toupdateclickeduserdata)  
                        },
                    });
         }catch(error){
         }
        }else{
                var  clickeduserdata =[ clickeduser.toString() ];
                clickeduserdata = Object.assign({},  clickeduserdata);
               const newfollowings = new followingCollection({
                  userId: currentuser,
             followings: JSON.stringify(clickeduserdata) 
            });
            newfollowings.save();
        }
      //To update followers for clicked user profile
      var followerdataExists = await followerCollection.findOne({ userId: clickeduser})
        if(followerdataExists != null){
           await followerCollection.findOneAndUpdate({
                userId: clickeduser
            }, {
                $set: {
                    followers: JSON.stringify(currentuser) 
                },
            });
         }else{
              const newfollowers= new followerCollection({
                  userId: clickeduser,
             followers:  JSON.stringify(currentuser) 
            });
            newfollowers.save();
        }
*/
  return {
    success: true,
    message: "Followed successfully",
  };
};
const getFollowers = async (postData) => {
  var userid = postData.userid;
  if (postData.getfollowers == 1 && typeof postData.username != "undefined") {
    var result = await clientCollection.findOne(
      { username: postData.username },
      { _id: 1 },
    );
    userid = result._id;
  }
  var followers = await follower_following.find({ userId: userid });
  var returndata = followers;
  var returnData = [];
  for (let key = 0; key < parseInt(followers.length); key++) {
    var username = "";
    if (typeof returndata[key]["followers"] != "undefined") {
      var userInfo = await getUserInfo({
        userid: returndata[key]["followers"],
      });
      username = userInfo.data.username;
    }
    var data = {
      username: username,
      profilepicture: await commonfunctions.getImageExistsOrnot(
        "user",
        userInfo.data.profilepicture,
      ),
    };
    returnData.push(data);
  }
  /*
    let userid = postData.userid;
    var result = await followerCollection.findOne({
            $and: [{
                userId: userid
            }],
        })
        .then(async (client) => {
            if (client != null) {
                return {
                    data: client,
                    success: true,
                    message: 'Login successful'
                }
            } else {
                return {
                    data: client,
                    success: false,
                    message: 'No data'
                };
            }
        })
        .catch((err) => {
            return {
                success: false,
                message: 'No data'
            };
        });*/
  return { success: true, count: followers.length, data: returnData };
};
const getFollowings = async (postData) => {
  var userid = postData.userid;
  if (postData.getfollowings == 1 && typeof postData.username != "undefined") {
    var result = await clientCollection.findOne(
      { username: postData.username },
      { _id: 1 },
    );
    userid = result._id;
  }
  var followings = await follower_following.find({ followers: userid });
  var returndata = followings;
  var returnData = [];
  for (let key = 0; key < parseInt(followings.length); key++) {
    var username = "";
    if (typeof returndata[key]["userId"] != "undefined") {
      var userInfo = await getUserInfo({
        userid: returndata[key]["userId"],
      });
      username = userInfo.data.username;
    }
    var data = {
      username: username,
      profilepicture: await commonfunctions.getImageExistsOrnot(
        "user",
        userInfo.data.profilepicture,
      ),
    };
    returnData.push(data);
  }
  /*
    let userid = postData.userid;
    var result = await followingCollection.findOne({
            $and: [{
                userId: userid
            }],
        })
        .then(async (client) => {
            if (client != null) {
                return {
                    data: client,
                    success: true,
                    message: 'Login successful'
                }
            } else {
                return {
                    data: client,
                    success: false,
                    message: 'No data'
                };
            }
        })
        .catch((err) => {
            return {
                data: client,
                success: false,
                message: 'No data'
            };
        });*/
  return { success: true, count: followings.length, data: returnData };
};
const updateuserProfile = async (postData) => {
  let userid = postData.userid;
  let notifysettings = postData.notifysettings;
  let changepassword = postData.changepassword;
  if (
    typeof notifysettings != "undefined" &&
    parseInt(notifysettings) == parseInt(1)
  ) {
    await clientCollection.findOneAndUpdate(
      {
        _id: userid,
      },
      {
        $set: {
          notifylikes: postData.notifylikes,
          notifycomments: postData.notifycomments,
          notifyfollows: postData.notifyfollows,
        },
      },
    );
  } else if (
    typeof changepassword != "undefined" &&
    parseInt(changepassword) == parseInt(1)
  ) {
    var checkOldpassword = await clientCollection.findOne({
      $and: [
        {
          _id: userid,
        },
        {
          password: md5(postData.oldpassword),
        },
      ],
    });
    if (checkOldpassword == null) {
      return {
        success: false,
        message: "Wrong Password",
      };
    }
    await clientCollection.findOneAndUpdate(
      {
        _id: userid,
      },
      {
        $set: {
          password: md5(postData.password),
        },
      },
    );
  } else {
    if (typeof postData.mobile != "undefined" && postData.mobile != "") {
      await clientCollection.findOneAndUpdate(
        {
          _id: userid,
        },
        {
          $set: {
            mobile: postData.mobile,
          },
        },
      );
    }
    let geoapikey = "60873dc82f47446b9e18cf6883720bd6";
    let config = {
      method: "GET",
      maxBodyLength: Infinity,
      url:
        "https://api.geoapify.com/v1/geocode/search?text=india," +
        postData.pincode +
        "&format=json&apiKey=" +
        geoapikey,
    };
    var response = await axios.request(config).then((response) => {
      return response;
    });
    var latitude = "";
    var longitude = "";
    try {
      if (typeof response.data.results[1] != "undefined") {
        var latitude = response.data.results[1].lat;
        var longitude = response.data.results[1].lon;
      } else {
        var latitude = response.data.results[0].lat;
        var longitude = response.data.results[0].lon;
      }
    } catch (error) {}
    await clientCollection.findOneAndUpdate(
      {
        _id: userid,
      },
      {
        $set: {
          name: postData.name,
          lastname: postData.lastname,
          school: postData.school,
          subject: postData.subject,
          standard: postData.standard,
          university: postData.university,
          pincode: postData.pincode,
          latitude: latitude,
          longitude: longitude,
        },
      },
    );
  }
  return {
    success: true,
    message: "Updated successfully",
  };
};
const updateuserProfilePicture = async (postData) => {
  let userid = postData.userid;
  let userprofilepicture = postData.userprofilepicture;
  await clientCollection.findOneAndUpdate(
    {
      _id: userid,
    },
    {
      $set: {
        profilepicture: userprofilepicture,
      },
    },
  );
  return {
    success: true,
    message: "Updated successfully",
  };
};
const getCms = async (postData) => {
  let cmsurl = postData.cmsurl;
  var data = await cmsCollection.findOne({
    url: cmsurl,
  });
  return {
    success: true,
    data: data,
  };
};
const getUserPosts = async (postData) => {
  var userid = postData.userid;
  if (postData.username != "" && typeof postData.username != "undefined") {
    var result = await clientCollection.findOne(
      { username: postData.username },
      {
        _id: 1,
      },
    );
    userid = result._id;
  }
  if (postData.status == "any") {
    var sort = { createddatetime: -1 };
    var posts = await postCollection
      .find(
        {
          $and: [
            {
              userId: userid,
            },
            {
              status: {
                $ne: 2,
              },
            },
          ],
        },
        { userId: 0 },
      )
      .sort(sort);
  } else {
    var posts = await postCollection.find(
      {
        $and: [
          {
            userId: userid,
          },
          {
            status: 1,
          },
        ],
      },
      { userId: 0 },
    );
  }
  var returnData = [];
  var returndata = posts;
  for (let key = 0; key < parseInt(returndata.length); key++) {
    var data = {
      _id: returndata[key]["_id"],
      topic: returndata[key]["topic"],
      caption: returndata[key]["caption"],
      status: returndata[key]["status"],
      thumbnail: await commonfunctions.getImageExistsOrnot(
        "post",
        returndata[key]["thumbnail"],
      ),
      youtubeurllink: returndata[key]["youtubeurllink"],
      createddatetime: returndata[key]["createddatetime"],
      advertisement: returndata[key]["advertisement"],
      challenge: returndata[key]["challenge"],
    };
    returnData.push(data);
  }
  return {
    data: returnData,
    success: true,
  };
};

const getProfile = async (postData) => {
  // -----------------------------------------
  // 1. Validate User ID
  // -----------------------------------------

  console.log("post data", postData);

  if (
    !postData ||
    typeof postData.userid === "undefined" ||
    postData.userid === "" ||
    postData.userid === null
  ) {
    return {
      success: false,
      message: "User ID is required",
    };
  }

  try {
    // -----------------------------------------
    // 2. Get User
    // -----------------------------------------
    const result = await clientCollection.findOne({
      _id: postData.userid,
    });

    if (!result) {
      return {
        success: false,
        message: "User not found",
      };
    }

    // -----------------------------------------
    // 3. Followers
    // -----------------------------------------
    const getfollowers = await getFollowers({
      userid: postData.userid,
    });

    // -----------------------------------------
    // 4. Following
    // -----------------------------------------
    const getfollowings = await getFollowings({
      userid: postData.userid,
    });

    // -----------------------------------------
    // 5. Friends
    // -----------------------------------------
    const friendsCount = await follower_following.countDocuments({
      $or: [
        {
          userId: postData.userid,
        },
        {
          followers: postData.userid,
        },
      ],
    });

    // -----------------------------------------
    // 6. Post / Reel Count
    // -----------------------------------------
    const postsCount = await postCollection.countDocuments({
      userId: postData.userid,
      status: 1,
    });

    // -----------------------------------------
    // 7. School
    // -----------------------------------------
    let schoolname = "";

    if (result.school) {
      const schooldata = await schoolCollection.findOne({
        _id: result.school,
      });

      if (schooldata) {
        schoolname = schooldata.name || "";
      }
    }

    // -----------------------------------------
    // 8. Subject
    // -----------------------------------------
    let subjectname = "";

    if (result.subject) {
      const subjectdata = await subjectCollection.findOne({
        _id: result.subject,
      });

      if (subjectdata) {
        subjectname = subjectdata.name || "";
      }
    }

    // -----------------------------------------
    // 9. Standard
    // -----------------------------------------
    let standardname = "";

    const standarddata = new Map([
      ["1", "1st"],
      ["2", "2nd"],
      ["3", "3rd"],
      ["4", "4th"],
      ["5", "5th"],
      ["6", "6th"],
      ["7", "7th"],
      ["8", "8th"],
      ["9", "9th"],
      ["10", "10th"],
      ["11", "11th"],
      ["12", "12th"],
    ]);

    if (result.standard) {
      standardname = standarddata.get(String(result.standard)) || "";
    }

    // -----------------------------------------
    // 10. Profile Picture
    // -----------------------------------------
    const profilePicture = await commonfunctions.getImageExistsOrnot(
      "user",
      result.profilepicture,
    );

    // -----------------------------------------
    // 11. Get User Stats
    // -----------------------------------------
    let userStats = await UserStats.findOne({
      userId: result._id,
    });

    // -----------------------------------------
    // 12. Create User Stats if not exists
    // -----------------------------------------
    if (!userStats) {
      userStats = await UserStats.create({
        userId: result._id,

        level: 1,
        xp: 0,
        points: 0,

        viewsCount: 0,
        currentStreak: 0,

        challengesWon: 0,
        badgesCount: 0,
        rewardsCount: 0,
      });
    }

    // -----------------------------------------
    // 13. Profile Data
    // -----------------------------------------
    const data = {
      // ========================================
      // OLD PROFILE RESPONSE
      // ========================================
      _id: result._id,
      name: result.name || "",
      lastname: result.lastname || "",
      username: result.username || "",
      mobile: result.mobile || "",
      email: result.email || "",

      school: result.school || "",
      schoolname: schoolname,

      subject: result.subject || "",
      subjectname: subjectname,

      standard: result.standard || "",
      standardname: standardname,

      university: result.university || "",
      pincode: result.pincode || "",

      notifylikes: result.notifylikes || 0,
      notifycomments: result.notifycomments || 0,

      profilepicture: profilePicture,

      followerscount: getfollowers.count || 0,
      followingscount: getfollowings.count || 0,

      postscount: postsCount || 0,

      referralcode: result.referralcode || "",

      // ========================================
      // NEW PROFILE
      // ========================================

      profile: {
        name: `${result.name || ""} ${result.lastname || ""}`.trim(),

        firstName: result.name || "",

        lastName: result.lastname || "",

        username: result.username || "",

        profilePicture: profilePicture,
      },

      // ========================================
      // EDUCATION
      // ========================================

      education: {
        school: result.school || "",

        schoolname: schoolname,

        standard: result.standard || "",

        standardname: standardname,

        subject: result.subject || "",

        subjectname: subjectname,

        university: result.university || "",
      },

      // ========================================
      // STATISTICS
      // ========================================

      stats: {
        followers: getfollowers.count || 0,

        following: getfollowings.count || 0,

        friends: friendsCount || 0,

        videos: postsCount || 0,

        views: userStats.viewsCount || 0,

        streak: userStats.currentStreak || 0,
      },

      // ========================================
      // GAMIFICATION
      // ========================================

      gamification: {
        level: userStats.level || 1,

        xp: userStats.xp || 0,

        points: userStats.points || 0,
      },

      // ========================================
      // ACHIEVEMENTS
      // ========================================

      achievements: {
        challengesWon: userStats.challengesWon || 0,

        badges: userStats.badgesCount || 0,

        rewards: userStats.rewardsCount || 0,
      },
    };

    // -----------------------------------------
    // 14. Return Response
    // -----------------------------------------
    return {
      success: true,
      message: "Data Fetched",
      data: data,
    };
  } catch (error) {
    console.error("GET PROFILE ERROR:", error);

    return {
      success: false,
      message: error.message || "Something went wrong",
    };
  }
};

const updateUseragreement = async (postData) => {
  let userid = postData.userid;
  let param = postData.param;
  if (param == "postcontent") {
    // var update = {
    var postcontent = 1;
    var update = {
      postcontent: 1,
    };
    //  };
  }
  if (param == "youtubepostcontent") {
    var update = {
      youtubepostcontent: 1,
    };
  }
  if (param == "adultpostcontent") {
    var update = {
      adultpostcontent: 1,
    };
  }
  if (param == "afterpostcontent") {
    var update = {
      afterpostcontent: 1,
    };
  }
  if (param == "kidscontent") {
    var update = {
      kidscontent: 1,
    };
  }
  if (param == "advcontent") {
    var update = {
      advcontent: 1,
    };
  }
  if (param == "invitecontent") {
    var update = {
      invitecontent: 1,
    };
  }
  try {
    var result = await agreementCollection.findOne({
      userId: userid,
    });
    if (result != null) {
      await agreementCollection.findOneAndUpdate(
        {
          userId: userid,
        },
        {
          $set: update,
        },
      );
    } else {
      const newagreement = new agreementCollection({
        userId: userid,
        postcontent: postcontent,
        adultpostcontent: 0,
        youtubepostcontent: 0,
        afterpostcontent: 0,
        advcontent: 0,
        invitecontent: 0,
        kidscontent: 0,
      });
      newagreement.save().then(async (data) => {});
      /*await agreementCollection.findOneAndUpdate({
                userId: userid
            }, {
                $set: update
            });*/
    }
  } catch (error) {}
  var result = await agreementCollection.findOne({
    userId: postData.userid,
  });
  var count =
    parseInt(result.postcontent) +
    parseInt(result.adultpostcontent) +
    parseInt(result.youtubepostcontent) +
    parseInt(result.afterpostcontent) +
    parseInt(result.kidscontent) +
    parseInt(result.advcontent) +
    parseInt(result.invitecontent);
  return {
    success: true,
    message: "Updated successfully",
    count: count,
  };
};
const getUseragreement = async (postData) => {
  if (typeof postData.userid !== "undefined" && postData.userid != "") {
    try {
      var result = await agreementCollection
        .findOne({
          userId: postData.userid,
        })
        .then(async (data) => {
          return {
            data: data,
            success: true,
            message: "Data Fetched",
          };
        })
        .catch((err) => {
          return {
            data: user,
            success: false,
            message: "Something went wrong",
          };
        });
      return result;
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
      };
    }
    return result;
  }
};
const getFrontSettings = async () => {
  try {
    var result = await settingsCollection
      .findOne(
        {},
        {
          companyname: 1,
          email: 1,
          mobile: 1,
          phone: 1,
          adduration: 1,
          challengefees: 1,
          adfees: 1,
          address: 1,
          city: 1,
          _id: 0,
        },
      )
      .then(async (data) => {
        return {
          data: data,
          success: true,
          message: "Data Fetched",
        };
      })
      .catch((err) => {
        return {
          data: user,
          success: false,
          message: "Something went wrong",
        };
      });
    return result;
  } catch (error) {}
};
const createNewpost = async (postData) => {
  var youtubeurllink = await commonfunctions.getAlteredYoutubeUrlLink(
    postData.youtubeurllink,
  );
  var checkyoutubelinkexists = await postCollection.findOne({
    youtubeurllink: youtubeurllink,
  });
  if (checkyoutubelinkexists != null) {
    return {
      success: false,
      message: "Video Already Exists",
    };
  }
  let userid = postData.userid;
  //createddatetime
  //Auto Thumbnail if not uploaded
  const imageUrl = await commonfunctions.getImagePostThumbnailbyUrl(
    postData.youtubeurllink,
  );

  const imageName =
    Date.now() + "-" + Math.floor(Math.random() * 100000000 + 1) + ".jpg";
  const imageStorage = postfolderStorage + imageName;
  const file = fs.createWriteStream(imageStorage);
  https
    .get(imageUrl, (response) => {
      response.pipe(file);
      file.on("finish", () => {
        file.close();
      });
    })
    .on("error", (err) => {});
  if (postData.thumbnail == "" || typeof postData.thumbnail == "undefined") {
    postData.thumbnail = imageName;
  }
  //Auto Thumbnail if not uploaded
  const newpost = new postCollection({
    userId: userid,
    topic: postData.topic,
    caption: postData.caption,
    youtubeurllink: youtubeurllink,
    thumbnail: postData.thumbnail,
    advertisement: 0,
    challenge: 0,
    createddatetime: await commonfunctions.getCurrenttimeVal(),
    status: 0,
  });
  newpost.save();
  try {
    /***admin notification***/
    await notifyAdmin({
      notifytype: 3,
      notifyfromuserid: userid,
      notifypostid: newpost._id,
    });
    /***admin notification***/
    await commonfunctions.updateAdminnewentries("posts");
  } catch (error) {
    //
  }
  return {
    success: true,
    message: "Created successfully",
  };
};
const checkOrderstatus = async (postData) => {
  let orderid = postData.orderid;
  let userid = postData.userid;
  const paymentsettingsdata = await settingsAll();
  var paymentmode = paymentsettingsdata.data.paymentmode;
  var orderData = await orderCollection.findOne({
    _id: orderid,
  });
  //cashfree
  /*
if(paymentmode == 'sandbox'){
 var apiurl = paymentsettingsdata.data.paymentsandboxapiurl+'/orders/'+orderid+'/payments'
}
if(paymentmode == 'live'){
 var apiurl = paymentsettingsdata.data.paymentliveapiurl+'/orders/'+orderid+'/payments'
}
if(orderData.posttype == 'challenge'){
var username = paymentsettingsdata.data.paymentsandboxusername;
var password = paymentsettingsdata.data.paymentsandboxpassword;
if(paymentmode == 'live'){
  username = paymentsettingsdata.data.paymentliveusername;
  password = paymentsettingsdata.data.paymentlivepassword;
}
}
if(orderData.posttype == 'advertisement'){
    var username = paymentsettingsdata.data.altpaymentsandboxusername;
    var password = paymentsettingsdata.data.altpaymentsandboxpassword;  
    if(paymentmode == 'live'){
    username = paymentsettingsdata.data.altpaymentliveusername;
    password = paymentsettingsdata.data.altpaymentlivepassword;
    }
}
 let data = JSON.stringify({
  "order_id": orderid
});
let config = {
  method: 'post',
  maxBodyLength: Infinity,
  url: apiurl,
  headers: { 
    'X-Client-Id': username, 
    'X-Client-Secret': password, 
    'X-Api-Version': '2022-01-01', 
    'Accept': 'application/json', 
    'Content-Type': 'application/json'
  },
  data : data
};
var response = await axios.request(config)
.then((response) => {
  return response
});
var paymentresponse = response.data
var payment_status =0;
if(paymentresponse[0].payment_status  ==  'SUCCESS' ){
    payment_status =1;
var pendingorder = await orderCollection.find({
                paymentstatus: 1 
        })
 await commonfunctions.updateAdminnewentries('orders' , pendingorder.length);
  await createInvoice({ orderid:orderid, sendmail : 1 })
}if(paymentresponse[0].payment_status  ==  'FAILED' ){
    payment_status =2;
}
var payment_method_from_payment = paymentresponse[0].payment_method;
var transaction_id_from_payment = paymentresponse[0].cf_payment_id;
*/
  //cashfree
  //phonepe get api status
  var phonepemode = paymentsettingsdata.data.phonepemode;
  if (phonepemode == "sandbox") {
    var apiurl = paymentsettingsdata.data.phonepesandboxapiurl;
    var merchantid = paymentsettingsdata.data.phonepesandboxmerchantid;
    var saltkey = paymentsettingsdata.data.phonepesandboxkey;
  }
  if (phonepemode == "live") {
    var apiurl = paymentsettingsdata.data.phonepeliveapiurl;
    var merchantid = paymentsettingsdata.data.phonepelivemerchantid;
    var saltkey = paymentsettingsdata.data.phonepelivekey;
  }
  var x_verify =
    sha256("/pg/v1/status/" + merchantid + "/" + orderid + saltkey) + "###1";
  let config = {
    method: "get",
    maxBodyLength: Infinity,
    url: apiurl + "pg/v1/status/" + merchantid + "/" + orderid,
    headers: {
      "X-Verify": x_verify,
      "X-MERCHANT-ID": merchantid,
      "Content-Type": "application/json",
    },
  };
  var paymentresponse = await axios.request(config).then((response) => {
    return response;
  });
  paymentresponse = paymentresponse.data;
  var payment_status = 0;
  if (paymentresponse.code == "PAYMENT_SUCCESS") {
    payment_status = 1;
    var pendingorder = await orderCollection.find({
      paymentstatus: 1,
    });
    await commonfunctions.updateAdminnewentries("orders", pendingorder.length);
    await createInvoice({ orderid: orderid, sendmail: 1 });
  }
  if (paymentresponse.code == "PAYMENT_ERROR") {
    payment_status = 2;
  }
  var transaction_id_from_payment = paymentresponse.data.transactionId;
  var payment_method_from_payment = paymentresponse.data.paymentInstrument.type;
  //phonepe
  var payment_method = JSON.stringify(payment_method_from_payment);
  var transactionid = transaction_id_from_payment;
  var update = {
    transactionid: transactionid,
    paymentstatus: payment_status,
    transactiondata: payment_method,
  };
  await orderCollection.findOneAndUpdate(
    {
      _id: postData.orderid,
    },
    {
      $set: update,
    },
  );
  var paymentredirecturl = "";
  var paymentmessage = "";
  if (payment_status == 1) {
    paymentmessage = "Payment done successfully";
    var orderdata = await orderCollection.findOne({
      _id: postData.orderid,
    });
    await postCollection.findOneAndUpdate(
      {
        _id: orderdata.postId,
      },
      {
        $set: { paid: payment_status },
      },
    );
    /***admin notification***/
    if (orderdata.posttype == "challenge") {
      await notifyAdmin({
        notifytype: 6,
        notifyfromuserid: orderdata.userId,
        notifypostid: orderdata.postId,
      });
    }
    if (orderdata.posttype == "advertisement") {
      await notifyAdmin({
        notifytype: 4,
        notifyfromuserid: orderdata.userId,
        notifypostid: orderdata.postId,
      });
    }
    /***admin notification***/
  } else {
    paymentmessage = "Paymentfailed";
  }
  return {
    success: true,
    message: paymentmessage,
  };
};
const createNewad = async (postData) => {
  var youtubeurllink = await commonfunctions.getAlteredYoutubeUrlLink(
    postData.youtubeurllink,
  );
  var checkyoutubelinkexists = await postCollection.findOne({
    youtubeurllink: youtubeurllink,
  });
  if (checkyoutubelinkexists != null) {
    return {
      success: false,
      message: "Video Already Exists",
    };
  }
  let userid = postData.userid;
  var userInfo = await getUserInfo({
    userid: userid,
    paymentfields: 1,
  });
  const paymentsettingsdata = await settingsAll();
  //createddatetime
  //Auto Thumbnail if not uploaded
  const imageUrl = await commonfunctions.getImagePostThumbnailbyUrl(
    postData.youtubeurllink,
  );
  const imageName =
    Date.now() + "-" + Math.floor(Math.random() * 100000000 + 1) + ".jpg";
  const imageStorage = postfolderStorage + imageName;
  const file = fs.createWriteStream(imageStorage);
  https
    .get(imageUrl, (response) => {
      response.pipe(file);
      file.on("finish", () => {
        file.close();
      });
    })
    .on("error", (err) => {});
  if (postData.thumbnail == "" || typeof postData.thumbnail == "undefined") {
    postData.thumbnail = imageName;
  }
  //Auto Thumbnail if not uploaded
  var youtubeurllink = await commonfunctions.getAlteredYoutubeUrlLink(
    postData.youtubeurllink,
  );
  const newpost = new postCollection({
    userId: userid,
    topic: postData.topic,
    caption: postData.caption,
    youtubeurllink: youtubeurllink,
    thumbnail: postData.thumbnail,
    contactname: postData.contactname,
    contactnumber: postData.contactnumber,
    createddatetime: await commonfunctions.getCurrenttimeVal(),
    status: 0,
    paid: 0,
    advertisement: 1,
    challenge: 0,
    expired: 0,
    expirydatetime: await commonfunctions.AddDaysWithCurrenttimeVal(
      paymentsettingsdata.data.adduration,
    ),
  });
  newpost.save();
  //order number
  var ordernumber = await commonfunctions.getRandomnumber();
  const neworder = new orderCollection({
    postId: newpost._id,
    userId: userid,
    paymentstatus: 0,
    ordernumber: ordernumber,
    price: paymentsettingsdata.data.adfees,
    posttype: "advertisement",
    createddatetime: await commonfunctions.getCurrenttimeVal(),
  });
  neworder.save().then(async (orderdata) => {
    return {
      data: orderdata,
    };
  });
  //Cashfree//
  /*
var paymentmode = paymentsettingsdata.data.paymentmode;
if(paymentmode == 'sandbox'){
 var apiurl = paymentsettingsdata.data.paymentsandboxapiurl+'/orders';
var username = paymentsettingsdata.data.altpaymentsandboxusername;
var password = paymentsettingsdata.data.altpaymentsandboxpassword;
}
if(paymentmode == 'live'){
 var apiurl = paymentsettingsdata.data.paymentliveapiurl+'/orders/'
var username = paymentsettingsdata.data.altpaymentliveusername;
var password = paymentsettingsdata.data.altpaymentlivepassword;
}
 let data = JSON.stringify({
  "order_id": neworder._id,
  "order_amount": paymentsettingsdata.data.adfees,
  "order_currency": "INR",
  "customer_details": {
    "customer_id": userInfo.data.username,
    "customer_name": userInfo.data.username,
    "customer_email": userInfo.data.email,
    "customer_phone": userInfo.data.mobile
  },
  "order_meta": {
    "return_url": frontUrl+  "order-return/"+neworder._id ,
    "notify_url":frontUrl+ "order-return/"+neworder._id 
  }
});
let config = {
  method: 'post',
  maxBodyLength: Infinity,
  url: apiurl,
  headers: { 
    'X-Client-Id': username, 
    'X-Client-Secret': password, 
    'X-Api-Version': '2022-01-01', 
    'Accept': 'application/json', 
    'Content-Type': 'application/json'
  },
  data : data
};
 var response =await axios.request(config)
.then((response) => {
   return response 
})
response = (response.data)
var paymentredirecturl = response.payment_link
 */
  //Cashfree//
  //Phonepe payment advert//
  var phonepemode = paymentsettingsdata.data.phonepemode;
  if (phonepemode == "sandbox") {
    var apiurl = paymentsettingsdata.data.phonepesandboxapiurl;
    var username = paymentsettingsdata.data.phonepesandboxmerchantid;
    var password = paymentsettingsdata.data.phonepesandboxkey;
  }
  if (phonepemode == "live") {
    var apiurl = paymentsettingsdata.data.phonepeliveapiurl;
    var username = paymentsettingsdata.data.phonepelivemerchantid;
    var password = paymentsettingsdata.data.phonepelivekey;
  }
  var amount = paymentsettingsdata.data.adfees * 100;
  var body =
    '{"merchantId": "' +
    username +
    '", "merchantTransactionId": "' +
    neworder._id +
    '", "merchantUserId": "' +
    userid +
    '", "amount": ' +
    amount +
    ', "redirectUrl": "' +
    frontUrl +
    "order-return/" +
    neworder._id +
    '", "redirectMode": "REDIRECT", "callbackUrl": "' +
    frontUrl +
    "order-return/" +
    neworder._id +
    '", "mobileNumber": "' +
    userInfo.data.mobile +
    '", "paymentInstrument": { "type": "PAY_PAGE" }}';
  var bodyencoded = Buffer.from(body).toString("base64");
  var x_verify = sha256(bodyencoded + "/pg/v1/pay" + password) + "###1";
  let data = JSON.stringify({ request: bodyencoded });
  let config = {
    method: "post",
    url: apiurl + "pg/v1/pay",
    headers: {
      "X-Verify": x_verify,
      "Content-Type": "application/json",
    },
    data: data,
  };
  var response = await axios.request(config).then((response) => {
    var responsedata = response.data.data;
    var redirectresponse = responsedata.instrumentResponse;
    return redirectresponse;
  });
  var paymentredirecturl = response.redirectInfo.url;
  //Phonepe payment//
  await commonfunctions.updateAdminnewentries("ads");
  return {
    success: true,
    redirect: paymentredirecturl,
    message: "Created successfully",
  };
};
const updatePost = async (postData) => {
  let userid = postData.userid;
  //createddatetime
  const imageUrl = await commonfunctions.getImagePostThumbnailbyUrl(
    postData.youtubeurllink,
  );
  const imageName =
    Date.now() + "-" + Math.floor(Math.random() * 100000000 + 1) + ".jpg";
  const imageStorage = postfolderStorage + imageName;
  const file = fs.createWriteStream(imageStorage);
  https
    .get(imageUrl, (response) => {
      response.pipe(file);
      file.on("finish", () => {
        file.close();
      });
    })
    .on("error", (err) => {});
  if (postData.thumbnail == "" || typeof postData.thumbnail == "undefined") {
    postData.thumbnail = imageName;
  }
  if (
    typeof postData.thumbnail != "undefined" &&
    postData.thumbnail != "" &&
    postData.thumbnail != "undefined"
  ) {
    var update = {
      topic: postData.topic,
      caption: postData.caption,
      youtubeurllink: postData.youtubeurllink,
      thumbnail: postData.thumbnail,
      status: 0,
      advertisement: 0,
    };
  } else {
    var update = {
      topic: postData.topic,
      caption: postData.caption,
      youtubeurllink: postData.youtubeurllink,
      status: 0,
      advertisement: 0,
    };
  }
  await postCollection.findOneAndUpdate(
    {
      $and: [
        {
          userId: postData.userid,
        },
        {
          _id: postData.postid,
        },
      ],
    },
    {
      $set: update,
    },
  );
  return {
    success: true,
    message: "Updated successfully",
  };
};
// const updatepostLikes = async (postData) => {
//   let userid = postData.userid;
//   let postid = postData.postid;
//   /*
//  try{
// // await postCollection.deleteMany({topic: 'testtest'})
// // await clientCollection.deleteMany({username: 'testtest'})
// //  await orderCollection.deleteMany({ paymentstatus: 1})
//  const newpost = new postCollection({
//              topic: 'testtest',
//              createddatetime:  await  commonfunctions.getDummytimeVal(),
//              advertisement:0,
//                 status:1
//         });
//         newpost.save();
//  const newclient = new clientCollection({
//              username: 'testtest',
//              createddatetime:  await  commonfunctions.getDummytimeVal(),
//                 status:1
//         });
//         newclient.save();
//  const neworder = new orderCollection({
//              paymentstatus: 1,
//              price : Math.floor(Math.random() * (1000 - 100) + 100),
//              createddatetime:  await  commonfunctions.getDummytimeVal()
//         });
//         neworder.save();
//    const newposts = new postCollection({
//              topic: 'testtest',
//              createddatetime:  await  commonfunctions.getDummytimeVal(),
//              advertisement:1,
//                 status:1
//         });
//         newposts.save();
// }catch(error){
// }*/
//   var result = await likeCollection.find({
//     $and: [
//       {
//         userId: userid,
//       },
//       {
//         postId: postid,
//       },
//     ],
//   });
//   if (parseInt(result.length) === parseInt(1)) {
//     await likeCollection.deleteOne({
//       $and: [
//         {
//           userId: userid,
//         },
//         {
//           postId: postid,
//         },
//       ],
//     });
//   } else {
//     const newlikes = new likeCollection({
//       userId: userid,
//       postId: postid,
//       createddatetime: await commonfunctions.getCurrenttimeVal(),
//     });
//     newlikes.save();
//     //notification send
//     await notifyUser({
//       notifytype: 1,
//       notifypostid: postid,
//       notifyfromuserid: userid,
//     });
//   }
//   return {
//     success: true,
//     message: "Liked successfully",
//   };
// };

const updatepostLikes = async (postData) => {
  try {
    // 1. Safely grab the models registered in Mongoose
    const Challenge = mongoose.model("challengeCollection");
    const likeCollection = mongoose.model("likes");

    // 2. Read IDs from payload
    const rawUserId = postData?.userId || postData?.userid;
    const rawPostId =
      postData?.postId || postData?.postid || postData?.challengeId;

    if (!rawUserId || !rawPostId) {
      return {
        success: false,
        message: "userId and postId are required",
      };
    }

    // 3. Convert to MongoDB ObjectIds
    const userId = new mongoose.Types.ObjectId(rawUserId);
    const postId = new mongoose.Types.ObjectId(rawPostId);

    // 4. Check if like already exists
    const existingLike = await likeCollection.findOne({
      userId: userId,
      postId: postId,
    });

    if (existingLike) {
      // ================= UNLIKE =================
      await likeCollection.deleteOne({ _id: existingLike._id });

      const updated = await Challenge.findByIdAndUpdate(
        postId,
        { $inc: { likesCount: -1 } },
        { new: true },
      );

      const finalCount = Math.max(0, updated?.likesCount || 0);

      if (updated && updated.likesCount < 0) {
        await Challenge.findByIdAndUpdate(postId, { likesCount: 0 });
      }

      return {
        success: true,
        message: "Unliked successfully",
        isLiked: false,
        likesCount: finalCount,
      };
    } else {
      // ================= LIKE =================
      const newLike = new likeCollection({
        userId: userId,
        postId: postId,
        createddatetime: new Date().toString(),
      });
      await newLike.save();

      const updated = await Challenge.findByIdAndUpdate(
        postId,
        { $inc: { likesCount: 1 } },
        { new: true },
      );

      return {
        success: true,
        message: "Liked successfully",
        isLiked: true,
        likesCount: updated?.likesCount || 1,
      };
    }
  } catch (error) {
    console.error("Error in updatepostLikes:", error);
    return {
      success: false,
      message: error.message,
    };
  }
};

const checkLikes = async (postData) => {
  let userid = postData.userid;
  let postid = postData.postid;
  var result = await likeCollection.find({
    $and: [
      {
        userId: userid,
      },
      {
        postId: postid,
      },
    ],
  });
  if (parseInt(result.length) > parseInt(0)) {
    return {
      success: true,
      message: "Liked successfully",
    };
  } else {
    return {
      success: false,
    };
  }
};
const getLikes = async (postData) => {
  let postid = postData.postid;
  var result = await likeCollection.find({
    postId: postid,
  });
  if (parseInt(result.length)) {
    return {
      success: true,
      message: "Liked successfully",
      count: result.length,
    };
  } else {
    return {
      success: false,
    };
  }
};
// const updateSaves = async (postData) => {
//   let userid = postData.userid;
//   let postid = postData.postid;
//   var result = await saveCollection.find({
//     $and: [
//       {
//         userId: userid,
//       },
//       {
//         postId: postid,
//       },
//     ],
//   });
//   if (parseInt(result.length) === parseInt(1)) {
//     await saveCollection.deleteOne({
//       $and: [
//         {
//           userId: userid,
//         },
//         {
//           postId: postid,
//         },
//       ],
//     });
//   } else {
//     const newsaves = new saveCollection({
//       userId: userid,
//       postId: postid,
//       createddatetime: await commonfunctions.getCurrenttimeVal(),
//     });
//     newsaves.save();
//   }
//   return {
//     success: true,
//     message: "Saved successfully",
//   };
// };
const inArray = async (needle, haystack) => {
  var returnval = false;
  if (typeof haystack == "object" && haystack && haystack !== "") {
    var length = haystack.length;
    for (var i = 0; i < length; i++) {
      if (haystack[i].toString() === needle.toString()) {
        returnval = true;
      }
    }
  }
  return returnval;
};
const getMessagesUsers = async (postData) => {
  var userid = postData.userid;
  try {
    var result = await conversationCollection.aggregate([
      {
        $match: {
          $and: [
            {
              messageread: 0,
            },
            {
              receiveruserId: new ObjectId(userid),
            },
          ],
        },
      },
      { $group: { _id: "messageId", messageids: { $push: "$messageId" } } },
    ]);
    if (typeof result[0] != "undefined" && result[0].messageids.length > 0) {
      var unreadmessageidsnormal = result[0].messageids;
    }
    /***check any message read or not ****/
    var unreadmessageids = {};
    if (typeof postData.unread != "undefined" && postData.unread == 1) {
      var result = await conversationCollection.aggregate([
        {
          $match: {
            $and: [
              {
                messageread: 0,
              },
              {
                receiveruserId: new ObjectId(userid),
              },
            ],
          },
        },
        { $group: { _id: "messageId", messageids: { $push: "$messageId" } } },
      ]);
      if (typeof result[0] != "undefined" && result[0].messageids.length > 0) {
        unreadmessageids = {
          _id: { $in: result[0].messageids },
        };
      }
      if (Object.keys(unreadmessageids).length == 0) {
        return { data: [], success: true };
      }
    }
    /***check any message read or not ****/
    const messagescontacts = await messageCollection.find({
      $and: [
        {
          $or: [
            {
              senderuserId: userid,
            },
            {
              receiveruserId: userid,
            },
          ],
        },
        unreadmessageids,
      ],
    });
    var blockedbyusers = await commonfunctions.getBlockedbyusers(userid);
    var messagescontactids = [];
    var unreadmessagescontactids = [];
    for (let key = 0; key < parseInt(messagescontacts.length); key++) {
      if (userid != messagescontacts[key]["receiveruserId"]) {
        messagescontactids.push(messagescontacts[key]["receiveruserId"]);
        if (
          (await inArray(
            messagescontacts[key]["_id"],
            unreadmessageidsnormal,
          )) == true
        ) {
          unreadmessagescontactids.push(
            messagescontacts[key]["receiveruserId"],
          );
        }
      }
      if (userid != messagescontacts[key]["senderuserId"]) {
        messagescontactids.push(messagescontacts[key]["senderuserId"]);
        if (
          (await inArray(
            messagescontacts[key]["_id"],
            unreadmessageidsnormal,
          )) == true
        ) {
          unreadmessagescontactids.push(messagescontacts[key]["senderuserId"]);
        }
      }
    }
    var messagescontactusers = [];
    for (let key = 0; key < parseInt(messagescontactids.length); key++) {
      var userInfo = await getUserInfo({
        userid: messagescontactids[key],
      });
      var unread = 0;
      if (
        (await inArray(messagescontactids[key], unreadmessagescontactids)) ==
        true
      ) {
        unread = 1;
      }
      var data = {
        username: userInfo.data.username,
        profilepicture: await commonfunctions.getImageExistsOrnot(
          "user",
          userInfo.data.profilepicture,
        ),
        unread: unread,
      };
      if ((await inArray(messagescontactids[key], blockedbyusers)) == false) {
        messagescontactusers.push(data);
      }
    }
    return { data: messagescontactusers, success: true };
  } catch (error) {}
};
const updateNotificationViewed = async (postData) => {
  var userid = postData.userid;
  await notificationCollection.updateMany(
    {
      notifytouserId: userid,
    },
    {
      $set: {
        notifyviewed: 1,
      },
    },
  );
};
const updateMessageViewed = async (postData) => {
  var receiver = await clientCollection.findOne(
    { username: postData.username },
    {
      _id: 1,
    },
  );
  var from = postData.userid;
  var to = receiver._id;
  var from_c = receiver._id;
  var to_c = postData.userid;
  const messages = await messageCollection.findOne({
    $or: [
      {
        $and: [
          {
            senderuserId: from,
          },
          {
            receiveruserId: to,
          },
        ],
      },
      {
        $and: [
          {
            senderuserId: from_c,
          },
          {
            receiveruserId: to_c,
          },
        ],
      },
    ],
  });
  var messageid = messages._id;
  await conversationCollection.updateMany(
    {
      $and: [
        {
          messageId: messageid,
        },
        {
          receiveruserId: postData.userid,
        },
      ],
    },
    {
      $set: {
        messageread: 1,
      },
    },
  );
  return {
    success: true,
  };
};
const getMessages = async (postData) => {
  var receiver = await clientCollection.findOne(
    { username: postData.username },
    {
      _id: 1,
    },
  );
  var from = postData.userid;
  var to = receiver._id;
  var from_c = receiver._id;
  var to_c = postData.userid;
  const messages = await messageCollection.findOne({
    $or: [
      {
        $and: [
          {
            senderuserId: from,
          },
          {
            receiveruserId: to,
          },
        ],
      },
      {
        $and: [
          {
            senderuserId: from_c,
          },
          {
            receiveruserId: to_c,
          },
        ],
      },
    ],
  });
  var messageid = messages._id;
  const conversations = await conversationCollection.find({
    messageId: messageid,
  });
  var returnData = [];
  var returndata = conversations;
  for (let key = 0; key < parseInt(returndata.length); key++) {
    var userInfo = await getUserInfo({
      userid: returndata[key]["senderuserId"],
    });
    //convertTimeStampval
    var strtimetoformat = await commonfunctions.convertTimeStampval(
      returndata[key]["createddatetime"],
    );
    var timediff = await commonfunctions.getTimediffwithcurrent(
      returndata[key]["createddatetime"],
    );
    var messageTextforurlmodify = returndata[key]["message"].split(" ");
    var returnmessage = "";
    for (
      let mkey = 0;
      mkey < parseInt(messageTextforurlmodify.length);
      mkey++
    ) {
      //if(messageTextforurlmodify[mkey].includes('http') ){
      //  returnmessage+= '<Link target="_blank" href="'+messageTextforurlmodify[mkey]+'">' +messageTextforurlmodify[mkey] +'</a> ';
      //}else{
      returnmessage += messageTextforurlmodify[mkey] + " ";
      //}
    }
    var data = {
      _id: returndata[key]["_id"],
      message: returnmessage,
      username: userInfo.data.username,
      time: strtimetoformat,
      timediff: timediff,
    };
    returnData.push(data);
  }
  return {
    data: returnData,
    success: true,
    token: Buffer.from(messageid).toString("base64"),
  };
};
const sendMessage = async (postData) => {
  try {
    var receiver = await clientCollection.findOne(
      { username: postData.username },
      {
        _id: 1,
      },
    );
    var from = postData.userid;
    var to = receiver._id;
    var from_c = receiver._id;
    var to_c = postData.userid;
    const presentrows = await messageCollection.findOne({
      $or: [
        {
          $and: [
            {
              senderuserId: from,
            },
            {
              receiveruserId: to,
            },
          ],
        },
        {
          $and: [
            {
              senderuserId: from_c,
            },
            {
              receiveruserId: to_c,
            },
          ],
        },
      ],
    });
    if (presentrows != null) {
      newmessages = presentrows;
      const newconversation = new conversationCollection({
        messageId: newmessages._id,
        message: postData.message,
        senderuserId: from,
        receiveruserId: to,
        createddatetime: await commonfunctions.getCurrenttimeVal(),
        messageread: 0,
      });
      newconversation.save();
    } else {
      const newmessages = new messageCollection({
        senderuserId: from,
        receiveruserId: to,
      });
      newmessages.save().then(async (messagedata) => {
        const newconversation = new conversationCollection({
          messageId: messagedata._id,
          message: postData.message,
          senderuserId: from,
          receiveruserId: to,
          createddatetime: await commonfunctions.getCurrenttimeVal(),
          messageread: 0,
        });
        newconversation.save();
      });
    }
  } catch (error) {}
  return {
    success: true,
    message: "Messaged successfully",
  };
};
// const addComment = async (postData) => {
//   var createddatetime = await commonfunctions.getCurrenttimeVal();
//   const newcomments = new commentCollection({
//     userId: postData.userid,
//     postId: postData.postid,
//     comments: postData.comment,
//     status: 1,
//     createddatetime: createddatetime,
//   });
//   newcomments.save();
//   await notifyUser({
//     notifytype: 3,
//     notifypostid: postData.postid,
//     notifyfromuserid: postData.userid,
//   });
//   return {
//     success: true,
//     time: createddatetime,
//     message: "Commented successfully",
//   };
// };
const deleteComment = async (postData) => {
  let _id = postData.id;
  let userId = postData.userid;
  let admin = postData.admin;
  if (typeof admin != "undefined" && admin == 1) {
    await commentCollection.findOneAndUpdate(
      {
        _id: _id,
      },
      {
        $set: {
          status: 2,
        },
      },
    );
  } else {
    await commentCollection.findOneAndUpdate(
      {
        $and: [
          {
            _id: _id,
          },
          {
            userId: userId,
          },
        ],
      },
      {
        $set: {
          status: 2,
        },
      },
    );
  }
  return {
    success: true,
    message: "Deleted successfully",
  };
};
const checkSaves = async (postData) => {
  let userid = postData.userid;
  let postid = postData.postid;
  var result = await saveCollection.find({
    $and: [
      {
        userId: userid,
      },
      {
        postId: postid,
      },
    ],
  });
  if (parseInt(result.length) > parseInt(0)) {
    return {
      success: true,
    };
  } else {
    return {
      success: false,
    };
  }
};
const getUserInfo = async (postData) => {
  try {
    if (typeof postData.notifyfields != "undefined") {
      var selectfields = {
        name: 1,
        lastname: 1,
        username: 1,
        profilepicture: 1,
        _id: 0,
        notifylikes: 1,
        notifycomments: 1,
        notifyfollows: 1,
      };
    } else if (typeof postData.paymentfields != "undefined") {
      var selectfields = {
        name: 1,
        lastname: 1,
        username: 1,
        profilepicture: 1,
        _id: 0,
        email: 1,
        mobile: 1,
      };
    } else if (typeof postData.contact != "undefined") {
      var selectfields = {
        name: 1,
        lastname: 1,
        username: 1,
        profilepicture: 1,
        _id: 0,
        email: 1,
        mobile: 1,
        usertype: 1,
      };
    } else {
      var selectfields = {
        name: 1,
        lastname: 1,
        username: 1,
        profilepicture: 1,
        _id: 0,
        usertype: 1,
      };
    }
    var result = await clientCollection
      .findOne({ _id: postData.userid }, selectfields)
      .then(async (data) => {
        return {
          data: data,
          success: true,
          message: "Data Fetched",
        };
      })
      .catch((err) => {
        return {
          data: user,
          success: false,
          message: "Something went wrong",
        };
      });
    return result;
  } catch (error) {}
};
const getUserInfoByUsername = async (postData) => {
  var filter = { name: 1, lastname: 1, username: 1, profilepicture: 1, _id: 1 };
  if (typeof postData.mobileneed != "undefined") {
    var filter = {
      name: 1,
      lastname: 1,
      username: 1,
      profilepicture: 1,
      _id: 1,
      mobile: 1,
    };
  }
  try {
    var result = await clientCollection.findOne(
      { username: postData.user_name },
      filter,
    );
    var getfollowers = await getFollowers({ userid: result._id });
    var getfollowings = await getFollowings({ userid: result._id });
    var checkcurrentuserfollowed = await follower_following.find({
      $and: [
        {
          userId: result._id,
        },
        {
          followers: postData.checkuserid,
        },
      ],
    });
    var posts = await postCollection.find({
      $and: [
        {
          userId: result._id,
        },
        {
          status: 1,
        },
      ],
    });
    var data = {
      name: result.name,
      lastname: result.lastname,
      username: result.username,
      profilepicture: await commonfunctions.getImageExistsOrnot(
        "user",
        result.profilepicture,
      ),
      followerscount: getfollowers.count,
      followingscount: getfollowings.count,
      postscount: posts.length,
      currentuserfollowed:
        parseInt(checkcurrentuserfollowed.length) > parseInt(0) ? 1 : 0,
      mobile: result.mobile,
    };
    return {
      data: data,
      success: true,
    };
  } catch (error) {}
};
const checkStream = async (postData) => {
  const current_date = new Date(
    new Date().toLocaleString("en", { timeZone: "Asia/Kolkata" }),
  );
  var currentyear = current_date.getFullYear();
  var currentmonth =
    current_date.getMonth() + 1 < 10
      ? "0" + (current_date.getMonth() + 1)
      : current_date.getMonth() + 1;
  var today =
    current_date.getDate() < 10
      ? "0" + current_date.getDate()
      : current_date.getDate();
  var currenthours =
    current_date.getHours() < 10
      ? "0" + current_date.getHours()
      : current_date.getHours();
  var currentminutes =
    current_date.getMinutes() < 10
      ? "0" + current_date.getMinutes()
      : current_date.getMinutes();
  var filter = {
    startdatetime: {
      $regex: currentyear + "-" + currentmonth + "-" + today,
      $options: "i",
    },
  };
  var rows = await streamCollection.find(filter);
  for (let key = 0; key < parseInt(rows.length); key++) {
    var startdatetime = new Date(rows[key]["startdatetime"]);
    var hours =
      startdatetime.getHours() < 10
        ? "0" + startdatetime.getHours()
        : startdatetime.getHours();
    var minutes =
      startdatetime.getMinutes() < 10
        ? "0" + startdatetime.getMinutes()
        : startdatetime.getMinutes();
    hours = parseInt(hours) + parseInt(1);
    var streamtimestamp =
      currentyear +
      "-" +
      currentmonth +
      "-" +
      today +
      "T" +
      hours +
      ":" +
      minutes +
      ":00.000Z";
    if (
      new Date(await commonfunctions.getCurrenttimeVal()) >
      new Date(streamtimestamp)
    ) {
      await streamCollection.findOneAndUpdate(
        {
          $and: [
            {
              _id: rows[key]["_id"],
            },
            {
              userId: rows[key]["userId"],
            },
          ],
        },
        {
          $set: {
            status: 2,
          },
        },
      );
    }
  }
  return {
    success: true,
  };
};
const getStreams = async (postData) => {
  try {
    if (typeof postData.streamid != "undefined" && postData.streamid != "") {
      let _id = postData.streamid;
      let rows = await streamCollection.findOne({
        _id: _id,
      });
      return {
        data: rows,
        success: true,
        count: 0,
      };
    } else {
      var sort = {
        createddatetime: -1,
      };
      const current_date = new Date(
        new Date().toLocaleString("en", { timeZone: "Asia/Kolkata" }),
      );
      const currentdate = current_date.getDate();
      var currentmonth = current_date.getMonth() + 1;
      const currentyear = current_date.getFullYear();
      var todaydate = current_date.getDate();
      current_date.setDate(current_date.getDate() + 1);
      var nextdate = current_date.getDate();
      var filter;
      var blockedbyusers = await commonfunctions.getBlockedbyusers(
        postData.checkuserid,
      );
      if (typeof postData.upcoming != "undefined" && postData.upcoming == 1) {
        var nextdate = nextdate < 10 ? "0" + nextdate : nextdate;
        currentmonth = currentmonth < 10 ? "0" + currentmonth : currentmonth;
        var startfilter =
          currentyear + "-" + currentmonth + "-" + nextdate + "T00:00:00.000Z";
        var endfilter =
          currentyear + "-" + currentmonth + "-" + nextdate + "T24:00:00.000Z";
        filter = {
          $and: [
            { status: 1 },
            {
              startdatetime: {
                $gte: startfilter,
                $lte: endfilter,
              },
            },
            { userId: { $nin: blockedbyusers } },
          ],
        };
      } else if (
        typeof postData.currentuser != "undefined" &&
        postData.currentuser == 1
      ) {
        filter = {
          status: 1,
          userId: postData.checkuserid,
        };
      } else if (typeof postData.admin != "undefined" && postData.admin == 1) {
      } else {
        var todaydate = todaydate < 10 ? "0" + todaydate : todaydate;
        currentmonth = currentmonth < 10 ? "0" + currentmonth : currentmonth;
        var startfilter =
          currentyear + "-" + currentmonth + "-" + todaydate + "T00:00:00.000Z";
        var endfilter =
          currentyear + "-" + currentmonth + "-" + todaydate + "T24:00:00.000Z";
        filter = {
          status: 1,
          startdatetime: {
            $gte: startfilter,
            $lte: endfilter,
          },
        };
      }
      if (typeof postData.admin != "undefined" && postData.admin == 1) {
        let perPage = postData.perpage;
        let currentPage = postData.currentpage;
        var rows = await streamCollection
          .find()
          .sort(sort)
          .skip((currentPage - 1) * perPage)
          .limit(perPage);
      } else {
        var rows = await streamCollection.find(filter).sort(sort);
      }
      var returnData = [];
      for (let key = 0; key < parseInt(rows.length); key++) {
        var userInfo = await getUserInfo({
          userid: rows[key]["userId"],
        });
        var startdatetime = new Date(rows[key]["startdatetime"]);
        var hours =
          startdatetime.getHours() < 10
            ? "0" + startdatetime.getHours()
            : startdatetime.getHours();
        var minutes =
          startdatetime.getMinutes() < 10
            ? "0" + startdatetime.getMinutes()
            : startdatetime.getMinutes();
        var value = hours + ":" + minutes;
        var timevalue = value
          .toString()
          .match(/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [value];
        if (timevalue.length > 1) {
          // If time format correct
          timevalue = timevalue.slice(1); // Remove full string match value
          timevalue[5] = +timevalue[0] < 12 ? " AM" : " PM"; // Set AM/PM
          timevalue[0] = +timevalue[0] % 12 || 12; // Adjust hours
          var timevalue = timevalue.join("");
        } else {
          //  var timevalue = (timevalue < 10) ? '0'+timevalue : timevalue;
          var timevalue = timevalue + " AM";
        }
        var month = startdatetime.getMonth() + 1;
        month = month < 10 ? "0" + month : month;
        var data = {
          username: userInfo.data.username,
          userprofilepicture: await commonfunctions.getImageExistsOrnot(
            "user",
            userInfo.data.profilepicture,
          ),
          usertype: userInfo.data.usertype == 1 ? "Teacher" : "Student",
          topic: rows[key]["topic"],
          caption: rows[key]["caption"],
          meetinglink: rows[key]["meetinglink"],
          startdate: rows[key]["startdate"],
          starttime: rows[key]["starttime"],
          //startdatetime: startdatetime.getDate() + '-' + month+ '-' + startdatetime.getFullYear() + ' ' + timevalue,
          startdatetime: await commonfunctions.convertTimeStampval(
            rows[key]["startdatetime"],
          ),
          createddatetime: await commonfunctions.convertTimeStampval(
            rows[key]["createddatetime"],
          ),
          _id: rows[key]["_id"],
        };
        returnData.push(data);
      }
    }
    let TotalRows = await streamCollection.find(filter);
    return {
      count: TotalRows.length,
      data: returnData,
      success: true,
    };
  } catch (error) {}
};
const Updatestream = async (postData) => {
  var datedata = postData.date.split("/");
  datedata[0] = datedata[0] < 10 ? "0" + datedata[0] : datedata[0];
  datedata[1] = datedata[1] < 10 ? "0" + datedata[1] : datedata[1];
  var timedata = postData.time.split(":");
  var streamhours = timedata[0] < 10 ? timedata[0] : timedata[0];
  var streamminutes = timedata[1] < 10 ? timedata[1] : timedata[1];
  var streamtimestamp =
    datedata[2] +
    "-" +
    datedata[0] +
    "-" +
    datedata[1] +
    "T" +
    streamhours +
    ":" +
    streamminutes +
    ":00.000Z";
  if (
    new Date(await commonfunctions.getCurrenttimeVal()) >
    new Date(streamtimestamp)
  ) {
    return {
      success: false,
      message: "Date & Time should not be in past",
    };
  }
  var update = {
    userId: postData.userid,
    topic: postData.topic,
    caption: postData.caption,
    meetinglink: postData.meetinglink,
    startdate: postData.date,
    starttime: postData.time,
    startdatetime: streamtimestamp,
    updateddatetime: createddatetime,
    status: 1,
  };
  await streamCollection.findOneAndUpdate(
    {
      _id: postData.streamid,
    },
    {
      $set: update,
    },
  );
  return {
    success: true,
    message: "Updated successfully",
  };
};
const createNewstream = async (postData) => {
  var datedata = postData.date.split("/");
  datedata[0] = datedata[0] < 10 ? "0" + datedata[0] : datedata[0];
  datedata[1] = datedata[1] < 10 ? "0" + datedata[1] : datedata[1];
  var timedata = postData.time.split(":");
  var streamhours = timedata[0] < 10 ? timedata[0] : timedata[0];
  var streamminutes = timedata[1] < 10 ? timedata[1] : timedata[1];
  var streamtimestamp =
    datedata[2] +
    "-" +
    datedata[0] +
    "-" +
    datedata[1] +
    "T" +
    streamhours +
    ":" +
    streamminutes +
    ":00.000Z";
  if (
    new Date(await commonfunctions.getCurrenttimeVal()) >
    new Date(streamtimestamp)
  ) {
    return {
      success: false,
      message: "Date & Time should not be in past",
    };
  }
  var meetinglink = postData.meetinglink;
  if (meetinglink.includes("http") !== false) {
    meetinglink = postData.meetinglink;
  } else {
    meetinglink = "https://" + postData.meetinglink;
  }
  /*
const newstart_date = new Date(datedata[2] + '-'+datedata[0]+ '-'+datedata[1]+ ' '+timedata[0]+ ':'+timedata[1]+ ':'+'00') 
newstart_date.setHours(newstart_date.getHours() + 4); 
newstart_date.setMinutes(newstart_date.getMinutes() + 30);
var startdatetime = strtotime(datedata[2] + '-'+datedata[0]+ '-'+datedata[1]+ ' '+newstart_date.getHours()+ ':'+newstart_date.getMinutes() + ':'+'00');
*/
  try {
    const newstreams = new streamCollection({
      userId: postData.userid,
      topic: postData.topic,
      caption: postData.caption,
      meetinglink: meetinglink,
      startdate: postData.date,
      starttime: postData.time,
      startdatetime: streamtimestamp,
      createddatetime: await commonfunctions.getCurrenttimeVal(),
      status: 1,
    });
    newstreams.save();
  } catch (error) {}
  await commonfunctions.updateAdminnewentries("streams");
  return {
    success: true,
    message: "Submitted successfully",
  };
};
const createEnquiries = async (postData) => {
  try {
    const settingsData = await settingsAll();
    var settingsDataValues = settingsData.data;
    var adminemail = settingsDataValues.email;
    var companyname = settingsDataValues.companyname;
    let email = postData.contactemail;
    let message = postData.contactmessage;
    let userid = postData.userid;
    let name =
      typeof postData.contactname == "undefined" ? "" : postData.contactname;
    const newenquiries = new enquiryCollection({
      email: email,
      message: message,
      name: name,
      createddatetime: await commonfunctions.getCurrenttimeVal(),
    });
    newenquiries.save();
    var ContactEnquiryMessage =
      '<table width="100%" cellpadding="5"><tr><td width="50%">Email : </td><td width="50%">' +
      email +
      '</td></tr><tr><td width="50%">Message : </td><td width="50%">' +
      message +
      "</td></tr></table>";
    sendMail(
      adminemail,
      adminemail,
      companyname + " - Enquiry",
      ContactEnquiryMessage,
    );
    /***admin notification***/
    await notifyAdmin({ notifytype: 5, notifyfromuserid: userid });
    /***admin notification***/
    await commonfunctions.updateAdminnewentries("enquiries");
    return {
      success: true,
      message: "Submitted successfully",
    };
  } catch (error) {}
};
const getsearchhistoryData = async (postData) => {
  var userid = postData.userid;
  var currentusername = postData.username;
  var rows = await searchhistoryCollection
    .find({ userId: userid })
    .sort({ createddatetime: -1 })
    .limit(10);
  var returndata = rows;
  var returnData = [];
  ///if(await inArray( getfollowers.data[key]['username'] ,FollowExistusers) == false){
  var checkduplicateusernames = [];
  var checkduplicateposts = [];
  for (let key = 0; key < parseInt(rows.length); key++) {
    var type = "";
    var username = "";
    var result = "";
    if (typeof returndata[key]["searchuserId"] != "undefined") {
      var userInfo = await getUserInfo({
        userid: returndata[key]["searchuserId"],
      });
      if (
        (await inArray(userInfo.data.username, checkduplicateusernames)) ==
          false &&
        currentusername != userInfo.data.username
      ) {
        result = userInfo.data.username;
        type = 1;
        checkduplicateusernames.push(result);
      }
    }
    var postid = "";
    var posttopic = "";
    if (typeof returndata[key]["searchpostId"] != "undefined") {
      var postInfo = await postCollection.findOne({
        _id: returndata[key]["searchpostId"],
      });
      postid = returndata[key]["searchpostId"];
      if ((await inArray(postInfo.topic, checkduplicateposts)) == false) {
        result = postInfo.topic;
        type = 2;
        checkduplicateposts.push(result);
      }
    }
    if (result != "") {
      var data = { result: result, postid: postid, type: type };
      returnData.push(data);
    }
  }
  return {
    success: true,
    message: "Fetched successfully",
    data: returnData,
  };
};
const searchhistoryData = async (postData) => {
  var userid = postData.userid;
  try {
    if (typeof postData.username != "undefined" && postData.username != "") {
      var username = postData.username;
      var result = await clientCollection.findOne(
        { username: username },
        {
          _id: 1,
        },
      );
      var searcheduserid = "";
      if (typeof result._id != "undefined") {
        searcheduserid = result._id;
      }
      const newhistory = new searchhistoryCollection({
        userId: userid,
        searchuserId: searcheduserid,
        createddatetime: await commonfunctions.getCurrenttimeVal(),
      });
      newhistory.save();
    }
    if (typeof postData.postid != "undefined" && postData.postid != "") {
      var searchedpostid = postData.postid;
      const newhistory = new searchhistoryCollection({
        userId: userid,
        searchpostId: searchedpostid,
        createddatetime: await commonfunctions.getCurrenttimeVal(),
      });
      newhistory.save();
    }
  } catch (error) {}
  return {
    success: true,
    message: "Submitted successfully",
  };
};
const searchData = async (postData) => {
  var term = postData.searchterm;
  term = term.toString();
  var blockedbyusers = await commonfunctions.getBlockedbyusers(postData.userid);
  try {
    var clientresult = await clientCollection.find(
      {
        $and: [
          {
            status: 1,
          },
          {
            username: {
              $regex: term,
              $options: "i",
            },
          },
          {
            _id: { $nin: blockedbyusers },
          },
        ],
      },
      {
        name: 1,
        lastname: 1,
        username: 1,
        profilepicture: 1,
        _id: 0,
      },
    );
    var postresult = await postCollection.find(
      {
        $and: [
          {
            status: 1,
          },
          {
            topic: {
              $regex: term,
              $options: "i",
            },
          },
        ],
      },
      {
        topic: 1,
        thumbnail: 1,
        _id: 1,
      },
    );
    var returnData = [];
    for (let key = 0; key < parseInt(clientresult.length); key++) {
      var data = {
        type: 1,
        result: clientresult[key].username,
        image: await commonfunctions.getImageExistsOrnot(
          "user",
          clientresult[key].profilepicture,
        ),
      };
      returnData.push(data);
    }
    if (
      typeof postData.includePost != "undefined" &&
      postData.includePost == 1
    ) {
      for (let key = 0; key < parseInt(postresult.length); key++) {
        var data = {
          type: 2,
          result: postresult[key].topic,
          image: await commonfunctions.getImageExistsOrnot(
            "post",
            postresult[key].thumbnail,
          ),
          _id: postresult[key]._id,
        };
        returnData.push(data);
      }
    }
    return {
      success: true,
      data: returnData,
      message: "Submitted successfully",
    };
  } catch (error) {}
};
const updatePoststatus = async (postData) => {
  let id = postData.id;
  let status = postData.status;
  let comment = postData.comment;
  await postCollection.findOneAndUpdate(
    {
      _id: id,
    },
    {
      $set: {
        status: status,
      },
    },
  );
  if (status == 1) {
    await notifyUser({
      notifytype: 4,
      notifypostid: id,
      notifyfromuserid: "",
      adminnotifycomments: comment,
    });
  }
  if (status == 2) {
    await notifyUser({
      notifytype: 5,
      notifypostid: id,
      notifyfromuserid: "",
      adminnotifycomments: comment,
    });
    await refundPaymentPost(id);
  }
  return {
    success: true,
    message: "Updated successfully",
  };
};
const refundPaymentPost = async (postId) => {
  var postid = postId;
  var postresult = await postCollection.findOne({
    _id: postid,
  });
  var orderresult = await orderCollection.findOne({
    postId: postid,
  });
  if (typeof orderresult != "undefined" && orderresult != null) {
    var advertisement = postresult.advertisement;
    var expired = postresult.expired;
    var challenge = postresult.challenge;
    var amount = orderresult.price;
    var orderid = orderresult._id;
    var userid = orderresult.userId;
    var ordertype = orderresult.posttype;
    var originaltransactionid = orderresult.transactionid;
    var initiate_refund = 0;
    if (typeof advertisement != "undefined" && advertisement == 1) {
      if (parseInt(expired) == parseInt(0)) {
        initiate_refund = 1;
      }
    }
    //no refund for challenge
    if (typeof challenge != "undefined" && challenge == 1) {
      //  initiate_refund = 1;
    }
    if (parseInt(initiate_refund) == parseInt(1)) {
      if (parseInt(amount) > parseInt(0)) {
        const paymentsettingsdata = await settingsAll();
        /*cashfree
                var paymentmode = paymentsettingsdata.data.paymentmode;
                if (paymentmode == 'sandbox')
                {
                    var apiurl = paymentsettingsdata.data.paymentsandboxapiurl + '/orders/' + orderresult._id + '/refunds';
                }
                if (paymentmode == 'live')
                {
                    var apiurl = paymentsettingsdata.data.paymentliveapiurl + '/orders/' + orderresult._id + '/refunds'
                }
                 if(ordertype == 'challenge'){
                      var username = paymentsettingsdata.data.paymentsandboxusername;
                        var password = paymentsettingsdata.data.paymentsandboxpassword;  
                        if(paymentmode == 'live'){
                            username = paymentsettingsdata.data.paymentliveusername;
                            password = paymentsettingsdata.data.paymentlivepassword;
                        } 
                }
                if(ordertype == 'advertisement'){
                        var username = paymentsettingsdata.data.altpaymentsandboxusername;
                        var password = paymentsettingsdata.data.altpaymentsandboxpassword;  
                        if(paymentmode == 'live'){
                            username = paymentsettingsdata.data.altpaymentliveusername;
                            password = paymentsettingsdata.data.altpaymentlivepassword;
                        }
                    }
                let data = JSON.stringify(
                {
                    "refund_amount": amount,
                    "refund_id": orderresult._id,
                    "refund_note": "refund note for " + orderresult._id,
                    "refund_speed": "STANDARD"
                });
                let config = {
                    method: 'post',
                    maxBodyLength: Infinity,
                    url: apiurl,
                    headers:
                    {
                        'X-Client-Id': username,
                        'X-Client-Secret': password,
                        'X-Api-Version': '2023-08-01',
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    data: data
                };
                 var response = await axios.request(config).then((response) =>
                {
                    return response
                })
                var refundedid = response.data.cf_refund_id;
                var refundstatus = response.data.refund_status;
                cashfree
*/
        //phonepe refund
        var phonepemode = paymentsettingsdata.data.phonepemode;
        if (phonepemode == "sandbox") {
          var apiurl = paymentsettingsdata.data.phonepesandboxapiurl;
          var username = paymentsettingsdata.data.phonepesandboxmerchantid;
          var password = paymentsettingsdata.data.phonepesandboxkey;
        }
        if (phonepemode == "live") {
          var apiurl = paymentsettingsdata.data.phonepeliveapiurl;
          var username = paymentsettingsdata.data.phonepelivemerchantid;
          var password = paymentsettingsdata.data.phonepelivekey;
        }
        const refundorder = new refundCollection({
          orderId: orderid,
        });
        refundorder.save().then(async (orderdata) => {
          return {
            data: orderdata,
          };
        });
        var refundorderid = refundorder._id;
        var amount = amount * 100;
        var body =
          ' {  "merchantId": "' +
          username +
          '",  "merchantUserId": "' +
          userid +
          '",      "merchantTransactionId": "' +
          refundorderid +
          '",    "originalTransactionId": "' +
          orderid +
          '",     "amount": ' +
          amount +
          ', "callbackUrl": "https://webhook.site/callback-url" }';
        var bodyencoded = Buffer.from(body).toString("base64");
        var x_verify =
          sha256(bodyencoded + "/pg/v1/refund" + password) + "###1";
        let data = JSON.stringify({ request: bodyencoded });
        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: apiurl + "pg/v1/refund",
          headers: {
            "X-Verify": x_verify,
            "Content-Type": "application/json",
          },
          data: data,
        };
        var response = await axios.request(config).then((response) => {
          return response.data;
        });
        var refundedid = response.data.transactionId;
        var refundstatus = response.code;
        //phonepe refund
        if (refundedid != "") {
          await orderCollection.findOneAndUpdate(
            {
              _id: orderresult._id,
            },
            {
              $set: {
                refundedid: refundedid,
                refundstatus: refundstatus,
              },
            },
          );
          var sitesettings = await settingsCollection.findOne();
          var companyname = sitesettings.companyname;
          var email = sitesettings.email;
          var userid = orderResult.userId;
          var userInfo = await getUserInfo({
            userid: orderresult.userId,
            paymentfields: 1,
          });
          //sendMail(email, userInfo.data.email, companyname+' - Refund Confirmation - '+ordertype, '<p>Your post has been declined. Your Amount will be refunded.</p>'  );
        }
      }
    }
  }
};
const updateClientstatus = async (postData) => {
  let id = postData.id;
  let status = postData.status;
  await clientCollection.findOneAndUpdate(
    {
      _id: id,
    },
    {
      $set: {
        status: status,
      },
    },
  );
  return {
    success: true,
    message: "Updated successfully",
  };
};
const notifyUser = async (postData) => {
  var notifytype = postData.notifytype; // 1 - like  //2 - follow  //3 - comment //4 - Approve posts
  var notifypostid = postData.notifypostid;
  var notifyfromuserid = postData.notifyfromuserid;
  var notifytouserid = postData.notifytouserid;
  var adminnotifycomments =
    typeof postData.adminnotifycomments != "undefined"
      ? postData.adminnotifycomments
      : "";
  if (typeof notifypostid != "undefined" && notifypostid != "") {
    var postresult = await postCollection.findOne({
      _id: notifypostid,
    });
    notifytouserid = postresult.userId;
  }
  if (typeof notifyfromuserid == "undefined" || notifyfromuserid == "") {
    notifyfromuserid = notifytouserid;
  }
  try {
    var userInfo = await getUserInfo({
      userid: notifytouserid,
      notifyfields: 1,
    });
    var notifylikes = userInfo.data.notifylikes;
    var notifycomments = userInfo.data.notifycomments;
    var notifyfollows = userInfo.data.notifyfollows;
    if (notifytype == 1) {
      if (typeof notifylikes == "undefined" || notifylikes == 0) {
        return false;
      }
    }
    if (notifytype == 2) {
      if (typeof notifyfollows == "undefined" || notifyfollows == 0) {
        return false;
      }
    }
    if (notifytype == 3) {
      if (typeof notifycomments == "undefined" || notifycomments == 0) {
        return false;
      }
    }
    if (
      notifyfromuserid != notifytouserid ||
      notifytype == 4 ||
      notifytype == 5
    ) {
      await notificationCollection.deleteMany({
        $and: [
          {
            notifyfromuserId: notifyfromuserid,
          },
          {
            notifytouserId: notifytouserid,
          },
          {
            notifypostId: notifypostid,
          },
          {
            notifytype: notifytype,
          },
        ],
      });
      const newnotification = new notificationCollection({
        notifyfromuserId: notifyfromuserid,
        notifytouserId: notifytouserid,
        notifypostId: notifypostid,
        notifytype: notifytype,
        notifycomments: adminnotifycomments,
        notifyviewed: 0,
        createddatetime: await commonfunctions.getCurrenttimeVal(),
      });
      newnotification.save();
    }
  } catch (error) {}
};
const getSuggestions = async (postData) => {
  var userid = postData.userid;
  var userdetail = await clientCollection.findOne({ _id: userid });
  var school = userdetail.school;
  var FollowNonExistusers = [];
  var FollowExistusers = [userdetail.username];
  //same school users
  var schoolusers = await clientCollection.find({ school: school });
  var getfollowers = await getFollowers({ userid: userid });
  //already followed no need
  var getfollowings = await getFollowings({ userid: userid });
  //blocked no need
  for (let key = 0; key < parseInt(getfollowings.data.length); key++) {
    FollowExistusers.push(getfollowings.data[key]["username"]);
  }
  //restrict blocked users
  var blockedlist = await blockedCollection.find({
    blockeduserId: userid,
  });
  for (let key = 0; key < parseInt(blockedlist.length); key++) {
    var userInfo = await getUserInfo({
      userid: blockedlist[key]["blockedbyuserId"],
    });
    FollowExistusers.push(userInfo.data.username);
  }
  ///get non following users from followers
  for (let key = 0; key < parseInt(getfollowers.data.length); key++) {
    if (
      (await inArray(getfollowers.data[key]["username"], FollowExistusers)) ==
      false
    ) {
      FollowNonExistusers.push(getfollowers.data[key]["username"]);
    }
  }
  for (let key = 0; key < parseInt(schoolusers.length); key++) {
    if (
      (await inArray(schoolusers[key]["username"], FollowExistusers)) == false
    ) {
      FollowNonExistusers.push(schoolusers[key]["username"]);
    }
  }
  var rows = await clientCollection
    .find({
      $and: [
        {
          username: {
            $in: FollowNonExistusers,
          },
        },
        {
          username: {
            $nin: FollowExistusers,
          },
        },
      ],
    })
    .limit(10);
  var returnData = [];
  for (let key = 0; key < parseInt(rows.length); key++) {
    var data = {
      username: rows[key]["username"],
      profilepicture: await commonfunctions.getImageExistsOrnot(
        "user",
        rows[key]["profilepicture"],
      ),
    };
    returnData.push(data);
  }
  return { success: true, data: returnData };
};
const getNotifications = async (postData) => {
  var userid = postData.userid;
  var limit = "";
  if (typeof postData.limit != "undefined") {
    limit = postData.limit;
  }
  var notificationresults = await notificationCollection
    .find({
      notifytouserId: userid,
    })
    .sort({ createddatetime: -1 })
    .limit(limit);
  var returndata = notificationresults;
  var returnData = [];
  for (let key = 0; key < parseInt(returndata.length); key++) {
    var userInfo = await getUserInfo({
      userid: returndata[key]["notifyfromuserId"],
    });
    var postInfo = await postCollection.findOne({
      _id: returndata[key]["notifypostId"],
    });
    var notifymessage;
    var thumbnail = "";
    var following = 0;
    var userprofilepicture = "";
    var link = "";
    if (returndata[key]["notifytype"] == 1) {
      userprofilepicture = await commonfunctions.getImageExistsOrnot(
        "user",
        userInfo.data.profilepicture,
      );
      notifymessage = " [[" + userInfo.data.username + "]] liked your post";
      thumbnail =
        postInfo != null && typeof postInfo.thumbnail != "undefined"
          ? await commonfunctions.getImageExistsOrnot(
              "post",
              postInfo.thumbnail,
            )
          : "";
      link = userInfo.data.username;
    }
    if (returndata[key]["notifytype"] == 2) {
      var checkcurrentuserfollowed = await follower_following.find({
        $and: [
          {
            userId: returndata[key]["notifyfromuserId"],
          },
          {
            followers: returndata[key]["notifytouserId"],
          },
        ],
      });
      following = checkcurrentuserfollowed.length;
      notifymessage = " [[" + userInfo.data.username + "]] followed you";
      userprofilepicture = await commonfunctions.getImageExistsOrnot(
        "user",
        userInfo.data.profilepicture,
      );
      link = userInfo.data.username;
    }
    if (returndata[key]["notifytype"] == 3) {
      notifymessage =
        " [[" + userInfo.data.username + "]] commented on your post";
      thumbnail =
        postInfo != null && typeof postInfo.thumbnail != "undefined"
          ? await commonfunctions.getImageExistsOrnot(
              "post",
              postInfo.thumbnail,
            )
          : "";
      userprofilepicture = await commonfunctions.getImageExistsOrnot(
        "user",
        userInfo.data.profilepicture,
      );
      link = userInfo.data.username;
    }
    if (returndata[key]["notifytype"] == 4) {
      notifymessage = "Alfakidz approved your post";
      thumbnail =
        postInfo != null && typeof postInfo.thumbnail != "undefined"
          ? await commonfunctions.getImageExistsOrnot(
              "post",
              postInfo.thumbnail,
            )
          : "";
      userprofilepicture = await commonfunctions.getImageExistsOrnot(
        "user",
        "noimage",
      );
    }
    if (returndata[key]["notifytype"] == 5) {
      notifymessage = "Alfakidz rejected your post";
      thumbnail =
        postInfo != null && typeof postInfo.thumbnail != "undefined"
          ? await commonfunctions.getImageExistsOrnot(
              "post",
              postInfo.thumbnail,
            )
          : "";
      userprofilepicture = await commonfunctions.getImageExistsOrnot(
        "user",
        "noimage",
      );
      if (
        typeof returndata[key]["notifycomments"] != "undefined" &&
        returndata[key]["notifycomments"].trim() != ""
      ) {
        notifymessage += " (" + returndata[key]["notifycomments"] + ")";
      }
    }
    var data = {
      link: link,
      timediff: await commonfunctions.getTimediffwithcurrent(
        returndata[key]["createddatetime"],
      ),
      createddatetime: await commonfunctions.convertTimeStampval(
        returndata[key]["createddatetime"],
      ),
      postid: returndata[key]["notifypostId"],
      username: userInfo.data.username,
      notifymessage: notifymessage,
      notifytype: returndata[key]["notifytype"],
      userprofilepicture: userprofilepicture,
      postthumbnail: thumbnail,
      postlink: returndata[key]["notifypostId"],
      following: following,
    };
    returnData.push(data);
  }
  return { success: true, data: returnData };
};
const checkBlockExists = async (postData) => {
  var result = await clientCollection.findOne(
    { username: postData.username },
    {
      _id: 1,
    },
  );
  var blockeduser = result._id;
  var blockedby = postData.userid;
  var result = await blockedCollection.findOne({
    $and: [
      {
        blockeduserId: blockeduser,
      },
      {
        blockedbyuserId: blockedby,
      },
    ],
  });
  if (result != null) {
    return { success: true };
  } else {
    return { success: false };
  }
};
const sendMessagerequest = async (postData) => {
  var result = await clientCollection.findOne(
    { username: postData.username },
    {
      _id: 1,
    },
  );
  var currentuser = postData.userid;
  var currentpageuser = result._id;
  const newmessagerequest = new messagerequestsCollection({
    senderuserId: currentuser,
    receiveruserId: currentpageuser,
    accepted: 0,
  });
  newmessagerequest.save();
  const newmessages = new messageCollection({
    senderuserId: currentuser,
    receiveruserId: currentpageuser,
  });
  newmessages.save().then(async (messagedata) => {
    const newconversation = new conversationCollection({
      messageId: messagedata._id,
      message: postData.requestmessage,
      senderuserId: currentuser,
      receiveruserId: currentpageuser,
      createddatetime: await commonfunctions.getCurrenttimeVal(),
      messageread: 0,
    });
    newconversation.save();
  });
  return { success: true };
};
const acceptMessagerequest = async (postData) => {
  var result = await clientCollection.findOne(
    { username: postData.username },
    {
      _id: 1,
    },
  );
  var currentuser = postData.userid;
  var currentpageuser = result._id;
  await messagerequestsCollection.findOneAndUpdate(
    {
      $and: [
        {
          senderuserId: currentpageuser,
        },
        {
          receiveruserId: currentuser,
        },
      ],
    },
    {
      $set: {
        accepted: 1,
      },
    },
  );
  return { success: true };
};
const checkMessagerequestExists = async (postData) => {
  var result = await clientCollection.findOne(
    { username: postData.username },
    {
      _id: 1,
    },
  );
  var currentuser = postData.userid;
  var currentpageuser = result._id;
  const presentrows = await messagerequestsCollection.findOne({
    $or: [
      {
        $and: [
          {
            senderuserId: currentuser,
          },
          {
            receiveruserId: currentpageuser,
          },
        ],
      },
      {
        $and: [
          {
            senderuserId: currentpageuser,
          },
          {
            receiveruserId: currentuser,
          },
        ],
      },
    ],
  });
  var type = "";
  if (presentrows === null) {
    type = "sr"; // send request
  } else {
    var accepted = parseInt(presentrows.accepted);
    if (
      accepted == parseInt(0) &&
      presentrows.receiveruserId.toString() === currentuser.toString()
    ) {
      type = "sra"; // show request accept
    }
    if (
      accepted == parseInt(0) &&
      presentrows.receiveruserId.toString() === currentpageuser.toString()
    ) {
      type = "srp"; // show request pending
    }
    if (accepted == parseInt(1)) {
      type = "sm"; // send message
    }
  }
  return { success: true, type: type };
};
const checkBlockbyExists = async (postData) => {
  var result = await clientCollection.findOne(
    { username: postData.username },
    {
      _id: 1,
    },
  );
  var blockedby = result._id;
  var blockeduser = postData.userid;
  var result = await blockedCollection.findOne({
    $and: [
      {
        blockeduserId: blockeduser,
      },
      {
        blockedbyuserId: blockedby,
      },
    ],
  });
  if (result != null) {
    return { success: true };
  } else {
    return { success: false };
  }
};
const updateBlock = async (postData) => {
  var result = await clientCollection.findOne(
    { username: postData.username },
    {
      _id: 1,
    },
  );
  var blockeduser = result._id;
  var blockedby = postData.userid;
  var result = await blockedCollection.find({
    $and: [
      {
        blockeduserId: blockeduser,
      },
      {
        blockedbyuserId: blockedby,
      },
    ],
  });
  if (parseInt(result.length) > parseInt(0)) {
    await blockedCollection.deleteMany({
      $and: [
        {
          blockeduserId: blockeduser,
        },
        {
          blockedbyuserId: blockedby,
        },
      ],
    });
  } else {
    const newblocked = new blockedCollection({
      blockeduserId: blockeduser,
      blockedbyuserId: blockedby,
    });
    newblocked.save();
  }
  return { success: true };
};
const getMessageNotifycounts = async (postData) => {
  var userid = postData.userid;
  var blockedbyusers = await commonfunctions.getBlockedbyusers(userid);
  var notificationresults = await notificationCollection.aggregate([
    {
      $match: {
        $and: [
          {
            notifytouserId: new ObjectId(userid),
          },
          {
            notifyviewed: 0,
          },
        ],
      },
    },
    {
      $group: {
        _id: {},
        notifycounts: {
          $sum: 1,
        },
      },
    },
    {
      $project: {
        notifycounts: 1,
        _id: 0,
      },
    },
  ]);
  var messageresults = await conversationCollection.aggregate([
    {
      $match: {
        $and: [
          {
            messageread: 0,
          },
          {
            receiveruserId: new ObjectId(userid),
          },
          {
            senderuserId: { $nin: blockedbyusers },
          },
        ],
      },
    },
    {
      $group: {
        _id: "$messageId",
        messagecounts: {
          $sum: 1,
        },
      },
    },
    {
      $project: {
        messagecounts: 1,
        _id: 0,
      },
    },
  ]);
  var notifycounts = 0;
  if (notificationresults[0] != null) {
    notifycounts = notificationresults[0].notifycounts;
  }
  return { ncount: notifycounts, mcount: messageresults.length, success: true };
};
const deletePost = async (postData) => {
  let _id = postData.id;
  let userId = postData.userid;
  await postCollection.findOneAndUpdate(
    {
      $and: [
        {
          _id: _id,
        },
        {
          userId: userId,
        },
      ],
    },
    {
      $set: {
        status: 2,
      },
    },
  );
  return {
    success: true,
    message: "Deleted successfully",
  };
};
/***get orders***/
const updatePaymentStatusPhonepe = async () => {
  var orderresult = await orderCollection.find({
    $and: [
      {
        transactionid: "",
      },
      {
        paymentstatus: 1,
      },
    ],
  });
  var orderresult = await orderCollection.find({});
  const paymentsettingsdata = await settingsAll();
  var phonepemode = paymentsettingsdata.data.phonepemode;
  if (phonepemode == "sandbox") {
    var apiurl = paymentsettingsdata.data.phonepesandboxapiurl;
    var merchantid = paymentsettingsdata.data.phonepesandboxmerchantid;
    var saltkey = paymentsettingsdata.data.phonepesandboxkey;
  }
  if (phonepemode == "live") {
    var apiurl = paymentsettingsdata.data.phonepeliveapiurl;
    var merchantid = paymentsettingsdata.data.phonepelivemerchantid;
    var saltkey = paymentsettingsdata.data.phonepelivekey;
  }
  for (let key = 0; key < parseInt(orderresult.length); key++) {
    var orderid = orderresult[key]._id;
    var x_verify =
      sha256("/pg/v1/status/" + merchantid + "/" + orderid + saltkey) + "###1";
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiurl + "pg/v1/status/" + merchantid + "/" + orderid,
      headers: {
        "X-Verify": x_verify,
        "X-MERCHANT-ID": merchantid,
        "Content-Type": "application/json",
      },
    };
    try {
      var paymentresponse = await axios.request(config).then((response) => {
        return response;
      });
      paymentresponse = paymentresponse.data;
      if (paymentresponse.code == "PAYMENT_SUCCESS") {
        payment_status = 1;
      }
      if (paymentresponse.code == "PAYMENT_ERROR") {
        payment_status = 2;
      }
      var transaction_id_from_payment = paymentresponse.data.transactionId;
      var payment_method_from_payment =
        paymentresponse.data.paymentInstrument.type;
      var update = {
        transactionid: transaction_id_from_payment,
        paymentstatus: payment_status,
        transactiondata: payment_method_from_payment,
      };
      await orderCollection.findOneAndUpdate(
        {
          _id: orderid,
        },
        {
          $set: update,
        },
      );
    } catch (error) {}
  }
  var refundorderresult = await orderCollection.find({
    $and: [
      {
        refundedid: {
          $ne: "",
        },
      },
      {
        refundstatus: "PAYMENT_PENDING",
      },
    ],
  });
  for (let key = 0; key < parseInt(refundorderresult.length); key++) {
    var orderid = refundorderresult[key]._id;
    var refundData = await refundCollection.findOne({ orderId: orderid });
    var merchanttransactionid = refundData._id;
    /*
     var x_verify=   sha256('/v3/transaction/'+merchantid+'/'+merchanttransactionid+saltkey)+'###1' ;
     let config = {
      method: 'get',
       url: apiurl+'v3/transaction/'+merchantid+'/'+orderid+'/status',
      headers: { 
        'X-Verify': x_verify, 
        'Content-Type': 'application/json'
      } 
    };
 */
    var x_verify =
      sha256(
        "/pg/v1/status/" + merchantid + "/" + merchanttransactionid + saltkey,
      ) + "###1";
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiurl + "pg/v1/status/" + merchantid + "/" + merchanttransactionid,
      headers: {
        "X-Verify": x_verify,
        "Content-Type": "application/json",
      },
    };
    try {
      var response = await axios.request(config).then((response) => {
        return response.data;
      });
      var refundstatus = response.data.responseCode;
      var update = {
        refundstatus: refundstatus,
      };
      await orderCollection.findOneAndUpdate(
        {
          _id: orderid,
        },
        {
          $set: update,
        },
      );
    } catch (error) {}
  }
};
const updatePaymentStatus = async () => {
  var orderresult = await orderCollection.find({
    $and: [
      {
        transactionid: "",
      },
      {
        paymentstatus: 1,
      },
    ],
  });
  const paymentsettingsdata = await settingsAll();
  var paymentmode = paymentsettingsdata.data.paymentmode;
  for (let key = 0; key < parseInt(orderresult.length); key++) {
    var orderid = orderresult[key]._id;
    if (paymentmode == "sandbox") {
      var apiurl =
        paymentsettingsdata.data.paymentsandboxapiurl +
        "/orders/" +
        orderid +
        "/payments";
      var username = paymentsettingsdata.data.paymentsandboxusername;
      var password = paymentsettingsdata.data.paymentsandboxpassword;
    }
    if (paymentmode == "live") {
      var apiurl =
        paymentsettingsdata.data.paymentliveapiurl +
        "/orders/" +
        orderid +
        "/payments";
      var username = paymentsettingsdata.data.paymentliveusername;
      var password = paymentsettingsdata.data.paymentlivepassword;
    }
    let data = JSON.stringify({
      order_id: orderid,
    });
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: apiurl,
      headers: {
        "X-Client-Id": username,
        "X-Client-Secret": password,
        "X-Api-Version": "2022-01-01",
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      data: data,
    };
    var response = await axios.request(config).then((response) => {
      return response;
    });
    var paymentresponse = response.data;
    var payment_method = JSON.stringify(paymentresponse[0].payment_method);
    var transactionid = paymentresponse[0].cf_payment_id;
    var update = {
      transactionid: transactionid,
      paymentstatus: payment_status,
      transactiondata: payment_method,
    };
    await orderCollection.findOneAndUpdate(
      {
        _id: orderid,
      },
      {
        $set: update,
      },
    );
  }
  var refundorderresult = await orderCollection.find({
    $and: [
      {
        refundedid: {
          $ne: "",
        },
      },
      {
        refundstatus: "PENDING",
      },
    ],
  });
  if (paymentmode == "sandbox") {
    var username = paymentsettingsdata.data.paymentsandboxusername;
    var password = paymentsettingsdata.data.paymentsandboxpassword;
  }
  if (paymentmode == "live") {
    var username = paymentsettingsdata.data.paymentliveusername;
    var password = paymentsettingsdata.data.paymentlivepassword;
  }
  for (let key = 0; key < parseInt(refundorderresult.length); key++) {
    var orderid = refundorderresult[key]._id;
    if (paymentmode == "sandbox") {
      var apiurl =
        paymentsettingsdata.data.paymentsandboxapiurl +
        "/orders/" +
        orderid +
        "/refunds";
    }
    if (paymentmode == "live") {
      var apiurl =
        paymentsettingsdata.data.paymentliveapiurl +
        "/orders/" +
        orderid +
        "/refunds";
    }
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: apiurl,
      headers: {
        "X-Client-Id": username,
        "X-Client-Secret": password,
        "X-Api-Version": "2023-08-01",
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    };
    var response = await axios.request(config).then((response) => {
      return response;
    });
    var refundstatus = response.data[0].refund_status;
    var update = {
      refundstatus: refundstatus,
    };
    await orderCollection.findOneAndUpdate(
      {
        _id: orderid,
      },
      {
        $set: update,
      },
    );
  }
};
const getOrders = async (postData) => {
  //  await updatePaymentStatus();
  await updatePaymentStatusPhonepe();
  var filter = {};
  if (typeof postData.admin != "undefined" && postData.admin == 1) {
    if (typeof postData.posttype != "undefined") {
      filter = {
        posttype: postData.posttype,
      };
    }
  } else {
    filter = {
      userId: postData.userid,
    };
  }
  let perPage = postData.perpage;
  let currentPage = postData.currentpage;
  var sort = {
    createddatetime: -1,
  };
  let TotalRows = await orderCollection.find(filter);
  var rows = await orderCollection
    .find(filter)
    .sort(sort)
    .skip((currentPage - 1) * perPage)
    .limit(perPage);
  var returnData = [];
  for (let key = 0; key < parseInt(rows.length); key++) {
    await createInvoice({ orderid: rows[key]["_id"] });
    var userphone = (useremail = "");
    if (typeof postData.admin != "undefined" && postData.admin == 1) {
      var userinfo = await getUserInfo({
        userid: rows[key]["userId"],
        contact: 1,
      });
      useremail = userinfo.data.email;
      userphone = userinfo.data.mobile;
    } else {
      var userinfo = await getUserInfo({
        userid: rows[key]["userId"],
      });
    }
    var postinfo = await postCollection.findOne({
      _id: rows[key]["postId"],
    });
    var paymentstatus = "";
    if (rows[key]["paymentstatus"] == 1) {
      paymentstatus = "Success";
    } else if (rows[key]["paymentstatus"] == 2) {
      paymentstatus = "Failed";
    } else if (rows[key]["paymentstatus"] == 3) {
      paymentstatus = "Cancelled";
    } else {
      paymentstatus = "Pending";
    }
    var transactionid = "-";
    if (
      typeof rows[key]["transactionid"] != "undefined" &&
      rows[key]["transactionid"] != ""
    ) {
      transactionid = rows[key]["transactionid"];
    }
    var poststatus =
      typeof postinfo != "undefined" && postinfo != null ? postinfo.status : 0;
    var postthumbnail =
      typeof postinfo != "undefined" && postinfo != null
        ? await commonfunctions.getImageExistsOrnot("post", postinfo.thumbnail)
        : await commonfunctions.getImageExistsOrnot("post", "imagenotexists");
    var posttopic =
      typeof postinfo != "undefined" && postinfo != null ? postinfo.topic : " ";
    var price = rows[key]["price"];
    if (postinfo.status == "1") {
      var poststatus = "Active";
    }
    if (postinfo.status == "2") {
      var poststatus = "Rejected";
    }
    if (postinfo.status == "0") {
      var poststatus = "Pending";
    }
    var invoicelink = "";
    if (rows[key]["paymentstatus"] == 1) {
      invoicelink =
        (await commonfunctions.getInvoiceUrl()) +
        rows[key]["ordernumber"] +
        ".pdf";
    }
    var data = {
      createddatetime: await commonfunctions.convertTimeStampval(
        rows[key]["createddatetime"],
      ),
      user: userinfo.data !== null ? userinfo.data.username : "",
      userphone: userphone,
      useremail: useremail,
      transactionid: transactionid,
      price: price,
      paymentstatus: paymentstatus,
      adstatus: poststatus,
      postid: rows[key]["postId"],
      thumbnail: postthumbnail,
      topic: posttopic,
      posttype: rows[key]["posttype"],
      refundstatus:
        rows[key]["refundstatus"] != "" &&
        typeof rows[key]["refundstatus"] != "undefined"
          ? rows[key]["refundstatus"]
          : "-",
      ordernumber: rows[key]["ordernumber"],
      invoicelink: invoicelink,
    };
    returnData.push(data);
  }
  return {
    count: TotalRows.length,
    success: true,
    data: returnData,
  };
};
/***get orders***/
/***admin notification***/
const updateadminNotificationViewed = async (postData) => {
  await adminnotificationCollection.updateMany({
    $set: {
      notifyviewed: 1,
    },
  });
  return {
    success: true,
  };
};
const notifyAdmin = async (postData) => {
  var notifytype = postData.notifytype; // 1 - newuteacher // 2- new student  //3 - new post  //4 - new ad  //  5 - enquiry //6 - new challenge
  var notifypostid = postData.notifypostid;
  var notifyfromuserid = postData.notifyfromuserid;
  const newnotification = new adminnotificationCollection({
    notifyfromuserId: notifyfromuserid,
    notifypostId: notifypostid,
    notifytype: notifytype,
    notifyviewed: 0,
    createddatetime: await commonfunctions.getCurrenttimeVal(),
  });
  newnotification.save();
};
const getAdminNotifycounts = async (postData) => {
  var notificationresults = await adminnotificationCollection.aggregate([
    {
      $match: {
        notifyviewed: 0,
      },
    },
    {
      $group: {
        _id: {},
        notifycounts: {
          $sum: 1,
        },
      },
    },
    {
      $project: {
        notifycounts: 1,
        _id: 0,
      },
    },
  ]);
  var notifycounts = 0;
  if (notificationresults[0] != null) {
    notifycounts = notificationresults[0].notifycounts;
  }
  return { count: notifycounts, success: true };
};
const getAdminnotifications = async (postData) => {
  //var userid =  postData.userid;
  var notificationresults = await adminnotificationCollection
    .find()
    .sort({ createddatetime: -1 })
    .limit(20);
  var returndata = notificationresults;
  var returnData = [];
  for (let key = 0; key < parseInt(returndata.length); key++) {
    var userInfo = await getUserInfo({
      userid: returndata[key]["notifyfromuserId"],
    });
    var postInfo = await postCollection.findOne({
      _id: returndata[key]["notifypostId"],
    });
    var notifymessage;
    if (returndata[key]["notifytype"] == 1) {
      notifymessage = userInfo.data.username + " ( Teacher ) registered";
    }
    if (returndata[key]["notifytype"] == 2) {
      notifymessage = userInfo.data.username + "  ( Student ) registered";
    }
    if (returndata[key]["notifytype"] == 3) {
      notifymessage = userInfo.data.username + " created a new post";
    }
    if (returndata[key]["notifytype"] == 4) {
      notifymessage =
        userInfo.data != null
          ? userInfo.data.username + " created a new ad"
          : "";
    }
    if (
      returndata[key]["notifytype"] == 5 &&
      typeof returndata[key]["notifyfromuserId"] != "undefined"
    ) {
      notifymessage = userInfo.data.username + " created a inquiry";
    }
    if (returndata[key]["notifytype"] == 6) {
      notifymessage = userInfo.data.username + " submitted a post to challenge";
    }
    var username = userInfo.data != null ? userInfo.data.username : "";
    var userprofilepicture =
      userInfo.data != null ? userInfo.data.profilepicture : "";
    var data = {
      timediff: await commonfunctions.getTimediffwithcurrent(
        returndata[key]["createddatetime"],
      ),
      createddatetime: await commonfunctions.convertTimeStampval(
        returndata[key]["createddatetime"],
      ),
      postid: returndata[key]["notifypostId"],
      username: username,
      notifymessage: notifymessage,
      notifytype: returndata[key]["notifytype"],
      userprofilepicture: userprofilepicture,
    };
    returnData.push(data);
  }
  return { success: true, data: returnData };
};
/***admin notification***/
const checkChallengepostvote = async (postData) => {
  var userid = postData.userid;
  var postid = postData.postid;
  var challengeid = postData.challengeid;
  var totalvotes = await challengespostvotesCollection.find({
    $and: [
      {
        challengeId: challengeid,
      },
      {
        postId: postid,
      },
      {
        voteruserId: userid,
      },
    ],
  });
  var postinfo = await postCollection.find({
    $and: [
      {
        _id: postid,
      },
      {
        userId: userid,
      },
    ],
  });
  return {
    success: true,
    showsubmitvote:
      totalvotes.length == 0 && postinfo.length == 0 ? true : false,
    showaskvote: postinfo.length == 1 ? true : false,
  };
};
const postSubmitvote = async (postData) => {
  var userid = postData.userid;
  var postid = postData.postid;
  var challengeid = postData.challengeid;
  const newchallengepostvote = await new challengespostvotesCollection({
    challengeId: challengeid,
    postId: postid,
    voteruserId: userid,
    createddatetime: await commonfunctions.getCurrenttimeVal(),
  }).save();
  //  newchallengepostvote;
  let totalvotes = await challengespostvotesCollection.find({ postId: postid });
  await postCollection.findOneAndUpdate(
    {
      _id: postid,
    },
    {
      $set: {
        postvotes: totalvotes.length,
      },
    },
  );
  return {
    success: true,
    message: "Submitted successfully",
  };
};

const postSubmitGuestvote = async (postData) => {
  var phonenumber = postData.phonenumber;
  var postid = postData.postid;
  var challengeid = postData.challengeid;

  if (phonenumber == null || phonenumber == "") {
    return {
      success: false,
      message: "Please enter mobile number",
    };
  }
  var checkvoteexists = await challengespostvotesCollection.findOne({
    challengeId: challengeid,
    postId: postid,
    phonenumber: phonenumber,
  });

  if (checkvoteexists != null) {
    return {
      success: false,
      message: "Sorry, you have already submitted your vote.",
    };
  }

  const newchallengepostvote = await new challengespostvotesCollection({
    challengeId: challengeid,
    postId: postid,
    phonenumber: phonenumber,
    createddatetime: await commonfunctions.getCurrenttimeVal(),
  }).save();
  //  newchallengepostvote;
  let totalvotes = await challengespostvotesCollection.find({ postId: postid });
  await postCollection.findOneAndUpdate(
    {
      _id: postid,
    },
    {
      $set: {
        postvotes: totalvotes.length,
      },
    },
  );
  return {
    success: true,
    message: "Submitted successfully",
  };
};

const submitChallengepost = async (postData) => {
  var userid = postData.userid;
  var userInfo = await getUserInfo({
    userid: userid,
    paymentfields: 1,
  });
  var youtubeurllink = await commonfunctions.getAlteredYoutubeUrlLink(
    postData.youtubeurllink,
  );
  var checkyoutubelinkexists = await postCollection.findOne({
    youtubeurllink: youtubeurllink,
  });
  if (checkyoutubelinkexists != null) {
    return {
      success: false,
      message: "Video Already Exists",
    };
  }
  //createddatetime
  //Auto Thumbnail if not uploaded
  const imageUrl = await commonfunctions.getImagePostThumbnailbyUrl(
    postData.youtubeurllink,
  );
  const imageName =
    Date.now() + "-" + Math.floor(Math.random() * 100000000 + 1) + ".jpg";
  const imageStorage = postfolderStorage + imageName;
  const file = fs.createWriteStream(imageStorage);
  https
    .get(imageUrl, (response) => {
      response.pipe(file);
      file.on("finish", () => {
        file.close();
      });
    })
    .on("error", (err) => {});
  if (postData.thumbnail == "" || typeof postData.thumbnail == "undefined") {
    postData.thumbnail = imageName;
  }
  //Auto Thumbnail if not uploaded
  const newpost = new postCollection({
    userId: userid,
    topic: postData.topic,
    caption: postData.caption,
    youtubeurllink: youtubeurllink,
    thumbnail: postData.thumbnail,
    advertisement: 0,
    challenge: 1,
    createddatetime: await commonfunctions.getCurrenttimeVal(),
    status: 0,
    paid: 0,
  });
  newpost.save();
  const newchallengesubmission = new challengesubmissionsCollection({
    challengeId: postData.challengeid,
    postId: newpost._id,
  });
  newchallengesubmission.save();
  /***admin notification***/
  //await notifyAdmin({'notifytype': 6, notifyfromuserid : userid , notifypostid :newpost._id  })
  /***admin notification***/
  const paymentsettingsdata = await settingsAll();
  var ordernumber = await commonfunctions.getRandomnumber();
  const neworder = new orderCollection({
    postId: newpost._id,
    userId: userid,
    paymentstatus: 0,
    ordernumber: ordernumber,
    price: paymentsettingsdata.data.challengefees,
    createddatetime: await commonfunctions.getCurrenttimeVal(),
    expirydatetime: createddatetime,
    posttype: "challenge",
  });
  neworder.save().then(async (orderdata) => {
    return {
      data: orderdata,
    };
  });
  //Cashfree
  /*
var paymentmode = paymentsettingsdata.data.paymentmode;
if(paymentmode == 'sandbox'){
 var apiurl = paymentsettingsdata.data.paymentsandboxapiurl+'/orders';
var username = paymentsettingsdata.data.paymentsandboxusername;
var password = paymentsettingsdata.data.paymentsandboxpassword;
}
if(paymentmode == 'live'){
 var apiurl = paymentsettingsdata.data.paymentliveapiurl+'/orders/'
var username = paymentsettingsdata.data.paymentliveusername;
var password = paymentsettingsdata.data.paymentlivepassword;
}
 let data = JSON.stringify({
  "order_id": neworder._id,
  "order_amount":paymentsettingsdata.data.challengefees,
  "order_currency": "INR",
  "customer_details": {
    "customer_id": userInfo.data.username,
    "customer_name": userInfo.data.username,
    "customer_email": userInfo.data.email,
    "customer_phone": userInfo.data.mobile
  },
  "order_meta": {
    "return_url": frontUrl+  "order-return/"+neworder._id ,
    "notify_url":frontUrl+ "order-return/"+neworder._id 
  }
});
let config = {
  method: 'post',
  maxBodyLength: Infinity,
  url: apiurl,
  headers: { 
    'X-Client-Id': username, 
    'X-Client-Secret': password, 
    'X-Api-Version': '2022-01-01', 
    'Accept': 'application/json', 
    'Content-Type': 'application/json'
  },
  data : data
};
 var response =await axios.request(config)
.then((response) => {
   return response 
})
response = (response.data)
var paymentredirecturl = response.payment_link
 */
  //Phonepe challenge//
  var phonepemode = paymentsettingsdata.data.phonepemode;
  if (phonepemode == "sandbox") {
    var apiurl = paymentsettingsdata.data.phonepesandboxapiurl;
    var username = paymentsettingsdata.data.phonepesandboxmerchantid;
    var password = paymentsettingsdata.data.phonepesandboxkey;
  }
  if (phonepemode == "live") {
    var apiurl = paymentsettingsdata.data.phonepeliveapiurl;
    var username = paymentsettingsdata.data.phonepelivemerchantid;
    var password = paymentsettingsdata.data.phonepelivekey;
  }
  var amount = paymentsettingsdata.data.challengefees * 100;
  var body =
    '{"merchantId": "' +
    username +
    '", "merchantTransactionId": "' +
    neworder._id +
    '", "merchantUserId": "' +
    userid +
    '", "amount": ' +
    amount +
    ', "redirectUrl": "' +
    frontUrl +
    "order-return/" +
    neworder._id +
    '", "redirectMode": "REDIRECT", "callbackUrl": "' +
    frontUrl +
    "order-return/" +
    neworder._id +
    '", "mobileNumber": "' +
    userInfo.data.mobile +
    '", "paymentInstrument": { "type": "PAY_PAGE" }}';
  var bodyencoded = Buffer.from(body).toString("base64");
  var x_verify = sha256(bodyencoded + "/pg/v1/pay" + password) + "###1";
  let data = JSON.stringify({ request: bodyencoded });
  let config = {
    method: "post",
    url: apiurl + "pg/v1/pay",
    headers: {
      "X-Verify": x_verify,
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    var response = await axios.request(config).then((response) => {
      var responsedata = response.data.data;
      var redirectresponse = responsedata.instrumentResponse;
      return redirectresponse;
    });
  } catch (error) {
    console.log(error);
  }

  var paymentredirecturl = response.redirectInfo.url;
  //Phonepe challenge//
  await commonfunctions.updateAdminnewentries("challenges");
  return {
    success: true,
    redirect: paymentredirecturl,
    message: "Created successfully",
  };
};
const broadcastVoteRequestMessage = async (postData) => {
  var followers = await follower_following.find({ userId: postData.userid });
  var returndata = followers;
  for (let key = 0; key < parseInt(followers.length); key++) {
    var userInfo = await getUserInfo({
      userid: returndata[key]["followers"],
    });
    username = userInfo.data.username;
    await askVoteRequestMessage({
      username: username,
      userid: postData.userid,
      message: postData.message,
    });
  }
  return {
    success: true,
    message: "Sent successfully",
  };
};
const askVoteRequestMessage = async (postData) => {
  var receiver = await clientCollection.findOne(
    { username: postData.username },
    {
      _id: 1,
    },
  );
  var from = postData.userid;
  var to = receiver._id;
  var presentrows = await messageCollection.findOne({
    $or: [
      {
        $and: [
          {
            senderuserId: from,
          },
          {
            receiveruserId: to,
          },
        ],
      },
      {
        $and: [
          {
            senderuserId: to,
          },
          {
            receiveruserId: from,
          },
        ],
      },
    ],
  });
  if (presentrows != null) {
    newmessages = presentrows;
    const newconversation = new conversationCollection({
      messageId: newmessages._id,
      message: postData.message,
      senderuserId: from,
      receiveruserId: to,
      createddatetime: await commonfunctions.getCurrenttimeVal(),
      messageread: 0,
    });
    newconversation.save();
  } else {
    var existmessagerequestrows = await messagerequestsCollection.findOne({
      $or: [
        {
          $and: [
            {
              senderuserId: from,
            },
            {
              receiveruserId: to,
            },
          ],
        },
        {
          $and: [
            {
              senderuserId: to,
            },
            {
              receiveruserId: from,
            },
          ],
        },
      ],
    });
    if (existmessagerequestrows != null) {
      const newmessages = new messageCollection({
        senderuserId: from,
        receiveruserId: to,
      });
      newmessages.save().then(async (messagedata) => {
        const newconversation = new conversationCollection({
          messageId: messagedata._id,
          message: postData.message,
          senderuserId: from,
          receiveruserId: to,
          createddatetime: await commonfunctions.getCurrenttimeVal(),
          messageread: 0,
        });
        newconversation.save();
      });
    } else {
      const newmessagerequest = new messagerequestsCollection({
        senderuserId: from,
        receiveruserId: to,
        accepted: 0,
      });
      newmessagerequest.save();
      const newmessages = new messageCollection({
        senderuserId: from,
        receiveruserId: to,
      });
      newmessages.save().then(async (messagedata) => {
        const newconversation = new conversationCollection({
          messageId: messagedata._id,
          message: postData.message,
          senderuserId: from,
          receiveruserId: to,
          createddatetime: await commonfunctions.getCurrenttimeVal(),
          messageread: 0,
        });
        newconversation.save();
      });
    }
  }
  return {
    success: true,
    message: "Sent successfully",
  };
};
const deleteProfile = async (postData) => {
  let id = postData.userid;
  await clientCollection.findOneAndUpdate(
    {
      _id: id,
    },
    {
      $set: {
        status: 0,
      },
    },
  );
  return {
    success: true,
    message: "Deleted successfully",
  };
};
const getBlog = async (postData) => {
  if (typeof postData.url != "undefined" && postData.url != "") {
    var blogresult = await blogCollection.findOne({ url: postData.url });
    var picture = await commonfunctions.getImageExistsOrnot(
      "blog",
      blogresult["image"],
    );
    var returnData = {
      title: blogresult["title"],
      shortdescription: blogresult["shortdescription"],
      description: blogresult["description"],
      url: blogresult["url"],
      created: await commonfunctions.convertTimeStampval(
        blogresult["createddatetime"],
      ),
      createdby: blogresult["createdby"],
      image: picture,
    };
    console.log(returndata);
  } else {
    var blogresults = await blogCollection
      .find()
      .sort({ createddatetime: -1 })
      .limit(10);
    var returndata = blogresults;
    var returnData = [];
    for (let key = 0; key < parseInt(returndata.length); key++) {
      var picture = await commonfunctions.getImageExistsOrnot(
        "blog",
        returndata[key]["image"],
      );
      var data = {
        title: returndata[key]["title"],
        shortdescription: returndata[key]["shortdescription"],
        description: returndata[key]["description"],
        url: returndata[key]["url"],
        created: await commonfunctions.convertTimeStampval(
          returndata[key]["createddatetime"],
        ),
        createdby: returndata[key]["createdby"],
        image: picture,
      };
      returnData.push(data);
    }
  }
  return {
    success: true,
    data: returnData,
    message: "Fetched",
    count: returnData.length,
  };
};

const createNewChallenge = async (challengeData) => {
  try {
    const currentTime = await commonfunctions.getCurrenttimeVal();

    // Calculate enddatetime based on duration string (e.g., '24 Hours', '3 Days', etc.)
    let durationHours = 72; // default 3 days
    if (challengeData.duration === "24 Hours") durationHours = 24;
    else if (challengeData.duration === "3 Days") durationHours = 72;
    else if (challengeData.duration === "7 Days") durationHours = 168;
    else if (challengeData.duration === "2 Weeks") durationHours = 336;

    const startDate = new Date();
    const endDate = new Date(
      startDate.getTime() + durationHours * 60 * 60 * 1000,
    );

    const newChallenge = new challengesCollection({
      title: challengeData.title,
      url: challengeData.mediaUrl || "", // File name or media URL uploaded
      startdatetime: startDate.toISOString(),
      enddatetime: endDate.toISOString(),
      createddatetime: currentTime,
      status: 1, // 1 = Active, 0 = Inactive
      prize: challengeData.prize || "",
      current: 1,
    });

    const savedChallenge = await newChallenge.save();

    // Update admin notification / stats if required
    try {
      if (challengeData.userid) {
        await notifyAdmin({
          notifytype: 4, // type for challenge creation
          notifyfromuserid: challengeData.userid,
          notifypostid: savedChallenge._id,
        });
      }
      await commonfunctions.updateAdminnewentries("challenges");
    } catch (notifyErr) {
      console.warn("Notification error:", notifyErr);
    }

    return {
      success: true,
      message: "Challenge created successfully!",
      data: savedChallenge,
    };
  } catch (error) {
    console.error("createNewChallenge error:", error);
    return {
      success: false,
      message: "Failed to create challenge",
    };
  }
};

const updateSaves = async (postData) => {
  try {
    const Challenge =
      mongoose.models.challengeCollection ||
      mongoose.model("challengeCollection");
    const saveCollection =
      mongoose.models.savedlists || mongoose.model("savedlists");

    const rawUserId = postData?.userId || postData?.userid;
    const rawPostId = postData?.postId || postData?.postid;

    if (!rawUserId || !rawPostId) {
      return { success: false, message: "userId and postId are required" };
    }

    const userId = new mongoose.Types.ObjectId(rawUserId);
    const postId = new mongoose.Types.ObjectId(rawPostId);

    // Check if already saved
    const existingSave = await saveCollection.findOne({ userId, postId });

    if (existingSave) {
      // --- UNSAVE ---
      await saveCollection.deleteOne({ _id: existingSave._id });

      // Decrement savesCount
      const updated = await Challenge.findByIdAndUpdate(
        postId,
        { $inc: { savesCount: -1 } },
        { new: true },
      );

      return {
        success: true,
        message: "Unsaved successfully",
        data: {
          isSaved: false,
          savesCount: Math.max(0, updated?.savesCount || 0),
        },
      };
    } else {
      // --- SAVE ---
      const newSave = new saveCollection({
        userId,
        postId,
        createddatetime: new Date().toString(),
      });
      await newSave.save();

      // Increment savesCount
      const updated = await Challenge.findByIdAndUpdate(
        postId,
        { $inc: { savesCount: 1 } },
        { new: true },
      );

      return {
        success: true,
        message: "Saved successfully",
        data: {
          isSaved: true,
          savesCount: updated?.savesCount || 1,
        },
      };
    }
  } catch (error) {
    console.error("Error in updateSaves:", error);
    throw error;
  }
};

// // ================= 2. ADD COMMENT =================
// const addComment = async (postData) => {
//   try {
//     const Challenge =
//       mongoose.models.challengeCollection ||
//       mongoose.model("challengeCollection");
//     const commentCollection =
//       mongoose.models.comments || mongoose.model("comments");

//     const rawUserId = postData?.userId || postData?.userid;
//     const rawPostId = postData?.postId || postData?.postid;
//     const commentText = postData?.comments || postData?.comment;

//     if (!rawUserId || !rawPostId || !commentText) {
//       return {
//         success: false,
//         message: "userId, postId, and comments are required",
//       };
//     }

//     const userId = new mongoose.Types.ObjectId(rawUserId);
//     const postId = new mongoose.Types.ObjectId(rawPostId);

//     // 1. Create Comment
//     const newComment = new commentCollection({
//       userId,
//       postId,
//       comments: commentText,
//       status: 1,
//       createddatetime: new Date().toISOString(),
//     });
//     await newComment.save();

//     // 2. Increment commentsCount on Challenge
//     await Challenge.findByIdAndUpdate(postId, { $inc: { commentsCount: 1 } });

//     // 3. Return comment with user info populated
//     const populated = await commentCollection
//       .findById(newComment._id)
//       .populate({
//         path: "userId",
//         select: "name avatar profilepicture",
//       });

//     return {
//       success: true,
//       message: "Comment added successfully",
//       data: populated || newComment,
//     };
//   } catch (error) {
//     console.error("Error in addComment:", error);
//     throw error;
//   }
// };

// const getComments = async (postId) => {
//   try {
//     const commentCollection =
//       mongoose.models.comments || mongoose.model("comments");

//     // 1. Added .lean() so we can modify the objects directly
//     const comments = await commentCollection
//       .find({ postId: new mongoose.Types.ObjectId(postId), status: 1 })
//       .populate({
//         path: "userId",
//         select: "name avatar profilepicture",
//       })
//       .sort({ _id: -1 })
//       .lean();

//     // 2. Resolve image URLs for each comment's user
//     const formattedComments = await Promise.all(
//       comments.map(async (comment) => {
//         if (comment.userId) {
//           const pic = comment.userId.profilepicture || comment.userId.avatar;
//           const fullImageUrl = await commonfunctions.getImageExistsOrnot("user", pic);

//           comment.userId.profilepicture = fullImageUrl;
//           comment.userId.avatar = fullImageUrl;
//         }
//         return comment;
//       })
//     );

//     return {
//       success: true,
//       data: formattedComments,
//     };
//   } catch (error) {
//     console.error("Error in getComments:", error);
//     throw error;
//   }
// };

// ================= 1. ADD COMMENT =================
const addComment = async (postData) => {
  try {
    const Challenge =
      mongoose.models.challengeCollection ||
      mongoose.model("challengeCollection");
    const commentCollection =
      mongoose.models.comments || mongoose.model("comments");

    const rawUserId = postData?.userId || postData?.userid;
    const rawPostId = postData?.postId || postData?.postid;
    const commentText = postData?.comments || postData?.comment;
    const parentId = postData?.parentId
      ? new mongoose.Types.ObjectId(postData.parentId)
      : null;

    if (!rawUserId || !rawPostId || !commentText) {
      return {
        success: false,
        message: "userId, postId, and comments are required",
      };
    }

    const userId = new mongoose.Types.ObjectId(rawUserId);
    const postId = new mongoose.Types.ObjectId(rawPostId);

    // 1. Create Comment / Reply
    const newComment = new commentCollection({
      userId,
      postId,
      parentId,
      comments: commentText,
      status: 1,
      createddatetime: new Date().toISOString(),
    });
    await newComment.save();

    // 2. Increment post comments count
    await Challenge.findByIdAndUpdate(postId, { $inc: { commentsCount: 1 } });

    // 3. Populate user info and resolve image
    const populated = await commentCollection
      .findById(newComment._id)
      .populate({
        path: "userId",
        select: "name avatar profilepicture",
      })
      .lean();

    if (populated?.userId) {
      const pic = populated.userId.profilepicture || populated.userId.avatar;
      const fullUrl = await commonfunctions.getImageExistsOrnot("user", pic);
      populated.userId.profilepicture = fullUrl;
      populated.userId.avatar = fullUrl;
    }

    return {
      success: true,
      message: "Comment added successfully",
      data: populated,
    };
  } catch (error) {
    console.error("Error in addComment:", error);
    throw error;
  }
};

// ================= 2. GET COMMENTS (Organized with Replies) =================
const getComments = async (postId) => {
  try {
    const commentCollection =
      mongoose.models.comments || mongoose.model("comments");

    const allComments = await commentCollection
      .find({ postId: new mongoose.Types.ObjectId(postId), status: 1 })
      .populate({
        path: "userId",
        select: "name avatar profilepicture",
      })
      .sort({ _id: -1 })
      .lean();

    // 1. Format image URLs for all comments
    const formatted = await Promise.all(
      allComments.map(async (c) => {
        if (c.userId) {
          const pic = c.userId.profilepicture || c.userId.avatar;
          const fullImageUrl = await commonfunctions.getImageExistsOrnot(
            "user",
            pic,
          );
          c.userId.profilepicture = fullImageUrl;
          c.userId.avatar = fullImageUrl;
        }
        c.replies = [];
        return c;
      }),
    );

    // 2. Nest replies under their parent comments
    const commentMap = {};
    const rootComments = [];

    formatted.forEach((c) => {
      commentMap[c._id.toString()] = c;
    });

    formatted.forEach((c) => {
      if (c.parentId) {
        const parent = commentMap[c.parentId.toString()];
        if (parent) {
          parent.replies.push(c); // Add under parent
        }
      } else {
        rootComments.push(c); // Root level comment
      }
    });

    return {
      success: true,
      data: rootComments,
    };
  } catch (error) {
    console.error("Error in getComments:", error);
    throw error;
  }
};

const updateViews = async (postData) => {
  try {
    const Challenge =
      mongoose.models.challengeCollection ||
      mongoose.model("challengeCollection");

    const rawPostId = postData?.postId || postData?.postid;
    if (!rawPostId) {
      return { success: false, message: "postId is required" };
    }

    const postId = new mongoose.Types.ObjectId(rawPostId);

    // Increment viewsCount by 1 atomically
    const updated = await Challenge.findByIdAndUpdate(
      postId,
      { $inc: { viewsCount: 1 } },
      { new: true },
    );

    return {
      success: true,
      message: "View counted",
      data: {
        viewsCount: updated?.viewsCount || 0,
      },
    };
  } catch (error) {
    console.error("Error in updateViews:", error);
    throw error;
  }
};
const getDiscoverUsers = async (postData) => {
  try {
    const currentUserId = postData.userid;

    // 1. Get list of users the current user already follows
    const currentFollowings = await follower_following.find({
      followers: currentUserId,
    });
    const followedIds = currentFollowings.map((f) => f.userId.toString());

    // 2. Find real users from `clients` collection (excluding the current user)
    const users = await clientCollection
      .find(
        {
          _id: { $ne: new mongoose.Types.ObjectId(currentUserId) },
          status: 1, // only active users
        },
        {
          _id: 1,
          name: 1,
          username: 1,
          profilepicture: 1,
        },
      )
      .limit(30)
      .lean();

    // 3. Resolve profile pictures using your existing commonfunctions
    const returnData = [];
    for (let user of users) {
      let profilePic = "";
      if (user.profilepicture) {
        profilePic = await commonfunctions.getImageExistsOrnot(
          "user",
          user.profilepicture,
        );
      }

      returnData.push({
        _id: user._id.toString(),
        name: user.name || user.username,
        username: user.username,
        profilepicture: profilePic || user.profilepicture,
        isFollowing: followedIds.includes(user._id.toString()),
      });
    }

    return {
      success: true,
      data: returnData,
      message: "Users fetched successfully",
    };
  } catch (error) {
    console.error("Error in getDiscoverUsers:", error);
    return { success: false, data: [], message: "Database query failed" };
  }
};

const getSaved = async (postData) => {
  let userid = postData.userid;

  // 1. Find saved posts for this user in saveCollection
  let savedRecords = await saveCollection.find({
    userId: new mongoose.Types.ObjectId(userid),
  });

  if (!savedRecords || savedRecords.length === 0) {
    return {
      success: true,
      data: [],
    };
  }

  // 2. Extract the postIds (e.g. 6aa944027cd0887c1cdc6ffe)
  let postIds = savedRecords.map((item) => item.postId);

  // 3. Query your NEW collection (challengeCollection / postCollection)
  let targetCollection =
    typeof challengeCollection !== "undefined"
      ? challengeCollection
      : postCollection;

  let posts = await targetCollection.find({
    _id: { $in: postIds },
  });

  // 4. Map the fields from your NEW collection
  let returnData = [];
  for (let i = 0; i < posts.length; i++) {
    let item = posts[i];

    // Get author details from clients collection
    let author = await clientCollection.findOne(
      { _id: item.userId },
      { username: 1, profilepicture: 1, name: 1 },
    );

    returnData.push({
      _id: item._id,
      userId: item.userId,
      // title: item.title,
      // description: item.description,
      videoUrl: item.videoUrl,
      // rules: item.rules,
      category: item.category,
      // difficulty: item.difficulty,
      duration: item.duration,
      // participantLimit: item.participantLimit,
      // prizeType: item.prizeType,
      // prizeAmount: item.prizeAmount,
      // currency: item.currency,
      viewsCount: item.viewsCount || 0,
      // likesCount: item.likesCount || 0,
      // commentsCount: item.commentsCount || 0,
      savesCount: item.savesCount || 0,
      createddatetime: item.createddatetime,
      saved: true,
      // username: author ? author.username : "",
      // userprofilepicture: author ? author.profilepicture : "",
    });
  }

  return {
    success: true,
    data: returnData,
  };
};

const getUserVideos = async (postData) => {
  try {
    let userid = postData.userid;

    if (!userid) {
      return {
        success: false,
        data: [],
        message: "User ID is required",
      };
    }

    // Determine the target collection (challengeCollection or postCollection)
    let targetCollection =
      typeof challengeCollection !== "undefined"
        ? challengeCollection
        : postCollection;

    // 1. Query videos uploaded by this specific user
    // Sorted by newest first (descending)
    let userPosts = await targetCollection
      .find({
        userId: new mongoose.Types.ObjectId(userid),
      })
      .sort({ createddatetime: -1 });

    if (!userPosts || userPosts.length === 0) {
      return {
        success: true,
        data: [],
      };
    }

    // 2. Fetch author details once (since all posts belong to this user)
    let author = null;
    if (typeof clientCollection !== "undefined") {
      author = await clientCollection.findOne(
        { _id: new mongoose.Types.ObjectId(userid) },
        { username: 1, profilepicture: 1, name: 1 },
      );
    }

    // 3. Map the fields as needed
    let returnData = userPosts.map((item) => {
      return {
        _id: item._id,
        userId: item.userId,
        title: item.title,
        description: item.description,
        videoUrl: item.videoUrl,
        rules: item.rules,
        category: item.category,
        difficulty: item.difficulty,
        duration: item.duration,
        participantLimit: item.participantLimit,
        prizeType: item.prizeType,
        prizeAmount: item.prizeAmount,
        currency: item.currency,
        viewsCount: item.viewsCount || 0,
        likesCount: item.likesCount || 0,
        commentsCount: item.commentsCount || 0,
        savesCount: item.savesCount || 0,
        createddatetime: item.createddatetime,
        username: author ? author.username : "",
        userprofilepicture: author ? author.profilepicture : "",
        name: author ? author.name : "",
      };
    });

    return {
      success: true,
      data: returnData,
    };
  } catch (error) {
    console.error("Error in getUserVideos function:", error);
    throw error;
  }
};

const getFriends = async (postData) => {
  try {
    const rawUserId = postData?.userId || postData?.userid;

    if (!rawUserId) {
      return {
        success: false,
        message: "User ID is required",
      };
    }

    const currentUserId = new mongoose.Types.ObjectId(rawUserId);

    // 1. Target the exact collection shown in your Compass screenshot
    const followCollection = mongoose.connection.collection(
      "followers_followings",
    );

    // 2. Find records where you follow someone OR someone follows you
    const connections = await followCollection
      .find({
        $or: [{ followers: currentUserId }, { userId: currentUserId }],
      })
      .toArray();

    if (!connections || connections.length === 0) {
      return {
        success: true,
        message: "No friends found",
        data: [],
      };
    }

    // 3. Extract the OPPOSITE person's ID (unique)
    const targetUserIds = [];
    const myIdStr = currentUserId.toString();

    connections.forEach((doc) => {
      const followerStr = doc.followers?.toString();
      const userStr = doc.userId?.toString();

      // If you are 'followers', the opposite person is doc.userId
      if (followerStr === myIdStr && userStr && userStr !== myIdStr) {
        targetUserIds.push(new mongoose.Types.ObjectId(userStr));
      }
      // If you are 'userId', the opposite person is doc.followers
      else if (userStr === myIdStr && followerStr && followerStr !== myIdStr) {
        targetUserIds.push(new mongoose.Types.ObjectId(followerStr));
      }
    });

    // 4. Fetch the users directly from your clientCollection
    const friends = await clientCollection
      .find({
        _id: { $in: targetUserIds },
      })
      .select("name username profilepicture")
      .lean();

    // 5. Convert filename to full image URL
    const formattedList = await Promise.all(
      friends.map(async (user) => {
        const fullImageUrl = await commonfunctions.getImageExistsOrnot(
          "user",
          user.profilepicture,
        );

        return {
          _id: user._id,
          name: user.name || "",
          username: user.username || "",
          profilepicture: fullImageUrl,
        };
      }),
    );

    return {
      success: true,
      message: "Friends fetched successfully",
      data: formattedList,
    };
  } catch (error) {
    console.error("Error in getFriends:", error);
    throw error;
  }
};
const getChallengeCategories = async (postData) => {
  try {
    let query = {};
    if (postData && postData.status !== undefined && postData.status !== "") {
      query.status = Number(postData.status);
    }

    const categories = await categoryCollection
      .find(query)
      .sort({ priority: 1 })
      .lean();

    for (const cat of categories) {
      cat.image = cat.image
        ? await getImageExistsOrnot("challengeCategories", cat.image)
        : "";
    }

    const count = await categoryCollection.countDocuments(query);
    return { success: true, data: categories, count };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// 2. SINGLE
const getChallengeCategory = async (postData) => {
  try {
    const categoryId = postData?.id || postData?._id;
    if (!categoryId) {
      return { success: false, message: "Category ID is required" };
    }

    const category = await categoryCollection.findById(categoryId).lean();
    if (!category) {
      return { success: false, message: "Category not found" };
    }

    category.image = category.image
      ? await getImageExistsOrnot("challengeCategories", category.image)
      : "";

    return { success: true, data: category };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// 3. CREATE / UPDATE
const updateChallengeCategory = async (postData) => {
  try {
    const { _id, id, name, color, status, image } = postData || {};

    const rawId = _id || id;
    const categoryId =
      rawId && rawId !== "undefined" && rawId !== "null" ? rawId : null;

    if (!name || !String(name).trim()) {
      return { success: false, message: "Category name is required" };
    }

    const parsedStatus =
      status !== undefined && status !== "" && !isNaN(Number(status))
        ? Number(status)
        : 1;

    if (categoryId) {
      // EDIT
      const updateFields = {
        name: String(name).trim(),
        color: color || "#6D28D9",
        status: parsedStatus,
      };
      if (image) updateFields.image = image; // only when a new file was uploaded

      const updated = await categoryCollection.findByIdAndUpdate(
        categoryId,
        { $set: updateFields },
        { new: true },
      );
      if (!updated) {
        return { success: false, message: "Category not found" };
      }
      return {
        success: true,
        message: "Category updated successfully",
        data: updated,
      };
    }

    // CREATE (goes to the end of the priority list)
    const lastItem = await categoryCollection.findOne().sort({ priority: -1 });
    const nextPriority = lastItem ? lastItem.priority + 1 : 0;

    const newCategory = new categoryCollection({
      name: String(name).trim(),
      color: color || "#6D28D9",
      status: parsedStatus,
      image: image || "",
      priority: nextPriority,
      participantsCount: 0,
    });
    await newCategory.save();

    return {
      success: true,
      message: "Category created successfully",
      data: newCategory,
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// 4. DELETE
const deleteChallengeCategory = async (postData) => {
  try {
    const categoryId = postData?.id || postData?._id;
    if (!categoryId) {
      return { success: false, message: "Category ID is required" };
    }
    await categoryCollection.findByIdAndDelete(categoryId);
    return { success: true, message: "Category deleted successfully" };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

// 5. REORDER
const reorderChallengeCategories = async (items) => {
  try {
    if (!Array.isArray(items) || items.length === 0) {
      return { success: false, message: "No items provided to reorder" };
    }
    const bulkOps = items.map((item) => ({
      updateOne: {
        filter: { _id: item.id || item._id },
        update: { $set: { priority: Number(item.priority) } },
      },
    }));
    await categoryCollection.bulkWrite(bulkOps);
    return { success: true, message: "Order updated successfully" };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

const getTrendingChallengeCategories = async (postData) => {
  try {
    const limit = Number(postData?.limit) || 10;

    const categories = await categoryCollection
      .find({ status: 1 })          // active only
      .sort({ priority: 1 })        // same order as the admin drag & drop
      .limit(limit)
      .lean();

    const data = [];
    for (const cat of categories) {
      data.push({
        _id: cat._id,
        name: cat.name,
        color: cat.color || "#6D28D9",
        priority: cat.priority,
        participantsCount: cat.participantsCount || 0,
        image: cat.image
          ? await getImageExistsOrnot("challengeCategories", cat.image)
          : "",
      });
    }

    return { success: true, data };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
module.exports = {
  checkUser,
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  updatePassword,
  changePassword,
  getUseragreement,
  updateUseragreement,
  getFollowers,
  getFollowings,
  updateuserProfile,
  updateuserProfilePicture,
  userprofileimageUpload,
  getProfile,
  getUserPosts,
  getFrontSettings,
  createNewad,
  adThumbnailupload,
  checkOrderstatus,
  createNewpost,
  updatePost,
  postThumbnailupload,
  updatepostLikes,
  checkLikes,
  getLikes,
  updateSaves,
  checkSaves,
  updateFollower,
  removeFollower,
  checkBlockExists,
  checkBlockbyExists,
  updateBlock,
  checkMessagerequestExists,
  sendMessagerequest,
  acceptMessagerequest,
  addComment,
  deleteComment,
  sendMessage,
  getMessages,
  updateMessageViewed,
  getMessagesUsers,
  getUserInfo,
  getUserInfoByUsername,
  createEnquiries,
  createNewstream,
  checkStream,
  getStreams,
  Updatestream,
  searchData,
  searchhistoryData,
  getsearchhistoryData,
  getNotifications,
  updateNotificationViewed,
  getSuggestions,
  getMessageNotifycounts,
  deletePost,
  updatePoststatus,
  updateClientstatus,
  getOrders,
  getAdminNotifycounts,
  getAdminnotifications,
  updateadminNotificationViewed,
  getCms,
  getBlog,
  challengeThumbnailupload,
  submitChallengepost,
  postSubmitvote,
  postSubmitGuestvote,
  checkChallengepostvote,
  askVoteRequestMessage,
  broadcastVoteRequestMessage,
  deleteProfile,
  //test function
  createInvoice,
  deleteOldInvoices,
  getUserDetails,
  createNewChallenge,
  getComments,
  updateViews,
  getDiscoverUsers,
  getSaved,
  getUserVideos,
  getFriends,
  getChallengeCategories,
  getChallengeCategory,
  updateChallengeCategory,
  deleteChallengeCategory,
  reorderChallengeCategories,
  getTrendingChallengeCategories
};

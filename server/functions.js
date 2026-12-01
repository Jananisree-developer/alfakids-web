const nodemailer = require("nodemailer");
const crypto = require("crypto");
const assert = require("assert");
const md5 = require("md5");
const multer = require("multer");
var path = require("path");
const fs = require("fs");
var mongoose = require("mongoose");
var strtotime = require("strtotime");
const ObjectId = require("mongodb").ObjectId;
const pdf = require("html-pdf");
const axios = require("axios");

const commonfunctions = require("./commonfunctions");

/***Models****/
let userCollection = require("./models/users");
let settingsCollection = require("./models/settings");
let roleCollection = require("./models/roles");
let cmsCollection = require("./models/cms");
let emailtemplateCollection = require("./models/emailtemplate");
let schoolCollection = require("./models/school");
let subjectCollection = require("./models/subject");
let clientCollection = require("./models/clients");
let postCollection = require("./models/posts");
let likeCollection = require("./models/likes");
let saveCollection = require("./models/savedlists");
let enquiryCollection = require("./models/enquiries");
let streamCollection = require("./models/livestreams");
let commentCollection = require("./models/comments");
let orderCollection = require("./models/orders");
let challengeCollection = require("./models/challenges");
let challengesubmissionsCollection = require("./models/challengesubmissions");
let categoryCollection = require("./models/ChallengeCategory");
let newentriesnotificationsCollection = require("./models/newentriesnotifications");

/***Models****/
/***Variables****/
let folderStorage = "assets/";
let logofolderStorage = `${folderStorage}images/`;
let profilefolderStorage = `${folderStorage}images/profile/`;
let postfolderStorage = `${folderStorage}images/posts/`;

/***Variables****/

//File Storage
const settingsStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, logofolderStorage);
  },
  filename: function (req, file, cb) {
    var _extension = path.extname(file.originalname);
    var logofilePath = `${logofolderStorage}${file.fieldname}${_extension}`;
    if (fs.existsSync(logofilePath)) {
      fs.unlinkSync(logofilePath);
    }
    cb(null, `${file.fieldname}${_extension}`);
  },
});
const settingsimageUpload = multer({
  storage: settingsStorage,
});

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
const profileimageUpload = multer({
  storage: profileStorage,
});

//File Storage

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

const current_date = new Date();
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

/****/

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

/*
const smtpconfigVariables =   smtpconfig().then(async (data) => { return  data });;

console.log(smtpconfigVariables);

let AuthUser = function(data) {
  return google.login(data.username, data.password).then(token => { return token } )
}

let userToken = AuthUser(data)
console.log(userToken) // Promise { <pending> }

 
 

 let smtpconfigVariables = smtpconfig()


   smtpconfigVariables.then(function(result) {
      global.smtpemail='test';
  
 })

 console.log(  global.smtpemail)
 */

const sendMail = async function (from, to, sub, emailBody) {
  const smtpdata = await settingsAll();

  var smtpConfigdata = smtpdata.data;

  const transporter = nodemailer.createTransport({
    host: smtpConfigdata.smtphost,
    port: smtpConfigdata.smtpport,
    secure: true,
    auth: {
      user: smtpConfigdata.smtpusername,
      pass: smtpConfigdata.smtppassword,
    },
  });

  let mailOption = {
    from: `${from}`,
    to: `${to}`,
    subject: `${sub}`,
    template: "template",
    html: `${emailBody}`,
  };
  transporter.sendMail(mailOption, (err, info) => {
    if (err) {
      return false;
    } else {
      return true;
    }
  });
};

const inArray = async (needle, haystack) => {
  var length = haystack.length;
  for (var i = 0; i < length; i++) {
    if (haystack[i].toString() === needle.toString()) {
      return true;
    }
  }
  return false;
};

// const getuserByEmail = async (email) => {};
const registerUser = async (name, username, email, password) => {
  try {
    let username = email;
    let userpassword = password;
    var result = await userCollection
      .findOne({
        $and: [
          {
            username: username,
          },
          {
            password: userpassword,
          },
        ],
      })
      .then(async (user) => {
        if (user != null) {
          return {
            data: user,
            success: true,
            message: "Login successful",
          };
        } else {
          return {
            data: user,
            success: false,
            message: "Invalid credentials",
          };
        }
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
const loginUser = async (postData) => {
  try {
    let username = postData.email;
    let userpassword = postData.password;
    var result = await userCollection
      .findOne({
        $and: [
          {
            $or: [
              {
                username: username,
              },
              {
                email: username,
              },
            ],
          },
          {
            password: userpassword,
          },
        ],
      })
      .then(async (user) => {
        if (user != null) {
          return {
            data: user,
            success: true,
            message: "Login successful",
          };
        } else {
          return {
            data: user,
            success: false,
            message: "Invalid credentials",
          };
        }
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

const resetPassword = async (postData) => {
  try {
    const settingsData = await settingsAll();

    const settingsDataValues = settingsData.data;
    const adminemail = settingsDataValues.email;
    const companyname = settingsDataValues.companyname;

    const emailid = postData.email;

    if (!emailid) {
      return {
        success: false,
        message: "Email is required",
      };
    }

    // Check whether user exists FIRST
    const user = await userCollection.findOne({
      email: emailid,
    });

    if (!user) {
      return {
        success: false,
        message: "Email has not been registered",
      };
    }

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Generate temporary reset token
    const resetToken = md5(emailid + Date.now() + Math.random());

    // OTP expires after 10 minutes
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await userCollection.findOneAndUpdate(
      {
        email: emailid,
      },
      {
        $set: {
          resetOtp: otp,
          resetOtpExpiresAt: otpExpiresAt,
          resetToken: resetToken,
        },
      },
    );

    const templateData = await getEmailtemplatebyname("forgot-password");

    let templateContent = templateData.data[0]["content"];

    // Your email template can contain __otp__
    templateContent = templateContent.replace(/__otp__/g, otp);

    templateContent = templateContent.replace(/__name__/g, user.name);

    templateContent = templateContent.replace(/__email__/g, adminemail);

    templateContent = templateContent.replace(/__company_name__/g, companyname);

    // Send OTP email
    sendMail(adminemail, emailid, "resetPassword", templateContent);

    return {
      success: true,
      message: "OTP has been sent to your registered email",
    };
  } catch (error) {
    console.error("resetPassword error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

const updatePassword = async (postData) => {
  try {
    const token = postData.token;
    const password = postData.password;

    const user = await userCollection.findOne({
      token: token,
    });

    if (!user) {
      return {
        success: false,
        message: "The Link is Expired",
      };
    }

    await userCollection.findOneAndUpdate(
      {
        token: token,
      },
      {
        $set: {
          password: password,
          token: "",
        },
      },
    );

    return {
      success: true,
      message: "Updated successfully",
    };
  } catch (error) {
    console.error("updatePassword ERROR:", error);

    return {
      success: false,
      message: error.message || "Unable to update password",
    };
  }
};
const encryptData = async (textToencrypt) => {
  return (encrypted = md5(textToencrypt));
};

const changePassword = async (postData) => {
  let _id = postData.userid;
  let currentpassword = postData.currentpassword;
  let newpassword = postData.newpassword;
  let currentPasswordOk = await userCollection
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
    await userCollection.findOneAndUpdate(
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
const updateSettings = async (postData) => {
  let companyname = postData.companyname;
  let address = postData.address;
  let city = postData.city;
  let country = postData.country;
  let state = postData.state;
  let email = postData.email;
  let phone = postData.phone;
  let mobile = postData.mobile;
  let website = postData.website;
  await settingsCollection.findOneAndUpdate({
    $set: {
      companyname: companyname,
      address: address,
      city: city,
      country: country,
      state: state,
      phone: phone,
      email: email,
      mobile: mobile,
      website: website,
    },
  });
  return {
    success: true,
    message: "Updated successfully",
  };
};

const updateSmtpSettings = async (postData) => {
  let smtphost = postData.smtphost;
  let smtpusername = postData.smtpusername;
  let smtppassword = postData.smtppassword;
  let smtpport = postData.smtpport;
  await settingsCollection.findOneAndUpdate({
    $set: {
      smtphost: smtphost,
      smtpusername: smtpusername,
      smtppassword: smtppassword,
      smtpport: smtpport,
    },
  });
  return {
    success: true,
    message: "Updated successfully",
  };
};
const updateSocialSettings = async (postData) => {
  let facebook = postData.facebook;
  await settingsCollection.findOneAndUpdate({
    $set: {
      facebook: postData.facebook,
      instagram: postData.instagram,
      youtube: postData.youtube,
      linkedin: postData.linkedin,
      pinterest: postData.pinterest,
    },
  });
  return {
    success: true,
    message: "Updated successfully",
  };
};

const updateSeoSettings = async (postData) => {
  await settingsCollection.findOneAndUpdate({
    $set: {
      meta_title: postData.meta_title,
      meta_keywords: postData.meta_keywords,
      meta_description: postData.meta_description,
    },
  });
  return {
    success: true,
    message: "Updated successfully",
  };
};

const updateFooterSettings = async (postData) => {
  await settingsCollection.findOneAndUpdate({
    $set: {
      footer_content: postData.footer_content,
    },
  });
  return {
    success: true,
    message: "Updated successfully",
  };
};

const updateAdSettings = async (postData) => {
  await settingsCollection.findOneAndUpdate({
    $set: {
      adfees: postData.adfees,
      adduration: postData.adduration,
      challengefees: postData.challengefees,
    },
  });
  return {
    success: true,
    message: "Updated successfully",
  };
};

const updatePaymentSettings = async (postData) => {
  await settingsCollection.findOneAndUpdate({
    $set: {
      paymentmode: postData.paymentmode,

      paymentsandboxapiurl: postData.paymentsandboxapiurl,
      paymentliveapiurl: postData.paymentliveapiurl,
      paymentsandboxusername: postData.paymentsandboxusername,
      paymentsandboxpassword: postData.paymentsandboxpassword,
      paymentliveusername: postData.paymentliveusername,
      paymentlivepassword: postData.paymentlivepassword,
      altpaymentsandboxusername: postData.altpaymentsandboxusername,
      altpaymentsandboxpassword: postData.altpaymentsandboxpassword,
      altpaymentliveusername: postData.altpaymentliveusername,
      altpaymentlivepassword: postData.altpaymentlivepassword,

      phonepemode: postData.phonepemode,

      phonepesandboxapiurl: postData.phonepesandboxapiurl,
      phonepeliveapiurl: postData.phonepeliveapiurl,
      phonepesandboxmerchantid: postData.phonepesandboxmerchantid,
      phonepesandboxkey: postData.phonepesandboxkey,
      phonepelivemerchantid: postData.phonepelivemerchantid,
      phonepelivekey: postData.phonepelivekey,
    },
  });
  return {
    success: true,
    message: "Updated successfully",
  };
};

const getSettings = async () => {
  try {
    var result = await settingsCollection
      .findOne()
      .then(async (data) => {
        return {
          data: data,
          success: true,
          message: "Login successful",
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

const updateProfile = async (postData) => {
  let _id = postData.id;

  await userCollection.findOneAndUpdate(
    {
      _id: _id,
    },
    {
      $set: {
        profilepicture: postData.profilepicture,
      },
    },
  );
  return {
    success: true,
    message: "Updated successfully",
  };
};

const getProfile = async (postData) => {
  if (typeof postData.id !== "undefined" && postData.id != "") {
    try {
      var result = await userCollection
        .findOne({
          _id: postData.id,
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
    } catch (error) {}
  }
};

const getUsers = async (postData) => {
  try {
    if (typeof postData._id !== "undefined") {
      let _id = postData._id;
      var findbyid = {
        _id: _id,
      };
      let rows = await userCollection.findOne({
        _id: _id,
      });
      return {
        data: rows,
        success: true,
      };
    } else {
      let perPage = postData.perpage;
      let currentPage = postData.currentpage;
      let TotalRows = await userCollection.find({
        $and: [
          {
            $or: [
              {
                status: 0,
              },
              {
                status: 1,
              },
            ],
          },
          {
            username: {
              $nin: "admin",
            },
          },
        ],
      });
      let rows = await userCollection
        .find({
          $and: [
            {
              $or: [
                {
                  status: 0,
                },
                {
                  status: 1,
                },
              ],
            },
            {
              username: {
                $nin: "admin",
              },
            },
          ],
        })
        .skip((currentPage - 1) * perPage)
        .limit(perPage);

      return {
        count: TotalRows.length,
        data: rows,
        success: true,
      };
    }
  } catch (error) {
    return error;
  }
};

const deleteUser = async (postData) => {
  let _id = postData.id;

  await userCollection.findOneAndUpdate(
    {
      _id: _id,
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

const updateUser = async (postData) => {
  /*
    const nDate = new Date().toLocaleString('en-US', {
  timeZone: 'America/Los_Angeles'
});

var mydate = new Date(nDate);
var month = ["January", "February", "March", "April", "May", "June",
"July", "August", "September", "October", "November", "December"][mydate.getMonth()];
var str = month + ' ' + mydate.getFullYear();

    console.log(str);*/
  let name = postData.name;
  let username = postData.username;
  let email = postData.email;
  let role = postData.role;
  let _id = postData._id;
  let status = postData.status;
  let password = postData.password;
  if (typeof _id !== "undefined") {
    await userCollection.findOneAndUpdate(
      {
        _id: _id,
      },
      {
        $set: {
          name: name,
          username: username,
          email: email,
          role: role,
          status: status,
          password: password,
        },
      },
    );
    return {
      success: true,
      message: "Updated successfully",
    };
  } else {
    var checkEmailUsernameExists = await userCollection
      .findOne({
        $and: [
          {
            $or: [
              {
                username: username,
              },
              {
                email: email,
              },
            ],
          },
        ],
      })
      .then(async (user) => {
        if (user != null) {
          return {
            data: user,
            success: false,
            message: "Email / username Exists",
          };
        } else {
          const newuser = new userCollection({
            name: name,
            username: username,
            email: email,
            role: role,
            status: status,
            password: password,
          });
          newuser.save().then();
          return {
            success: true,
            message: "Added successfully",
          };
        }
      })
      .catch((err) => {
        return {
          data: user,
          success: false,
          message: "Something went wrong",
        };
      });
    return checkEmailUsernameExists;
  }
};

const getRoles = async (postData) => {
  try {
    if (typeof postData._id !== "undefined") {
      let _id = postData._id;
      var findbyid = {
        _id: _id,
      };
      let rows = await roleCollection.findOne({
        _id: _id,
      });
      return {
        data: rows,
        success: true,
      };
    } else {
      let perPage = postData.perpage;
      let currentPage = postData.currentpage;
      let TotalRows = await roleCollection.find({
        $and: [
          {
            $or: [
              {
                status: 0,
              },
              {
                status: 1,
              },
            ],
          },
        ],
      });
      let rows = await roleCollection
        .find({
          $and: [
            {
              $or: [
                {
                  status: 0,
                },
                {
                  status: 1,
                },
              ],
            },
          ],
        })
        .skip((currentPage - 1) * perPage)
        .limit(perPage);

      return {
        count: TotalRows.length,
        data: rows,
        success: true,
      };
    }
  } catch (error) {
    return error;
  }
};

const deleteRole = async (postData) => {
  let _id = postData.id;

  await roleCollection.findOneAndUpdate(
    {
      _id: _id,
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

const updateRole = async (postData) => {
  /*
    const nDate = new Date().toLocaleString('en-US', {
  timeZone: 'America/Los_Angeles'
});

var mydate = new Date(nDate);
var month = ["January", "February", "March", "April", "May", "June",
"July", "August", "September", "October", "November", "December"][mydate.getMonth()];
var str = month + ' ' + mydate.getFullYear();

    console.log(str);*/
  let name = postData.name;
  let permissions = JSON.stringify(postData.permissions);
  let status = postData.status;

  let _id = postData._id;
  if (typeof _id !== "undefined") {
    await roleCollection.findOneAndUpdate(
      {
        _id: _id,
      },
      {
        $set: {
          name: name,
          permissions: permissions,
          status: status,
        },
      },
    );
    return {
      success: true,
      message: "Updated successfully",
    };
  } else {
    const newrole = new roleCollection({
      name: name,
      permissions: permissions,
      status: status,
    });
    newrole.save().then();
    return {
      success: true,
      message: "Added successfully",
    };
  }
};

const getCms = async (postData) => {
  try {
    if (typeof postData._id !== "undefined") {
      let _id = postData._id;
      var findbyid = {
        _id: _id,
      };
      let rows = await cmsCollection.findOne({
        _id: _id,
      });
      return {
        data: rows,
        success: true,
      };
    } else {
      let perPage = postData.perpage;
      let currentPage = postData.currentpage;
      let TotalRows = await userCollection.find();
      let rows = await cmsCollection
        .find()
        .skip((currentPage - 1) * perPage)
        .limit(perPage);

      return {
        count: TotalRows.length,
        data: rows,
        success: true,
      };
    }
  } catch (error) {
    return error;
  }
};

const updateCms = async (postData) => {
  /*
    const nDate = new Date().toLocaleString('en-US', {
  timeZone: 'America/Los_Angeles'
});

var mydate = new Date(nDate);
var month = ["January", "February", "March", "April", "May", "June",
"July", "August", "September", "October", "November", "December"][mydate.getMonth()];
var str = month + ' ' + mydate.getFullYear();

    console.log(str);*/
  let name = postData.name;
  let content = postData.content;
  let status = postData.status;

  let _id = postData._id;
  if (typeof _id !== "undefined") {
    await cmsCollection.findOneAndUpdate(
      {
        _id: _id,
      },
      {
        $set: {
          name: name,
          content: content,
          status: status,
        },
      },
    );
    return {
      success: true,
      message: "Updated successfully",
    };
  } else {
    const newcms = new cmsCollection({
      name: name,
      content: content,
    });
    newcms.save().then();
    return {
      success: true,
      message: "Added successfully",
    };
  }
};

const getEmailtemplates = async (postData) => {
  try {
    if (typeof postData._id !== "undefined") {
      let _id = postData._id;
      var findbyid = {
        _id: _id,
      };
      let rows = await emailtemplateCollection.findOne({
        _id: _id,
      });
      return {
        data: rows,
        success: true,
      };
    } else {
      let perPage = postData.perpage;
      let currentPage = postData.currentpage;
      let TotalRows = await emailtemplateCollection.find();
      let rows = await emailtemplateCollection
        .find()
        .skip((currentPage - 1) * perPage)
        .limit(perPage);

      return {
        count: TotalRows.length,
        data: rows,
        success: true,
      };
    }
  } catch (error) {
    return error;
  }
};

const updateEmailtemplate = async (postData) => {
  /*
    const nDate = new Date().toLocaleString('en-US', {
  timeZone: 'America/Los_Angeles'
});

var mydate = new Date(nDate);
var month = ["January", "February", "March", "April", "May", "June",
"July", "August", "September", "October", "November", "December"][mydate.getMonth()];
var str = month + ' ' + mydate.getFullYear();

    console.log(str);*/
  let name = postData.name;
  let content = postData.content;
  let status = postData.status;

  let _id = postData._id;
  if (typeof _id !== "undefined") {
    await emailtemplateCollection.findOneAndUpdate(
      {
        _id: _id,
      },
      {
        $set: {
          name: name,
          content: content,
          status: status,
        },
      },
    );
    return {
      success: true,
      message: "Updated successfully",
    };
  } else {
    const newemailtemplate = new emailtemplateCollection({
      name: name,
      content: content,
      status: status,
    });
    newemailtemplate.save().then();
    return {
      success: true,
      message: "Added successfully",
    };
  }
};

const getchallengepostRank = async (postData) => {};

const getChallengesubmissionsAll = async (postData) => {
  let challengeid = postData.challengeid;
  let perPage = postData.perpage;
  let currentPage = postData.currentpage;
  var sort = { createddatetime: -1 };

  var filter = {};
  if (typeof challengeid != "undefined") {
    var filter = { challengeId: challengeid };
  }

  let rows = await challengesubmissionsCollection.find(filter);

  let rowswinner = await challengesubmissionsCollection.findOne({
    $and: [
      {
        challengeId: challengeid,
      },
      {
        winner: 1,
      },
    ],
  });

  var postids = [];
  for (let key = 0; key < rows.length; key++) {
    postids.push(rows[key]["postId"]);
  }

  var statusfilter = { status: 0 };
  if (typeof challengeid != "undefined") {
    statusfilter = { status: 1, paid: 1 };
  }

  var postrows = await postCollection
    .find({
      $and: [
        {
          _id: {
            $in: postids,
          },
        },
        statusfilter,
      ],
    })
    .sort({ postvotes: -1 })
    .skip((currentPage - 1) * perPage)
    .limit(perPage);

  var returnData = [];
  for (let key = 0; key < postrows.length; key++) {
    var userInfo = await getUserInfo({
      userid: postrows[key]["userId"],
      contact: 1,
    });

    var username = userInfo.data.username;
    if (postData.admin == 1) {
      if (userInfo.data.email != "") {
        username += " / " + userInfo.data.email;
      }
      if (userInfo.data.mobile != "") {
        username += " / " + userInfo.data.mobile;
      }
    }

    var data = {
      _id: postrows[key]["_id"],
      //   userId :  returndata[key]['userId'] ,
      topic: postrows[key]["topic"],
      caption: postrows[key]["caption"],
      status: postrows[key]["status"],
      paid: postrows[key]["paid"],
      username: username,
      youtubeurllink: postrows[key]["youtubeurllink"],
      createddatetime: await commonfunctions.convertTimeStampval(
        postrows[key]["createddatetime"],
      ),

      votes: postrows[key]["postvotes"],
      rank: await getchallengepostRank(postrows[key]["_id"]),
    };

    returnData.push(data);
  }

  returnData.sort(function (a, b) {
    var keyA = a.votes,
      keyB = b.votes;
    if (keyA > keyB) return -1;
    if (keyA < keyB) return 1;
    return 0;
  });

  return {
    count: postrows.length,
    data: returnData,
    winner:
      typeof rowswinner != "undefined" && rowswinner != null
        ? rowswinner.postId
        : "",

    success: true,
  };
};

const getChallengesubmissions = async (postData) => {
  /* 

var readdata= fs.readFile(folderStorage+'test.html', {encoding: 'utf-8'}, function(err,data){
    if (!err) {
       
         generatePDFfromHTML(data, folderStorage+'test1.pdf')
    } else {
     }
});*/

  //test

  //  let userid = postData.userid;
  let challengeid = postData.challengeid;
  let url =
    typeof postData.url != "undefined"
      ? Buffer.from(postData.url, "base64")
      : "";

  let rows = await challengesubmissionsCollection.find({
    challengeId: challengeid,
  });

  var postids = [];
  for (let key = 0; key < rows.length; key++) {
    postids.push(rows[key]["postId"]);
  }

  var postrows = await postCollection
    .find({
      $and: [
        {
          _id: {
            $in: postids,
          },
        },
        {
          status: 1,
        },

        {
          paid: 1,
        },
      ],
    })
    .sort({ postvotes: -1 });

  /*
     var postswithvotes=[]
    for(let p=0; p< postrows.length;p++){

if( parseInt(postrows[p]['postvotes'] ) > parseInt(0) ){
        postswithvotes.push({   _id :  postrows[p]['_id'] ,   votes :   postrows[p]['postvotes']   })

}
    }*/

  var votes = [];
  for (let p = 0; p < postrows.length; p++) {
    if (parseInt(postrows[p]["postvotes"]) > parseInt(0)) {
      votes.push(postrows[p]["postvotes"]);
    }
  }

  votes.sort((a, b) => a - b);
  votes.reverse();

  var voteslength = votes.length;
  var rank = 1;
  var prev_rank = rank;

  var rankswithvotes = {};

  for (let x = 0; x < voteslength; x++) {
    if (x == 0) {
      rankswithvotes[votes[x]] = rank;
    } else if (votes[x] != votes[x - 1]) {
      rank++;
      prev_rank = rank;
      rankswithvotes[votes[x]] = rank;
    } else {
      rank++;
      rankswithvotes[votes[x]] = prev_rank;
    }
  }

  var returnData = [];
  for (let key = 0; key < postrows.length; key++) {
    var postrank = "";
    var postvotes = "";
    if (parseInt(postrows[key]["postvotes"]) > 0) {
      postrank = rankswithvotes[postrows[key]["postvotes"]];

      postvotes = postrows[key]["postvotes"];
    }

    var data = {
      _id: postrows[key]["_id"],
      //   userId :  returndata[key]['userId'] ,
      topic: postrows[key]["topic"],
      caption: postrows[key]["caption"],
      status: postrows[key]["status"],
      thumbnail: await commonfunctions.getImageExistsOrnot(
        "post",
        postrows[key]["thumbnail"],
      ),
      youtubeurllink: postrows[key]["youtubeurllink"],
      createddatetime: await commonfunctions.convertTimeStampval(
        postrows[key]["createddatetime"],
      ),

      votes: postvotes,
      // rank : await getchallengepostRank(postrows[key]['_id'] )
      rank: postrank,
    };

    returnData.push(data);
  }

  return {
    count: postrows.length,
    data: returnData,
    success: true,
  };
};
// ---------- Challenges (self-contained helpers) ----------
const challengeDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d)) return String(value);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

// const getChallenges = async (postData = {}) => {
//   try {
//     // single challenge (edit page): return raw dates
//     if (typeof postData._id !== "undefined") {
//       const row = await challengeCollection.findOne({ _id: postData._id });
//       return { data: row, success: true };
//     }

//     const perPage = parseInt(postData.perpage, 10) || 10;
//     const currentPage = parseInt(postData.currentpage, 10) || 1;
//     const sort = { createddatetime: -1 };

//     const activeFilter =
//       postData.active == 1
//         ? { $and: [{ status: 1 }, { current: 1 }] }
//         : { $or: [{ status: 1 }, { status: 0 }] }; // status 2 = deleted

//     const totalCount = await challengeCollection.countDocuments(activeFilter);

//     const rows = await challengeCollection
//       .find(activeFilter)
//       .sort(sort)
//       .skip((currentPage - 1) * perPage)
//       .limit(perPage);

//     const returnData = [];

//     for (const row of rows) {
//       const hasWinner = !!row.winneruserId;

//       // submissions (never let this crash the whole list)
//       let challengesubmissions = { data: [] };
//       try {
//         challengesubmissions =
//           (await getChallengesubmissions({
//             challengeid: row._id,
//             url: postData.url,
//           })) || { data: [] };
//       } catch (e) {
//         console.error("getChallengesubmissions failed:", e.message);
//       }
//       const allSubmissions = challengesubmissions.data || [];

//       // winner info (only if a winner exists)
//       let winnerName = 0;
//       let winnerpostvotes = 0;
//       if (hasWinner) {
//         const userInfo = await getUserInfo({ userid: row.winneruserId });
//         winnerName = userInfo?.data?.username || 0;

//         if (row.winnerpostId) {
//           const wp = await postCollection.findOne({ _id: row.winnerpostId });
//           winnerpostvotes = wp?.postvotes || 0;
//         }
//       }

//       // admin sees all submissions; users see them only before a winner is picked
//       const submissionsdata =
//         postData.admin == 1 || (!hasWinner && allSubmissions.length > 0)
//           ? allSubmissions
//           : [];

//       returnData.push({
//         _id: row._id,
//         title: row.title,
//         status: row.status,
//         prize: row.prize,
//         current: row.current,
//         startdatetime: challengeDate(row.startdatetime),
//         enddatetime: challengeDate(row.enddatetime),
//         submissions: submissionsdata,
//         submissionscount: submissionsdata.length,
//         winner: winnerName,
//         winnerpostvotes,
//       });
//     }

//     return { count: totalCount, data: returnData, success: true };
//   } catch (error) {
//     console.error("getChallenges error:", error);
//     return { success: false, message: error.message };
//   }
// };

// const updateChallenge = async (postData) => {
//   const { _id, title, status, prize, startdatetime, enddatetime } = postData;

//   // edit
//   if (typeof _id !== "undefined") {
//     await challengeCollection.findOneAndUpdate(
//       { _id },
//       { $set: { title, status, prize, startdatetime, enddatetime } },
//     );
//     return { success: true, message: "Updated successfully" };
//   }

//   // add
//   const exists = await challengeCollection.findOne({ title });
//   if (exists) {
//     return { success: false, message: "Title already exists" };
//   }

//   const newchallenge = new challengeCollection({
//     title,
//     status,
//     prize,
//     startdatetime,
//     enddatetime,
//     current: 0,
//     createddatetime: new Date().toISOString(),
//   });
//   await newchallenge.save();

//   return {
//     success: true,
//     data: { _id: newchallenge._id },
//     message: "Added successfully",
//   };
// };

// const getChallenges = async (postData = {}) => {
//   try {
//     // single challenge (edit page)
//     if (typeof postData._id !== "undefined") {
//       const row = await challengeCollection
//         .findOne({ _id: postData._id })
//         .lean();
//       if (row) {
//         row.imageurl = row.image
//           ? await getImageExistsOrnot("challengeImages", row.image)
//           : "";
//       }
//       return { data: row, success: true };
//     }

//     const perPage = parseInt(postData.perpage, 10) || 10;
//     const currentPage = parseInt(postData.currentpage, 10) || 1;
//     const sort = { createddatetime: -1 };

//     const activeFilter =
//       postData.active == 1
//         ? { $and: [{ status: 1 }, { current: 1 }] }
//         : { $or: [{ status: 1 }, { status: 0 }] }; // status 2 = deleted

//     const totalCount = await challengeCollection.countDocuments(activeFilter);

//     const rows = await challengeCollection
//       .find(activeFilter)
//       .sort(sort)
//       .skip((currentPage - 1) * perPage)
//       .limit(perPage);

//     // category names for the list
//     const cats = await categoryCollection.find({}).lean();
//     const catMap = {};
//     cats.forEach((c) => (catMap[String(c._id)] = c.name));

//     const returnData = [];

//     for (const row of rows) {
//       const hasWinner = !!row.winneruserId;

//       let challengesubmissions = { data: [] };
//       try {
//         challengesubmissions = (await getChallengesubmissions({
//           challengeid: row._id,
//           url: postData.url,
//         })) || { data: [] };
//       } catch (e) {
//         console.error("getChallengesubmissions failed:", e.message);
//       }
//       const allSubmissions = challengesubmissions.data || [];

//       let winnerName = 0;
//       let winnerpostvotes = 0;
//       if (hasWinner) {
//         const userInfo = await getUserInfo({ userid: row.winneruserId });
//         winnerName = userInfo?.data?.username || 0;

//         if (row.winnerpostId) {
//           const wp = await postCollection.findOne({ _id: row.winnerpostId });
//           winnerpostvotes = wp?.postvotes || 0;
//         }
//       }

//       const submissionsdata =
//         postData.admin == 1 || (!hasWinner && allSubmissions.length > 0)
//           ? allSubmissions
//           : [];

//       returnData.push({
//         _id: row._id,
//         title: row.title,
//         status: row.status,
//         prize: row.prize,
//         current: row.current,
//         startdatetime: challengeDate(row.startdatetime),
//         enddatetime: challengeDate(row.enddatetime),
//         submissions: submissionsdata,
//         submissionscount: submissionsdata.length,
//         winner: winnerName,
//         winnerpostvotes,

//         // new fields
//         image: row.image
//           ? await getImageExistsOrnot("challengeImages", row.image)
//           : "",
//         categoryid: row.categoryid || "",
//         categoryname: catMap[String(row.categoryid)] || "",
//         agegroup: row.agegroup || "",
//         limit: row.limit || 0,
//         description: row.description || "",
//       });
//     }

//     return { count: totalCount, data: returnData, success: true };
//   } catch (error) {
//     console.error("getChallenges error:", error);
//     return { success: false, message: error.message };
//   }
// };

// const getChallenges = async (postData) => {
//   try {
//     postData = postData && typeof postData === "object" ? postData : {};

//     // single challenge (edit page)
//     if (postData._id) {
//       const row = await challengeCollection
//         .findOne({ _id: postData._id })
//         .lean();
//       if (row) {
//         try {
//           row.imageurl = row.image
//             ? await getImageExistsOrnot("challengeImages", row.image)
//             : "";
//         } catch (e) {
//           console.error("getImageExistsOrnot failed:", e.message);
//           row.imageurl = "";
//         }
//       }
//       return { data: row, success: true };
//     }

//     const perPage = parseInt(postData.perpage, 10) || 10;
//     const currentPage = parseInt(postData.currentpage, 10) || 1;
//     const sort = { createddatetime: -1 };

//     const activeFilter =
//       postData.active == 1
//         ? { $and: [{ status: 1 }, { current: 1 }] }
//         : { $or: [{ status: 1 }, { status: 0 }] }; // status 2 = deleted

//     const totalCount = await challengeCollection.countDocuments(activeFilter);

//     const rows = await challengeCollection
//       .find(activeFilter)
//       .sort(sort)
//       .skip((currentPage - 1) * perPage)
//       .limit(perPage)
//       .lean();

//     // category names for the list (verify `categoryCollection` matches your model name)
//     const catMap = {};
//     try {
//       if (typeof categoryCollection !== "undefined") {
//         const cats = await categoryCollection.find({}).lean();
//         cats.forEach((c) => {
//           catMap[String(c._id)] = c.name;
//         });
//       } else {
//         console.warn("categoryCollection is not defined in this file");
//       }
//     } catch (e) {
//       console.error("category lookup failed:", e.message);
//     }

//     const returnData = [];

//     for (const row of rows) {
//       const hasWinner = !!row.winneruserId;

//       let challengesubmissions = { data: [] };
//       try {
//         challengesubmissions = (await getChallengesubmissions({
//           challengeid: row._id,
//           url: postData.url,
//         })) || { data: [] };
//       } catch (e) {
//         console.error("getChallengesubmissions failed:", e.message);
//       }
//       const allSubmissions = challengesubmissions.data || [];

//       let winnerName = 0;
//       let winnerpostvotes = 0;
//       if (hasWinner) {
//         const userInfo = await getUserInfo({ userid: row.winneruserId });
//         winnerName = userInfo?.data?.username || 0;

//         if (row.winnerpostId) {
//           const wp = await postCollection.findOne({ _id: row.winnerpostId });
//           winnerpostvotes = wp?.postvotes || 0;
//         }
//       }

//       const submissionsdata =
//         postData.admin == 1 || (!hasWinner && allSubmissions.length > 0)
//           ? allSubmissions
//           : [];

//       let imageUrl = "";
//       if (row.image) {
//         try {
//           imageUrl = await getImageExistsOrnot("challengeImages", row.image);
//         } catch (e) {
//           console.error("getImageExistsOrnot failed:", e.message);
//         }
//       }

//       returnData.push({
//         _id: row._id,
//         title: row.title,
//         status: row.status,
//         prize: row.prize,
//         current: row.current,
//         startdatetime: challengeDate(row.startdatetime),
//         enddatetime: challengeDate(row.enddatetime),
//         submissions: submissionsdata,
//         submissionscount: submissionsdata.length,
//         winner: winnerName,
//         winnerpostvotes,

//         // new fields
//         image: imageUrl,
//         categoryid: row.categoryid || "",
//         categoryname: row.categoryid
//           ? catMap[String(row.categoryid)] || ""
//           : "",
//         agegroup: row.agegroup || "",
//         limit: row.limit || 0,
//         description: row.description || "",
//       });
//     }

//     return { count: totalCount, data: returnData, success: true };
//   } catch (error) {
//     console.error("getChallenges error:", error);
//     return { success: false, message: error.message };
//   }
// };

const getChallenges = async (postData) => {
  try {
    postData = postData && typeof postData === "object" ? postData : {};

    // single challenge (edit page)
    if (postData._id) {
      const row = await challengeCollection
        .findOne({ _id: postData._id })
        .lean();
      if (row) {
        try {
          row.imageurl = row.image
            ? await commonfunctions.getImageExistsOrnot(
                "challengeImages",
                row.image,
              )
            : "";
        } catch (e) {
          console.error("getImageExistsOrnot failed:", e.message);
          row.imageurl = "";
        }
      }
      return { data: row, success: true };
    }

    const perPage = parseInt(postData.perpage, 10) || 10;
    const currentPage = parseInt(postData.currentpage, 10) || 1;
    const sort = { createddatetime: -1 };

    const activeFilter =
      postData.active == 1
        ? { $and: [{ status: 1 }, { current: 1 }] }
        : { $or: [{ status: 1 }, { status: 0 }] }; // status 2 = deleted

    const totalCount = await challengeCollection.countDocuments(activeFilter);

    const rows = await challengeCollection
      .find(activeFilter)
      .sort(sort)
      .skip((currentPage - 1) * perPage)
      .limit(perPage)
      .lean();

    // category names for the list
    const catMap = {};
    try {
      if (typeof categoryCollection !== "undefined") {
        const cats = await categoryCollection.find({}).lean();
        cats.forEach((c) => {
          catMap[String(c._id)] = c.name;
        });
      } else {
        console.warn("categoryCollection is not defined in functions.js");
      }
    } catch (e) {
      console.error("category lookup failed:", e.message);
    }

    const returnData = [];

    for (const row of rows) {
      const hasWinner = !!row.winneruserId;

      let challengesubmissions = { data: [] };
      try {
        challengesubmissions = (await getChallengesubmissions({
          challengeid: row._id,
          url: postData.url,
        })) || { data: [] };
      } catch (e) {
        console.error("getChallengesubmissions failed:", e.message);
      }
      const allSubmissions = challengesubmissions.data || [];

      let winnerName = 0;
      let winnerpostvotes = 0;
      if (hasWinner) {
        const userInfo = await getUserInfo({ userid: row.winneruserId });
        winnerName = userInfo?.data?.username || 0;

        if (row.winnerpostId) {
          const wp = await postCollection.findOne({ _id: row.winnerpostId });
          winnerpostvotes = wp?.postvotes || 0;
        }
      }

      const submissionsdata =
        postData.admin == 1 || (!hasWinner && allSubmissions.length > 0)
          ? allSubmissions
          : [];

      let imageUrl = "";
      if (row.image) {
        try {
          imageUrl = await commonfunctions.getImageExistsOrnot(
            "challengeImages",
            row.image,
          );
        } catch (e) {
          console.error("getImageExistsOrnot failed:", e.message);
        }
      }

      returnData.push({
        _id: row._id,
        title: row.title,
        status: row.status,
        prize: row.prize,
        current: row.current,
        startdatetime: challengeDate(row.startdatetime),
        enddatetime: challengeDate(row.enddatetime),
        submissions: submissionsdata,
        submissionscount: submissionsdata.length,
        winner: winnerName,
        winnerpostvotes,

        // new fields
        image: imageUrl,
        categoryid: row.categoryid || "",
        categoryname: row.categoryid
          ? catMap[String(row.categoryid)] || ""
          : "",
        agegroup: row.agegroup || "",
        limit: row.limit || 0,
        description: row.description || "",
      });
    }

    return { count: totalCount, data: returnData, success: true };
  } catch (error) {
    console.error("getChallenges error:", error);
    return { success: false, message: error.message };
  }
};

const updateChallenge = async (postData) => {
  const {
    _id,
    title,
    status,
    prize,
    startdatetime,
    enddatetime,
    categoryid,
    agegroup,
    limit,
    description,
    image,
  } = postData;

  // multipart sends everything as strings
  const cleanId = _id && _id !== "undefined" && _id !== "null" ? _id : null;

  const fields = {
    title,
    status: Number(status),
    prize,
    startdatetime,
    enddatetime,
    agegroup: agegroup || "",
    limit: Number(limit) || 0,
    description: (description || "").trim(),
  };
  if (categoryid) fields.categoryid = categoryid; // "" would cause a cast error
  if (image) fields.image = image; // only when a new file was uploaded

  // edit
  if (cleanId) {
    await challengeCollection.findOneAndUpdate(
      { _id: cleanId },
      { $set: fields },
    );
    return { success: true, message: "Updated successfully" };
  }

  // add
  const exists = await challengeCollection.findOne({ title });
  if (exists) return { success: false, message: "Title already exists" };

  const newchallenge = new challengeCollection({
    ...fields,
    current: 0,
    createddatetime: new Date().toISOString(),
  });
  await newchallenge.save();

  return {
    success: true,
    data: { _id: newchallenge._id },
    message: "Added successfully",
  };
};
const deleteChallenge = async (postData) => {
  const _id = postData.id;
  if (!_id) return { success: false, message: "Missing id" };

  const result = await challengeCollection.findOneAndUpdate(
    { _id },
    { $set: { status: 2, current: 0 } }, // soft delete
  );
  if (!result) return { success: false, message: "Challenge not found" };

  return { success: true, message: "Deleted successfully" };
};

const setCurrentChallenge = async (postData) => {
  const _id = postData.id;
  if (!_id) return { success: false, message: "Missing id" };

  const target = await challengeCollection.findOne({ _id });
  if (!target) return { success: false, message: "Challenge not found" };

  await challengeCollection.updateMany({}, { $set: { current: 0 } }); // fixed: empty filter
  await challengeCollection.updateOne({ _id }, { $set: { current: 1 } });

  return { success: true, message: "Updated successfully" };
};
// const getChallenges = async (postData) => {
//   try {
//     if (typeof postData._id !== "undefined") {
//       let _id = postData._id;
//       var findbyid = {
//         _id: _id,
//       };
//       let rows = await challengeCollection.findOne({
//         _id: _id,
//       });
//       return {
//         data: rows,
//         success: true,
//       };
//     } else {
//       let perPage = postData.perpage;
//       let currentPage = postData.currentpage;

//       var sort = { createddatetime: -1 };

//       if (typeof postData.active != "undefined" && postData.active == 1) {
//         var activeFilter = {
//           $and: [
//             {
//               status: 1,
//             },
//             {
//               current: 1,
//             },
//           ],
//         };
//       } else {
//         var activeFilter = {
//           $or: [
//             {
//               status: 1,
//             },
//             {
//               status: 0,
//             },
//           ],
//         };
//       }

//       let TotalRows = await challengeCollection.find(activeFilter);

//       let rows = await challengeCollection
//         .find(activeFilter)
//         .sort(sort)
//         .skip((currentPage - 1) * perPage)
//         .limit(perPage);
//       var returndata = rows;

//       var returnData = [];
//       for (let key = 0; key < parseInt(returndata.length); key++) {
//         var challengesubmissions = await getChallengesubmissions({
//           challengeid: returndata[key]["_id"],
//           url: postData.url,
//         });

//         var userInfo = await getUserInfo({
//           userid: returndata[key]["winneruserId"],
//         });

//         var submissionsdata = [];
//         var submissionsdatalength = 0;
//         var winnerpostvotes = 0;
//         if (
//           typeof returndata[key]["winneruserId"] != "undefined" &&
//           returndata[key]["winneruserId"] != ""
//         ) {
//           var winnerpostvotesdata = await postCollection.findOne({
//             _id: returndata[key]["winnerpostId"],
//           });

//           var winnerpostvotes = winnerpostvotesdata.postvotes;
//         }

//         if (
//           postData.admin == 1 ||
//           typeof returndata[key]["winneruserId"] == "undefined" ||
//           (returndata[key]["winneruserId"] == "" &&
//             challengesubmissions.data.length > 0)
//         ) {
//           submissionsdata = challengesubmissions.data;
//           submissionsdatalength = challengesubmissions.data.length;
//         }

//         var data = {
//           _id: returndata[key]["_id"],
//           //   userId :  returndata[key]['userId'] ,
//           title: returndata[key]["title"],
//           status: returndata[key]["status"],
//           prize: returndata[key]["prize"],
//           current: returndata[key]["current"],
//           startdatetime: await commonfunctions.convertTimeStampval(
//             returndata[key]["startdatetime"],
//           ),
//           enddatetime: await commonfunctions.convertTimeStampval(
//             returndata[key]["enddatetime"],
//           ),

//           submissions: submissionsdata,

//           submissionscount: submissionsdatalength,
//           winner:
//             typeof returndata[key]["winneruserId"] != "undefined"
//               ? userInfo.data.username
//               : 0,
//           winnerpostvotes:
//             typeof winnerpostvotes == "undefined" ? 0 : winnerpostvotes,
//         };

//         returnData.push(data);
//       }

//       return {
//         count: TotalRows.length,
//         data: returnData,
//         success: true,
//       };
//     }
//   } catch (error) {
//     return {
//       success: false,
//     };
//   }
// };

const getUpcomingchallenges = async (postData) => {
  let perPage = postData.perpage;
  let currentPage = postData.currentpage;

  var sort = { startdatetime: 1 };

  if (typeof postData.active != "undefined" && postData.active == 1) {
    var activeFilter = {
      $and: [
        {
          status: 1,
        },
        {
          startdatetime: {
            $gte: await commonfunctions.getCurrenttimeVal(),
          },
        },
      ],
    };
  } else {
    var activeFilter = {
      $or: [
        {
          status: 1,
        },
        {
          status: 0,
        },
      ],
    };
  }

  let TotalRows = await challengeCollection.find(activeFilter);

  let rows = await challengeCollection.find(activeFilter).sort(sort).limit(5);
  var returndata = rows;

  var returnData = [];
  for (let key = 0; key < parseInt(returndata.length); key++) {
    var data = {
      //_id :  returndata[key]['_id'] ,
      //   userId :  returndata[key]['userId'] ,
      title: returndata[key]["title"],

      prize: returndata[key]["prize"],

      startdatetime: await commonfunctions.convertTimeStampval(
        returndata[key]["startdatetime"],
      ),
      enddatetime: await commonfunctions.convertTimeStampval(
        returndata[key]["enddatetime"],
      ),
    };

    returnData.push(data);
  }

  return {
    count: TotalRows.length,
    data: returnData,
    success: true,
  };
};

const getWinners = async (postData) => {
  var sort = { createddatetime: -1 };

  /* let rows = await challengeCollection.find( {"$and": [
            {
                "status": 1
            },{winneruserId: {
                   $ne : null 
                } }]} ).sort(sort).limit(10);
*/

  let rows = await challengeCollection
    .find({
      $and: [
        {
          winneruserId: {
            $ne: null,
          },
        },
      ],
    })
    .sort(sort)
    .limit(10);

  var returndata = rows;
  var returnData = [];
  for (let key = 0; key < parseInt(returndata.length); key++) {
    var userInfo = await getUserInfo({
      userid: returndata[key]["winneruserId"],
    });

    var postInfo = await postCollection.findOne({
      _id: returndata[key]["winnerpostId"],
    });

    var data = {
      //_id :  returndata[key]['_id'] ,
      //   userId :  returndata[key]['userId'] ,
      title: returndata[key]["title"],
      username: userInfo.data.username,
      prize: returndata[key]["prize"],
      votes:
        typeof postInfo.postvotes != "undefined" ? postInfo.postvotes : "0",
      thumbnail: await commonfunctions.getImageExistsOrnot(
        "post",
        postInfo.thumbnail,
      ),

      startdatetime: await commonfunctions.convertTimeStampval(
        returndata[key]["startdatetime"],
      ),
      enddatetime: await commonfunctions.convertTimeStampval(
        returndata[key]["enddatetime"],
      ),
    };

    returnData.push(data);
  }

  return {
    data: returnData,
    success: true,
  };
};

// const updateChallenge = async (postData) => {
//   let title = postData.title;
//   let status = postData.status;
//   let prize = postData.prize;
//   let startdatetime = postData.startdatetime;
//   let enddatetime = postData.enddatetime;

//   let _id = postData._id;
//   if (typeof _id !== "undefined") {
//     await challengeCollection.findOneAndUpdate(
//       {
//         _id: _id,
//       },
//       {
//         $set: {
//           title: title,
//           status: status,
//           prize: prize,
//           startdatetime: startdatetime,
//           enddatetime: enddatetime,
//         },
//       },
//     );
//     return {
//       success: true,
//       message: "Updated successfully",
//     };
//   } else {
//     let checkExistrows = await challengeCollection.find({
//       title: title,
//     });

//     if (checkExistrows.length > 0) {
//       return {
//         success: false,
//         message: "Title already exists",
//       };
//     } else {
//       const newchallenge = new challengeCollection({
//         title: title,
//         status: status,
//         prize: prize,
//         startdatetime: startdatetime,
//         enddatetime: enddatetime,
//         createddatetime: await commonfunctions.getCurrenttimeVal(),
//       });
//       newchallenge.save().then();
//       return {
//         success: true,
//         data: { _id: newchallenge._id },
//         message: "Added successfully",
//       };
//     }
//   }
// };
// const deleteChallenge = async (postData) => {
//   let _id = postData.id;

//   await challengeCollection.findOneAndUpdate(
//     {
//       _id: _id,
//     },
//     {
//       $set: {
//         status: 2,
//       },
//     },
//   );
//   return {
//     success: true,
//     message: "Deleted successfully",
//   };
// };

// const setCurrentChallenge = async (postData) => {
//   let _id = postData.id;

//   await challengeCollection.updateMany({ $set: { current: 0 } });

//   await challengeCollection.findOneAndUpdate(
//     {
//       _id: _id,
//     },
//     {
//       $set: {
//         current: 1,
//       },
//     },
//   );
//   return {
//     success: true,
//     message: "Updated successfully",
//   };
// };

const updateChallengewinner = async (postData) => {
  let postid = postData.id;

  var postinfo = await postCollection.findOne({ _id: postid });

  var challengeidbypost = await challengesubmissionsCollection.findOne({
    postId: postid,
  });

  await challengeCollection.findOneAndUpdate(
    {
      _id: challengeidbypost.challengeId,
    },
    {
      $set: {
        winneruserId: postinfo.userId,
        winnerpostId: postid,
      },
    },
  );

  await challengesubmissionsCollection.findOneAndUpdate(
    {
      postId: postid,
    },
    {
      $set: {
        winner: 1,
      },
    },
  );

  return {
    success: true,
    message: "Updated successfully",
  };
};

const getSubjects = async (postData) => {
  try {
    if (typeof postData._id !== "undefined") {
      let _id = postData._id;
      var findbyid = {
        _id: _id,
      };
      let rows = await subjectCollection.findOne({
        _id: _id,
      });
      return {
        data: rows,
        success: true,
      };
    } else {
      let perPage = postData.perpage;
      let currentPage = postData.currentpage;

      if (typeof postData.active != "undefined" && postData.active == 1) {
        var activeFilter = [{ status: 1 }];
      } else {
        var activeFilter = [{ status: 0 }, { status: 1 }];
      }

      let TotalRows = await subjectCollection.find({
        $and: [
          {
            $or: activeFilter,
          },
        ],
      });
      let rows = await subjectCollection
        .find({
          $and: [
            {
              $or: activeFilter,
            },
          ],
        })
        .skip((currentPage - 1) * perPage)
        .limit(perPage);

      return {
        count: TotalRows.length,
        data: rows,
        success: true,
      };
    }
  } catch (error) {
    return error;
  }
};

const updateSubject = async (postData) => {
  let name = postData.name;
  let status = postData.status;

  let _id = postData._id;
  if (typeof _id !== "undefined") {
    await subjectCollection.findOneAndUpdate(
      {
        _id: _id,
      },
      {
        $set: {
          name: name,
          status: status,
        },
      },
    );
    return {
      success: true,
      message: "Updated successfully",
    };
  } else {
    let checkExistrows = await subjectCollection.find({ name: name });

    if (checkExistrows.length > 0) {
      return {
        success: false,
        message: "Name already exists",
      };
    } else {
      const newsubject = new subjectCollection({
        name: name,

        status: status,
      });
      newsubject.save().then();
      return {
        success: true,
        data: { _id: newsubject._id },
        message: "Added successfully",
      };
    }
  }
};

const deleteSubject = async (postData) => {
  let _id = postData.id;

  await subjectCollection.findOneAndUpdate(
    {
      _id: _id,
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

const addSchool = async (postdata) => {
  try {
    // Validation: Name is required
    if (!postdata || !postdata.name) {
      return {
        success: false,
        message: "School name is required",
      };
    }

    const newSchool = new schoolCollection({
      name: postdata.name,
      status: postdata.status !== undefined ? postdata.status : 1,
      address1: postdata.address1 || "",
      address2: postdata.address2 || "",
      city: postdata.city || "",
      country: postdata.country || "",
      state: postdata.state || "",
      email: postdata.email || "",
      phone: postdata.phone || "",
      website: postdata.website || "",
      pincode: postdata.pincode || "",
      clientid: postdata.clientid || null,
    });

    const savedSchool = await newSchool.save();

    return {
      success: true,
      message: "School added successfully",
      data: savedSchool,
    };
  } catch (error) {
    console.error("addSchool error:", error);
    return {
      success: false,
      message: error.message || "Failed to add school",
    };
  }
};

const getSchools = async (postData) => {
  try {
    if (typeof postData._id !== "undefined") {
      let _id = postData._id;
      var findbyid = {
        _id: _id,
      };
      let rows = await schoolCollection.findOne({
        _id: _id,
      });
      return {
        data: rows,
        success: true,
      };
    } else {
      let name =
        typeof postData.name == "undefined" ? "" : String(postData.name);
      let pincode =
        typeof postData.pincode == "undefined" ? "" : String(postData.pincode);

      if (typeof postData.active != "undefined" && postData.active == 1) {
        var activeFilter = [{ status: 1 }];
      } else {
        var activeFilter = [{ status: 0 }, { status: 1 }];
      }

      let perPage = postData.perpage;
      let currentPage = postData.currentpage;
      let TotalRows = await schoolCollection.find({
        $and: [
          {
            $or: activeFilter,
          },
          { name: { $regex: name } },
          { pincode: { $regex: pincode } },
        ],
      });

      var sort = { name: 1 };

      let rows = await schoolCollection
        .find({
          $and: [
            {
              $or: activeFilter,
            },
            { name: { $regex: name } },
            { pincode: { $regex: pincode } },
          ],
        })
        .sort(sort)
        .skip((currentPage - 1) * perPage)
        .limit(perPage);

      return {
        count: TotalRows.length,
        data: rows,
        success: true,
      };
    }
  } catch (error) {
    return error;
  }
};

const updateSchool = async (postData) => {
  let name = postData.name;
  let status = postData.status;
  let address1 = postData.address1;
  let address2 = postData.address2;
  let city = postData.city;
  let country = postData.country;
  let state = postData.state;
  let email = postData.email;
  let phone = postData.phone;
  let website = postData.website;
  let pincode = postData.pincode;

  let _id = postData._id;
  if (typeof _id !== "undefined") {
    await schoolCollection.findOneAndUpdate(
      {
        _id: _id,
      },
      {
        $set: {
          name: name,
          status: status,
          address1: address1,
          address2: address2,
          city: city,
          country: country,
          state: state,
          phone: phone,
          email: email,
          website: website,
          pincode: pincode,
        },
      },
    );

    return {
      success: true,
      message: "Updated successfully",
    };
  } else {
    let checkExistrows = await schoolCollection.find({
      $and: [{ name: name }, { pincode: pincode }],
    });

    if (checkExistrows.length > 0) {
      return {
        success: false,
        message: "Name with Pincode already exists",
      };
    } else {
      const newschool = new schoolCollection({
        name: name,
        status: status,
        address1: address1,
        address2: address2,
        city: city,
        country: country,
        state: state,
        phone: phone,
        email: email,
        website: website,
        pincode: pincode,
      });
      newschool.save().then();
      return {
        success: true,
        data: { _id: newschool._id, name: name + " - " + pincode },
        message: "Added successfully",
      };
    }
  }
};
const deleteSchool = async (postData) => {
  let _id = postData.id;

  await schoolCollection.findOneAndUpdate(
    {
      _id: _id,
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

const getTableCounts = async (postData) => {
  let userTotalRows = await userCollection.find({
    $and: [
      {
        $or: [
          {
            status: 0,
          },
          {
            status: 1,
          },
        ],
      },
    ],
  });

  let schoolTotalRows = await schoolCollection.find({
    $and: [
      {
        $or: [
          {
            status: 0,
          },
          {
            status: 1,
          },
        ],
      },
    ],
  });

  let subjectTotalRows = await subjectCollection.find({
    $and: [
      {
        $or: [
          {
            status: 0,
          },
          {
            status: 1,
          },
        ],
      },
    ],
  });

  let clientTotalRows = await clientCollection.find({
    $and: [
      {
        $or: [
          {
            status: 0,
          },
          {
            status: 1,
          },
        ],
      },
      {
        $or: [
          {
            usertype: 1,
          },
          {
            usertype: 2,
          },
        ],
      },
    ],
  });

  var months_arr = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  var clientdata = await clientCollection.find().sort({ createddatetime: 1 });
  var postdata = await postCollection
    .find({
      $and: [
        {
          advertisement: 0,
        },
        {
          status: 1,
        },
      ],
    })
    .sort({ createddatetime: 1 });
  var adsdata = await postCollection
    .find({
      $and: [
        {
          advertisement: 1,
        },
        {
          status: 1,
        },
      ],
    })
    .sort({ createddatetime: 1 });
  var orderdata = await orderCollection
    .find({
      paymentstatus: 1,
    })
    .sort({ createddatetime: 1 });

  var userdatavalues = 0;
  var postdatavalues = 0;
  var adsdatavalues = 0;
  var orderdatavalues = 0;

  var returnuserdata = [];
  returnuserdata["January"] = 0;
  returnuserdata["February"] = 0;
  returnuserdata["March"] = 0;
  returnuserdata["April"] = 0;
  returnuserdata["May"] = 0;
  returnuserdata["June"] = 0;
  returnuserdata["July"] = 0;
  returnuserdata["August"] = 0;
  returnuserdata["September"] = 0;
  returnuserdata["October"] = 0;
  returnuserdata["November"] = 0;
  returnuserdata["December"] = 0;
  for (let key = 0; key < parseInt(clientdata.length); key++) {
    var date = new Date(clientdata[key]["createddatetime"]);
    var month = months_arr[date.getUTCMonth()];

    userdatavalues = parseInt(userdatavalues) + parseInt(1);

    returnuserdata[month] = parseInt(returnuserdata[month]) + parseInt(1);
  }

  var userkeys = [];
  var uservalues = [];
  Object.keys(returnuserdata).forEach(function (key, value) {
    if (key != "undefined") {
      userkeys.push(key);
      uservalues.push(returnuserdata[key]);
    }
  });

  var returnpostdata = [];
  returnpostdata["January"] = 0;
  returnpostdata["February"] = 0;
  returnpostdata["March"] = 0;
  returnpostdata["April"] = 0;
  returnpostdata["May"] = 0;
  returnpostdata["June"] = 0;
  returnpostdata["July"] = 0;
  returnpostdata["August"] = 0;
  returnpostdata["September"] = 0;
  returnpostdata["October"] = 0;
  returnpostdata["November"] = 0;
  returnpostdata["December"] = 0;
  for (let key = 0; key < parseInt(postdata.length); key++) {
    var date = new Date(postdata[key]["createddatetime"]);
    var month = months_arr[date.getUTCMonth()];

    returnpostdata[month] = parseInt(returnpostdata[month]) + parseInt(1);

    postdatavalues = parseInt(postdatavalues) + parseInt(1);
  }

  var postkeys = [];
  var postvalues = [];
  Object.keys(returnpostdata).forEach(function (key, value) {
    if (key != "undefined") {
      postkeys.push(key);
      postvalues.push(returnpostdata[key]);
    }
  });

  var returnadsdata = [];
  returnadsdata["January"] = 0;
  returnadsdata["February"] = 0;
  returnadsdata["March"] = 0;
  returnadsdata["April"] = 0;
  returnadsdata["May"] = 0;
  returnadsdata["June"] = 0;
  returnadsdata["July"] = 0;
  returnadsdata["August"] = 0;
  returnadsdata["September"] = 0;
  returnadsdata["October"] = 0;
  returnadsdata["November"] = 0;
  returnadsdata["December"] = 0;
  for (let key = 0; key < parseInt(adsdata.length); key++) {
    var date = new Date(adsdata[key]["createddatetime"]);
    var month = months_arr[date.getUTCMonth()];

    returnadsdata[month] = parseInt(returnadsdata[month]) + parseInt(1);
    adsdatavalues = parseInt(adsdatavalues) + parseInt(1);
  }

  var adskeys = [];
  var adsvalues = [];
  Object.keys(returnadsdata).forEach(function (key, value) {
    if (key != "undefined") {
      adskeys.push(key);
      adsvalues.push(returnadsdata[key]);
    }
  });

  var returnorderdata = [];

  returnorderdata["January"] = 0;
  returnorderdata["February"] = 0;
  returnorderdata["March"] = 0;
  returnorderdata["April"] = 0;
  returnorderdata["May"] = 0;
  returnorderdata["June"] = 0;
  returnorderdata["July"] = 0;
  returnorderdata["August"] = 0;
  returnorderdata["September"] = 0;
  returnorderdata["October"] = 0;
  returnorderdata["November"] = 0;
  returnorderdata["December"] = 0;

  for (let key = 0; key < parseInt(orderdata.length); key++) {
    var date = new Date(orderdata[key]["createddatetime"]);
    var month = months_arr[date.getUTCMonth()];

    returnorderdata[month] =
      parseInt(returnorderdata[month]) + parseInt(orderdata[key]["price"]);

    orderdatavalues = parseInt(orderdatavalues) + parseInt(1);
  }

  var orderkeys = [];
  var ordervalues = [];
  Object.keys(returnorderdata).forEach(function (key, value) {
    if (key != "undefined") {
      orderkeys.push(key);
      ordervalues.push(returnorderdata[key]);
    }
  });

  return {
    data: {
      userdatavalues: userdatavalues,
      postdatavalues: postdatavalues,
      adsdatavalues: adsdatavalues,
      orderdatavalues: orderdatavalues,

      userkeys: userkeys,
      uservalues: uservalues,

      postkeys: postkeys,
      postvalues: postvalues,

      adskeys: adskeys,
      adsvalues: adsvalues,

      orderkeys: orderkeys,
      ordervalues: ordervalues,

      usersCount: userTotalRows.length,
      schoolsCount: schoolTotalRows.length,
      subjectsCount: subjectTotalRows.length,
      clientsCount: clientTotalRows.length,
    },
    success: true,
  };
};

const getClients = async (postData) => {
  try {
    if (typeof postData != "undefined") {
      var schoolSearchList = {};

      if (typeof postData.school != "undefined" && postData.school != "") {
        schoolSearchList = { school: postData.school };
      }

      var usertypeList = {};
      if (typeof postData.usertype != "undefined" && postData.usertype != "") {
        usertypeList = { usertype: postData.usertype };
      }

      var keywordList = {};
      if (typeof postData.keyword != "undefined" && postData.keyword != "") {
        keywordList = {
          $or: [
            { name: { $regex: postData.keyword } },
            { email: { $regex: postData.keyword } },
            { mobile: { $regex: postData.keyword } },
          ],
        };
      }

      let perPage = postData.perpage;
      let currentPage = postData.currentpage;
      let TotalRows = await clientCollection.find({
        $and: [
          {
            $or: [
              {
                status: 0,
              },
              {
                status: 1,
              },
            ],
          },
          schoolSearchList,
          usertypeList,
          keywordList,
        ],
      });

      let rows = await clientCollection
        .find({
          $and: [
            {
              $or: [
                {
                  status: 0,
                },
                {
                  status: 1,
                },
              ],
            },
            schoolSearchList,
            usertypeList,
            keywordList,
          ],
        })
        .skip((currentPage - 1) * perPage)
        .limit(perPage);

      var returnData = [];

      for (let key = 0; key < parseInt(rows.length); key++) {
        var userInfo;
        var referusername = "";
        if (
          typeof rows[key]["referredby"] != "undefined" &&
          rows[key]["referredby"] != ""
        ) {
          userInfo = await clientCollection.findOne({
            referralcode: rows[key]["referredby"],
          });
          if (userInfo != null) {
            var referusername = userInfo.username;
          }
        }

        var data = {
          _id: rows[key]["_id"],
          username: rows[key]["username"],
          name: rows[key]["name"],
          lastname: rows[key]["lastname"],
          password: rows[key]["password"],
          email: rows[key]["email"],
          mobile: rows[key]["mobile"],
          status: rows[key]["status"],

          university: rows[key]["university"],
          username: rows[key]["pincode"],
          username: rows[key]["verified"],

          profilepicture: rows[key]["profilepicture"],
          referredby: referusername,
        };

        returnData.push(data);
      }

      return {
        count: TotalRows.length,
        data: returnData,
        success: true,
      };
    } else {
      return {
        success: false,
      };
    }
  } catch (error) {}
};

const getEnquiries = async (postData) => {
  let perPage = postData.perpage;
  let currentPage = postData.currentpage;
  let TotalRows = await enquiryCollection.find();
  var sort = { createddatetime: -1 };
  let rows = await enquiryCollection
    .find()
    .sort(sort)
    .skip((currentPage - 1) * perPage)
    .limit(perPage);

  var returnData = [];
  for (let key = 0; key < parseInt(rows.length); key++) {
    var data = {
      email: rows[key]["email"],
      message: rows[key]["message"],
      createddatetime: await commonfunctions.convertTimeStampval(
        rows[key]["createddatetime"],
      ),
    };
    returnData.push(data);
  }

  return {
    count: TotalRows.length,
    data: returnData,
    success: true,
  };
};

const checkLikesSaves = async (postData) => {
  let userid = postData.userid;
  let postid = postData.postid;

  /***Like by user or not***/

  var userlikeresult = await likeCollection.find({
    $and: [
      {
        userId: userid,
      },
      {
        postId: postid,
      },
    ],
  });

  /***Like Count***/

  var postlikeresult = await likeCollection.find({
    postId: postid,
  });

  var savedresult = await saveCollection.find({
    $and: [
      {
        userId: userid,
      },
      {
        postId: postid,
      },
    ],
  });

  return {
    success: true,
    message: "Liked successfully",
    userlikes: userlikeresult.length,
    postlikes: postlikeresult.length,
    saved: savedresult.length,
  };
};

const getUserInfo = async (postData) => {
  try {
    if (typeof postData.coords != "undefined") {
      var selectfields = {
        name: 1,
        lastname: 1,
        username: 1,
        profilepicture: 1,
        _id: 0,
        latitude: 1,
        longitude: 1,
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

const getLastComments = async (postData) => {
  var rows = await commentCollection
    .findOne({
      $and: [
        {
          postId: postData.postid,
        },
        {
          userId: postData.userid,
        },

        {
          status: 1,
        },
      ],
    })
    .sort({ createddatetime: -1 });

  return rows != null ? rows._id : "";
};

const getComments = async (postData) => {
  var rows = await commentCollection.find({
    $and: [
      {
        postId: postData.postid,
      },
      {
        status: 1,
      },
    ],
  });

  var returnData = [];
  var returndata = rows;

  for (let key = 0; key < parseInt(returndata.length); key++) {
    var userInfo = await getUserInfo({ userid: returndata[key]["userId"] });

    var data = {
      _id: returndata[key]["_id"],

      comments: returndata[key]["comments"],
      createddatetime: returndata[key]["createddatetime"],

      username: userInfo.data.username,
      userprofilepicture: await commonfunctions.getImageExistsOrnot(
        "user",
        userInfo.data.profilepicture,
      ),
    };

    returnData.push(data);
  }

  return { data: returnData, success: true };
};

// const getSaved = async (postData) => {

//      let userid = postData.userid;

//  var result = await saveCollection.find({  userId: userid  })

//    var blockedbyusers= await commonfunctions.getBlockedbyusers(userid);

//      var result =await saveCollection.aggregate([{$match:{ userId:  new ObjectId(userid) }}])

//   var result =await saveCollection.aggregate([ {$match:{ userId:  new ObjectId(userid) }},
//    { $group : { _id : "userId", posts: { $push: "$postId" } } }
//  ])

// var postresulsts = await postCollection.find( {   $and: [

//       {
//         _id: { $in:  result[0].posts }
//       },

//       {
//         userId : { $nin: blockedbyusers }
//       }
//     ] } )

//  try{

//    var results =await postCollection.aggregate([{ $match : {
//                       $expr : {
//                         $and : [
//                              {  "$in": [   "$_id",     result[0].posts   ]     },
//                           { "$not": { "$in": ["$userId", blockedbyusers] }}
//                       ]
//                }}},{
//   "$lookup": {
//     "from": "clients",
//     "let": {
//       "userid": "$userId"
//     },
//     "pipeline": [
//       {
//         "$match": {
//           "$and": [
//             {
//               "$expr": {
//                 "$eq": [
//                   "$_id",
//                   "$$userid"
//                 ]
//               }
//             },
//             {
//               "usertype": postData.usertype
//             }
//           ]
//         }
//       }
//     ],
//     "as": "c"
//   }
// },{
//   "$unwind": {
//     "path": "$c",
//     "preserveNullAndEmptyArrays": false
//   }
// }])

// }catch(error){
//  }
// /*
// var results =await postCollection.aggregate([{"$match": {
//     "$and": [
//       {
//         "$expr": {
//           "$in": [
//             "$id",
//             [
//              result[0].posts
//             ]
//           ]
//         }
//       },
//       {
//         "$expr": {
//           "$not":  { "$in":

//            [
//             "$userId",
//             [
//             blockedbyusers
//             ]
//           ]

//                 }
//         }
//       }
//     ]
//   }
// },{
//   "$lookup": {
//     "from": "clients",
//     "let": {
//       "userid": "$userId"
//     },
//     "pipeline": [
//       {
//         "$match": {
//           "$and": [
//             {
//               "$expr": {
//                 "$eq": [
//                   "$_id",
//                   "$$userid"
//                 ]
//               }
//             },
//             {
//               "usertype": postData.usertype
//             }
//           ]
//         }
//       }
//     ],
//     "as": "c"
//   }
// },{
//   "$unwind": {
//     "path": "$c",
//     "preserveNullAndEmptyArrays": false
//   }
// }])

// }catch(error){

// }

// /*
// var results =await postCollection.aggregate([{
//   "$match": {
//     "$expr": {
//       "$in": [
//         "$_id",
//          result[0].posts
//       ]
//     }
//   }
// },{
//   "$lookup": {
//     "from": "clients",
//     "let": {
//       "userid": "$userId"
//     },
//     "pipeline": [
//       {
//         "$match": {
//           "$and": [
//             {
//               "$expr": {
//                 "$eq": [
//                   "$_id",
//                   "$$userid"
//                 ]
//               }
//             },
//             {
//               "usertype": postData.usertype
//             }
//           ]
//         }
//       }
//     ],
//     "as": "c"
//   }
// },{
//   "$unwind": {
//     "path": "$c",
//     "preserveNullAndEmptyArrays": false
//   }
// }])*/

//     var returnData = [];
//     var returndata=results;

//     for (let key = 0; key < parseInt(returndata.length) ; key++) {

//         var likedsavedresult =  await checkLikesSaves({userid: userid,postid:returndata[key]['_id'] })
//         var userInfo = await getUserInfo({userid:  returndata[key]['userId'] });

//         var posttimediff= await commonfunctions.getTimediffwithcurrent(returndata[key]['createddatetime'])

//         if(returndata[key]['status'] == 1  ){
//         var data =   {
//         _id :  returndata[key]['_id'] ,
//         //   userId :  returndata[key]['userId'] ,
//         topic :  returndata[key]['topic'] ,
//         caption :  returndata[key]['caption'] ,
//         status :  returndata[key]['status'] ,
//         thumbnail :   returndata[key]['thumbnail'] ,
//         youtubeurllink :  returndata[key]['youtubeurllink'] ,
//         createddatetime :  returndata[key]['createddatetime'],
//         liked : likedsavedresult.userlikes ,
//         likescount: likedsavedresult.postlikes,
//         saved: likedsavedresult.saved,
//         username:userInfo.data.username,
//         userprofilepicture:userInfo.data.profilepicture,

//         timediff : posttimediff
//         }

//              returnData.push( data);
//         }

//     }

//   if(parseInt(result.length) > parseInt(0) ){
//     return {
//         data:returnData,
//         success: true
//     };
// }else{
//      return {
//         success: false
//     };
// }

// }

const getPostDetailInfo = async (postData) => {
  let _id = postData._id;
  var findbyid = {
    _id: _id,
  };
  let rows = await postCollection.findOne({
    _id: _id,
  });

  var userInfo = await getUserInfo({ userid: rows.userId });
  var likedsavedresult = await checkLikesSaves({
    userid: postData.checkuserid,
    postid: _id,
  });

  var comments =
    typeof postData.getcomments != "undefined"
      ? await getComments({ postid: _id })
      : {};

  var lastcomments =
    typeof postData.getcomments != "undefined"
      ? await getLastComments({ postid: _id, userid: postData.checkuserid })
      : "";

  var posttimediff = await commonfunctions.getTimediffwithcurrent(
    rows.createddatetime,
  );

  var data = {
    thumbnail: await commonfunctions.getImageExistsOrnot(
      "post",
      rows.thumbnail,
    ),
    _id: rows._id,
    topic: rows.topic,
    youtubeurllink: rows.youtubeurllink,
    caption: rows.caption,
    liked: likedsavedresult.userlikes,
    likescount: likedsavedresult.postlikes,
    saved: likedsavedresult.saved,
    username: userInfo.data.username,
    userimage: await commonfunctions.getImageExistsOrnot(
      "user",
      userInfo.data.profilepicture,
    ),
    posttimediff: posttimediff,
    comments: comments,
    lcomide: lastcomments,
    status: rows.status,
  };

  return {
    data: data,
    success: true,
  };
};

const updateAdstatusToExpired = async () => {
  var sort = { createddatetime: -1 };

  var ads = await postCollection
    .find({
      $and: [
        {
          expired: 0,
        },
        {
          advertisement: 1,
        },
      ],
    })
    .sort(sort);

  for (let key = 0; key < parseInt(ads.length); key++) {
    var daysdiff = await commonfunctions.getTimediffwithtwodates(
      ads[key]["expirydatetime"],
      await commonfunctions.getCurrenttimeVal(),
    );

    if (daysdiff < 0) {
      await postCollection.findOneAndUpdate(
        {
          _id: ads[key]["_id"],
        },
        {
          $set: {
            expired: 1,
            status: 2,
          },
        },
      );
    } else {
    }
  }
};

const getAdsDashboard = async (postData) => {
  await updateAdstatusToExpired();

  let checkuserid = postData.checkuserid;
  var blockedbyusers = await commonfunctions.getBlockedbyusers(checkuserid);

  var lat2;
  var lon2;

  lat2 = postData.latitude;
  lon2 = postData.longitude;

  if (lat2 == "" || lon2 == "") {
    var userInfo = await clientCollection.findOne({ _id: checkuserid });

    lat2 = userInfo.latitude;
    lon2 = userInfo.longitude;
  }

  //   console.log(lat2)
  // console.log(lon2)

  // console.log(response[0].lat)
  // console.log(response[0].long)

  // await clientCollection.findOneAndUpdate({
  //      _id: id
  //  }, {
  //      $set: {
  //          status: status
  //      },
  //  });

  var sort = { createddatetime: -1 };

  var ads = await postCollection.aggregate([
    {
      $match: {
        $and: [
          { expired: 0 },
          { status: 1 },
          { advertisement: 1 },
          {
            userId: { $nin: blockedbyusers },
          },
        ],
      },
    },
  ]);

  //shuffle array
  ads = ads.sort((a, b) => 0.5 - Math.random());

  //console.log(blockedbyusers)

  // Usage
  //const myArray = ["apple", "banana", "cherry", "date", "elderberry"];
  //const shuffledArray = shuffle(myArray);

  /*   var ads = await postCollection.aggregate([ {$match:{ "$and": [ { expired:0 }, { status: 1 } , { advertisement: 1 },{
        userId : { $nin: blockedbyusers }
      } ] }}, {$sample:{size:1} } , { $project : {usertype:1, username: 1 }} ])


 var ads = await postCollection.find({
                    $and: [
                
      {
        "status": 1
      },
       {
        "expired": 0
      },
        {
        "advertisement": 1
      },
      {
        userId : { $nin: blockedbyusers }
      }
    ] }).sort(sort).limit(10);

*/

  var returnData = [];

  var returndata = ads;

  for (let key = 0; key < parseInt(ads.length); key++) {
    //if(checkuserid != returndata[key].userId ){
    var userInfo = await clientCollection.findOne({
      _id: returndata[key].userId,
    });

    try {
      var latlongs = {
        tolatitude: lat2,
        tolongitude: lon2,
        fromlatitude: userInfo.latitude,
        fromlongitude: userInfo.longitude,
      };

      var distance = await commonfunctions.getDistanceBetweenTwolats(latlongs);
    } catch (error) {}

    var likedsavedresult = await checkLikesSaves({
      userid: checkuserid,
      postid: returndata[key]["_id"],
    });

    var postusername = (postuserprofilepicture = "");
    if (
      returndata[key]["userId"] != "" &&
      typeof returndata[key]["userId"] != "undefined"
    ) {
      var userInfo = await getUserInfo({ userid: returndata[key]["userId"] });

      postusername = userInfo.data.username;
      postuserprofilepicture = userInfo.data.profilepicture;
    }

    var posttimediff = await commonfunctions.getTimediffwithcurrent(
      returndata[key]["createddatetime"],
    );

    var comments = await commentCollection.find({
      postId: returndata[key]["_id"],
    });

    if (parseInt(distance) < parseInt(5)) {
      var data = {
        _id: returndata[key]["_id"],
        //   userId :  returndata[key]['userId'] ,
        /*    topic :  returndata[key]['topic'] ,
        caption :  returndata[key]['caption'] ,
        status :  returndata[key]['status'] ,
        thumbnail :   returndata[key]['thumbnail'] ,
        youtubeurllink :  returndata[key]['youtubeurllink'] ,
        createddatetime : await commonfunctions.convertTimeStampval( returndata[key]['createddatetime']) ,
        liked : likedsavedresult.userlikes ,
        likescount: likedsavedresult.postlikes,
        saved: likedsavedresult.saved,
        username:postusername,
        userprofilepicture:postuserprofilepicture ,
        commentscount : comments.length,

        timediff : posttimediff*/
      };

      returnData.push(data);
    }

    //}
  }

  return returnData;
};

// const getPosts = async (postData) => {
//   try {
//     if (typeof postData._id !== "undefined") {
//       let _id = postData._id;
//       var findbyid = {
//         _id: _id,
//       };
//       let rows = await postCollection.findOne({
//         _id: _id,
//       });
//       return {
//         data: rows,
//         success: true,
//       };
//     } else {
//       let checkuserid = postData.checkuserid;
//       let perPage = postData.perpage;
//       let currentPage = postData.currentpage;
//       var sort = {
//         createddatetime: -1,
//       };
//       if (typeof postData.admin != "undefined") {
//         var adtype = {};
//         if (typeof postData.ads != "undefined" && postData.ads == 1) {
//           adtype = {
//             advertisement: 1,
//           };
//         }
//         // var challenge = { };

//         var filter = {
//           $and: [
//             {
//               $or: [
//                 {
//                   status: 1,
//                 },
//                 {
//                   status: 0,
//                 },
//               ],
//             },
//             adtype,
//           ],
//         };
//         var TotalRows = await postCollection.find(filter).sort(sort);
//         var rows = await postCollection
//           .find(filter)
//           .sort(sort)
//           .skip((currentPage - 1) * perPage)
//           .limit(perPage);
//       } else {
//         var blockedbyusers =
//           await commonfunctions.getBlockedbyusers(checkuserid);
//         var TotalRows = await postCollection
//           .find({
//             $and: [
//               {
//                 status: 1,
//               },
//               {
//                 advertisement: 0,
//               },
//               {
//                 userId: {
//                   $nin: blockedbyusers,
//                 },
//               },
//             ],
//           })
//           .sort(sort);
//         var rows = await postCollection
//           .find({
//             $and: [
//               {
//                 status: 1,
//               },
//               {
//                 advertisement: "0",
//               },
//               {
//                 userId: {
//                   $nin: blockedbyusers,
//                 },
//               },
//             ],
//           })
//           .sort(sort)
//           .skip((currentPage - 1) * perPage)
//           .limit(perPage);
//       }
//       var returnData = [];
//       var returndata = rows;

//       if (typeof postData.admin != "undefined") {
//       } else {
//         /*******User Frontend***********/
//         var adsreturnrata = [];
//         var getadsDashboard = await getAdsDashboard(postData);
//         var jkey = 1;
//         for (let key = 0; key < parseInt(getadsDashboard.length); key++) {
//           adsreturnrata[jkey] = getadsDashboard[key];
//           jkey++;
//         }
//         /*******User Frontend***********/
//       }

//       var newcountdata = [];
//       for (let key = 0; key < parseInt(returndata.length); key++) {
//         if (typeof postData.list !== "undefined") {
//           var data = {
//             _id: returndata[key]["_id"],
//           };
//         } else {
//           var likedsavedresult = await checkLikesSaves({
//             userid: checkuserid,
//             postid: returndata[key]["_id"],
//           });
//           var postusername =
//             (postuserprofilepicture =
//             postuseremail =
//             postuserphone =
//               "");
//           if (
//             returndata[key]["userId"] != "" &&
//             typeof returndata[key]["userId"] != "undefined"
//           ) {
//             if (typeof postData.admin != "undefined") {
//               var userInfo = await getUserInfo({
//                 userid: returndata[key]["userId"],
//                 contact: 1,
//               });
//               postuseremail = userInfo.data.email;
//               postuserphone = userInfo.data.mobile;
//             } else {
//               var userInfo = await getUserInfo({
//                 userid: returndata[key]["userId"],
//               });
//             }
//             postusername = userInfo.data.username;
//             postuserprofilepicture = userInfo.data.profilepicture;
//           }
//           var posttimediff = await commonfunctions.getTimediffwithcurrent(
//             returndata[key]["createddatetime"],
//           );
//           var comments = await commentCollection.find({
//             postId: returndata[key]["_id"],
//           });
//           var contactnumber = "";
//           if (typeof postData.admin != "undefined") {
//             contactnumber = returndata[key]["contactnumber"];
//           }
//           var data = {
//             _id: returndata[key]["_id"],
//             //   userId :  returndata[key]['userId'] ,
//             topic: returndata[key]["topic"],
//             caption: returndata[key]["caption"],
//             status: returndata[key]["status"],
//             thumbnail: returndata[key]["thumbnail"],
//             youtubeurllink: returndata[key]["youtubeurllink"],
//             createddatetime: await commonfunctions.convertTimeStampval(
//               returndata[key]["createddatetime"],
//             ),
//             liked: likedsavedresult.userlikes,
//             likescount: likedsavedresult.postlikes,
//             saved: likedsavedresult.saved,
//             username: postusername,
//             useremail: postuseremail,
//             userphone: contactnumber,
//             userprofilepicture: postuserprofilepicture,
//             commentscount: comments.length,
//             timediff: posttimediff,
//           };
//         }
//         returnData.push(data);

//         if (typeof postData.admin != "undefined") {
//         } else {
//           /*******User Frontend***********/
//           if (key > 0 && key % 5 == 0) {
//             var data = adsreturnrata[key / 5];
//             if (data != null) {
//               returnData.push(data);
//               newcountdata.push(data);
//             }
//           }
//           /*******User Frontend***********/
//         }
//       }

//       if (typeof postData.admin != "undefined") {
//       } else {
//         if (returndata.length > 5) {
//         } else {
//           /*******User Frontend***********/
//           for (let key = 0; key < parseInt(adsreturnrata.length); key++) {
//             try {
//               if (typeof adsreturnrata[key]._id != "undefined") {
//                 var data = { _id: adsreturnrata[key]["_id"] };
//                 returnData.push(data);
//               }
//             } catch (error) {}

//             //

//             //
//           }
//           /*******User Frontend***********/
//           // adsreturnrata.forEach((element) =>
//           // {
//           //      console.log(element)
//           //     returnData.push(element);
//           //     newcountdata.push(data)
//           // });
//         }
//       }

//       return {
//         count: parseInt(TotalRows.length) + parseInt(newcountdata.length),
//         data: returnData,
//         success: true,
//       };
//     }
//   } catch (error) {}
// };

// Fallback helper in case commonfunctions.getTimediffwithcurrent is missing or misspelled
const calculateTimeDiff = (datetime) => {
  if (
    typeof commonfunctions !== "undefined" &&
    typeof commonfunctions.getTimediffwithcurrent === "function"
  ) {
    return commonfunctions.getTimediffwithcurrent(datetime);
  }
  if (!datetime) return "";
  const created = new Date(datetime).getTime();
  const now = Date.now();
  const diffSec = Math.floor((now - created) / 1000);

  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHrs = Math.floor(diffMin / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  return `${diffDays}d ago`;
};

// Fallback for timestamp formatting
const formatTimestamp = async (datetime) => {
  if (
    typeof commonfunctions !== "undefined" &&
    typeof commonfunctions.convertTimeStampval === "function"
  ) {
    return await commonfunctions.convertTimeStampval(datetime);
  }
  return datetime || "";
};

const getPosts = async (postData) => {
  try {
    if (!postData) {
      return {
        success: false,
        data: [],
        count: 0,
        message: "Invalid request payload",
      };
    }

    // 1. If fetching single post by _id
    if (typeof postData._id !== "undefined" && postData._id) {
      let queryId = postData._id;
      if (ObjectId.isValid(postData._id) && typeof postData._id === "string") {
        queryId = new ObjectId(postData._id);
      }

      const row = await postCollection.findOne({
        $or: [{ _id: queryId }, { _id: postData._id }],
      });

      return {
        data: row,
        success: true,
      };
    }

    // 2. Pagination & Filter Setup
    const checkuserid = postData.checkuserid;
    const perPage = parseInt(postData.perpage, 10) || 10;
    const currentPage = parseInt(postData.currentpage, 10) || 1;
    const sort = { createddatetime: -1 };

    let filter = {};

    if (typeof postData.admin !== "undefined") {
      let adtype = {};
      if (typeof postData.ads !== "undefined" && postData.ads == 1) {
        adtype = { advertisement: 1 };
      }
      filter = {
        $and: [{ status: { $in: [0, 1] } }, adtype],
      };
    } else {
      let blockedbyusers = [];
      if (
        typeof commonfunctions !== "undefined" &&
        typeof commonfunctions.getBlockedbyusers === "function"
      ) {
        blockedbyusers =
          (await commonfunctions.getBlockedbyusers(checkuserid)) || [];
      }

      filter = {
        status: 1,
        // Match both number 0 and string "0" so database type mismatches never break it
        advertisement: { $in: [0, "0"] },
        userId: { $nin: blockedbyusers },
      };
    }

    // Get total count
    const totalCount = await postCollection.countDocuments(filter);

    // Fetch paginated rows (supports both Mongoose and native MongoDB driver)
    const rowsQuery = postCollection
      .find(filter)
      .sort(sort)
      .skip((currentPage - 1) * perPage)
      .limit(perPage);

    const rows =
      typeof rowsQuery.toArray === "function"
        ? await rowsQuery.toArray()
        : await rowsQuery;

    // 3. User Frontend Ads
    let adsreturnrata = [];
    if (
      typeof postData.admin === "undefined" &&
      typeof getAdsDashboard === "function"
    ) {
      const adsDashboard = (await getAdsDashboard(postData)) || [];
      adsreturnrata = adsDashboard;
    }

    const returnData = [];
    let injectedAdsCount = 0;

    // 4. Transform and enrich each post
    for (let key = 0; key < rows.length; key++) {
      const currentItem = rows[key];

      if (typeof postData.list !== "undefined") {
        returnData.push({ _id: currentItem._id });
        continue;
      }

      // Likes and saves check
      let likedsavedresult = { userlikes: 0, postlikes: 0, saved: 0 };
      if (typeof checkLikesSaves === "function") {
        likedsavedresult =
          (await checkLikesSaves({
            userid: checkuserid,
            postid: currentItem._id,
          })) || likedsavedresult;
      }

      // User info check
      let postusername = "";
      let postuserprofilepicture = "";
      let postuseremail = "";
      let postuserphone = "";

      if (currentItem.userId && typeof getUserInfo === "function") {
        const userInfo = await getUserInfo({
          userid: currentItem.userId,
          contact: typeof postData.admin !== "undefined" ? 1 : 0,
        });

        if (userInfo && userInfo.data) {
          postusername = userInfo.data.username || "";
          postuserprofilepicture = userInfo.data.profilepicture || "";
          if (typeof postData.admin !== "undefined") {
            postuseremail = userInfo.data.email || "";
            postuserphone = userInfo.data.mobile || "";
          }
        }
      }

      // Safe time difference
      const posttimediff = calculateTimeDiff(currentItem.createddatetime);

      // Comments count
      let commentsCount = 0;
      if (typeof commentCollection !== "undefined") {
        commentsCount = await commentCollection.countDocuments({
          postId: currentItem._id,
        });
      }

      const contactnumber =
        typeof postData.admin !== "undefined"
          ? currentItem.contactnumber || ""
          : "";

      const data = {
        _id: currentItem._id,
        topic: currentItem.topic,
        caption: currentItem.caption,
        status: currentItem.status,
        thumbnail: currentItem.thumbnail,
        youtubeurllink: currentItem.youtubeurllink,
        createddatetime: await formatTimestamp(currentItem.createddatetime),
        liked: likedsavedresult.userlikes || 0,
        likescount: likedsavedresult.postlikes || 0,
        saved: likedsavedresult.saved || 0,
        username: postusername,
        useremail: postuseremail,
        userphone: contactnumber || postuserphone,
        userprofilepicture: postuserprofilepicture,
        commentscount: commentsCount,
        timediff: posttimediff,
      };

      returnData.push(data);

      // Inject ads every 5 posts for users
      if (typeof postData.admin === "undefined" && (key + 1) % 5 === 0) {
        const adIndex = Math.floor((key + 1) / 5) - 1;
        if (adsreturnrata[adIndex]) {
          returnData.push(adsreturnrata[adIndex]);
          injectedAdsCount++;
        }
      }
    }

    return {
      count: totalCount + injectedAdsCount,
      data: returnData,
      success: true,
    };
  } catch (error) {
    console.error("Error in getPosts:", error);
    throw error;
  }
};
const updatePost = async (postData) => {
  let id = postData.id;

  let status = postData.status;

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
  return {
    success: true,
    message: "Updated successfully",
  };
};

const deleteStream = async (postData) => {
  let _id = postData.id;
  let userId = postData.userid;

  await streamCollection.findOneAndUpdate(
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

const checkPermissions = async (postData) => {
  let userresult = await userCollection.findOne({ _id: postData.userid });
  let roleresult = await roleCollection.findOne({ _id: userresult.role });

  var permissions = roleresult.permissions;

  permissions = JSON.parse(permissions);

  return {
    success: true,
    data: permissions,
  };
};

const checkAuser = async (postData) => {
  let checkrows = await userCollection.find({
    $and: [
      {
        username: postData.username,
      },
      {
        email: postData.useremail,
      },
      {
        _id: postData.userid,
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

const getNewentriescount = async (postData) => {
  var newentries = await newentriesnotificationsCollection.findOne();

  return {
    success: true,
    data: newentries,
  };
};
const updateNewentriescount = async (postData) => {
  var type = postData.type;

  if (type == "posts") {
    await newentriesnotificationsCollection.updateMany({ $set: { posts: 0 } });
  }
  if (type == "ads") {
    await newentriesnotificationsCollection.updateMany({ $set: { ads: 0 } });
  }
  if (type == "orders") {
    await newentriesnotificationsCollection.updateMany({ $set: { orders: 0 } });
  }
  if (type == "challenges") {
    await newentriesnotificationsCollection.updateMany({
      $set: { challenges: 0 },
    });
  }

  if (type == "schools") {
    await newentriesnotificationsCollection.updateMany({
      $set: { schools: 0 },
    });
  }
  if (type == "teachers") {
    await newentriesnotificationsCollection.updateMany({
      $set: { teachers: 0 },
    });
  }
  if (type == "students") {
    await newentriesnotificationsCollection.updateMany({
      $set: { students: 0 },
    });
  }

  if (type == "enquiries") {
    await newentriesnotificationsCollection.updateMany({
      $set: { enquiries: 0 },
    });
  }

  if (type == "streams") {
    await newentriesnotificationsCollection.updateMany({
      $set: { streams: 0 },
    });
  }

  return {
    success: true,
    data: newentries,
  };
};
const getSaved = async (postData) => {
  try {
    let userid = postData.userid;
    if (!userid) {
      return { success: false, message: "User ID is required", data: [] };
    }

    // 1. Find all saved post IDs for this user
    const savedDocs = await saveCollection.find({
      userId: new ObjectId(userid),
    });

    if (!savedDocs || savedDocs.length === 0) {
      return { success: true, count: 0, data: [] };
    }

    const savedPostIds = savedDocs.map((doc) => doc.postId);

    // 2. Fetch blocked users (if any)
    let blockedbyusers = [];
    if (commonfunctions && commonfunctions.getBlockedbyusers) {
      blockedbyusers = await commonfunctions.getBlockedbyusers(userid);
    }

    // 3. Aggregate posts from the new collection with client details
    const results = await postCollection.aggregate([
      {
        $match: {
          _id: { $in: savedPostIds },
          userId: { $nin: blockedbyusers },
        },
      },
      {
        $lookup: {
          from: "clients",
          localField: "userId",
          foreignField: "_id",
          as: "clientInfo",
        },
      },
      {
        $unwind: {
          path: "$clientInfo",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $sort: { createddatetime: -1 },
      },
    ]);

    // 4. Map the new schema fields
    const returnData = [];
    for (let post of results) {
      let userProfilePic = "";
      if (post.clientInfo && post.clientInfo.profilepicture) {
        userProfilePic = await commonfunctions.getImageExistsOrnot(
          "user",
          post.clientInfo.profilepicture,
        );
      }

      let timeDiff = "";
      if (commonfunctions && commonfunctions.getTimediffwithcurrent) {
        timeDiff = await commonfunctions.getTimediffwithcurrent(
          post.createddatetime,
        );
      }

      returnData.push({
        _id: post._id.toString(),
        userId: post.userId ? post.userId.toString() : "",
        title: post.title || "Untitled",
        description: post.description || "",
        videoUrl: post.videoUrl || "",
        rules: post.rules || "",
        category: post.category || "General",
        difficulty: post.difficulty || "Medium",
        duration: post.duration || "7 Days",
        prizeType: post.prizeType || "Badge",
        viewsCount: post.viewsCount || 0,
        likesCount: post.likesCount || 0,
        commentsCount: post.commentsCount || 0,
        savesCount: post.savesCount || 0,
        createddatetime: post.createddatetime,
        saved: true,
        username: post.clientInfo ? post.clientInfo.username : "creator",
        userprofilepicture: userProfilePic,
        timediff: timeDiff,
      });
    }

    return {
      success: true,
      count: returnData.length,
      data: returnData,
    };
  } catch (error) {
    console.error("Error in getSaved:", error);
    return { success: false, message: "Failed to fetch saved posts", data: [] };
  }
};

// const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// const nowISTString = () =>
//   new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 16);

// const parseRange = (g) => {
//   const m = String(g).match(/^(\d+)\s*-\s*(\d+)$/);
//   return m ? [Number(m[1]), Number(m[2])] : null;
// };

// const calcAge = (dob) => {
//   if (!dob) return null;
//   const d = new Date(dob);
//   if (isNaN(d.getTime())) return null;
//   const now = new Date();
//   let age = now.getFullYear() - d.getFullYear();
//   const m = now.getMonth() - d.getMonth();
//   if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
//   return age;
// };

// // returns: null  -> no age filtering (no user / no dob)
// //          []    -> user has an age but no group matches
// //          [...] -> the user's matching age groups
// const getUserAgeGroups = async (userid) => {
//   if (!userid) return null;
//   try {
//     const u = await getUserInfo({ userid });
//     const age = calcAge(u?.data?.dob);
//     if (age === null) return null;

//     // distinct() flattens arrays, so it works for string or array agegroup fields
//     const all = await challengeCollection.distinct("agegroup", { status: 1 });
//     return all.filter((g) => {
//       const r = g && parseRange(g);
//       return r && age >= r[0] && age <= r[1];
//     });
//   } catch (e) {
//     console.error("getUserAgeGroups failed:", e.message);
//     return null;
//   }
// };

// const getChallengesByCategory = async (postData) => {
//   try {
//     postData = postData && typeof postData === "object" ? postData : {};

//     const perPage = parseInt(postData.perpage, 10) || 10;
//     const page = Math.max(parseInt(postData.page, 10) || 1, 1);

//     const and = [{ status: 1 }, { enddatetime: { $gte: nowISTString() } }];

//     // category ("All" = no categoryid sent)
//     if (postData.categoryid) and.push({ categoryid: postData.categoryid });

//     // age group from the user's dob; $in matches a string or any item of an array
//     const myGroups = await getUserAgeGroups(postData.userid);
//     if (myGroups) and.push({ agegroup: { $in: myGroups } });

//     // search
//     const search = String(postData.search || "").trim();
//     if (search) {
//       const rx = new RegExp(escapeRegex(search), "i");
//       and.push({ $or: [{ title: rx }, { description: rx }] });
//     }

//     const filter = { $and: and };

//     const totalCount = await challengeCollection.countDocuments(filter);

//     const rows = await challengeCollection
//       .find(filter)
//       .sort({ createddatetime: -1 })
//       .skip((page - 1) * perPage)
//       .limit(perPage)
//       .lean();

//     const catMap = {};
//     try {
//       const cats = await categoryCollection.find({}).lean();
//       cats.forEach((c) => (catMap[String(c._id)] = c.name));
//     } catch (e) {
//       console.error("category lookup failed:", e.message);
//     }

//     const data = [];
//     for (const row of rows) {
//       let imageurl = "";
//       if (row.image) {
//         try {
//           imageurl = await commonfunctions.getImageExistsOrnot(
//             "challengeImages",
//             row.image,
//           );
//         } catch (e) {
//           console.error("challenge image failed:", e.message);
//         }
//       }

//       let joinedcount = 0;
//       try {
//         const subs = await getChallengesubmissions({
//           challengeid: row._id,
//           url: postData.url,
//         });
//         joinedcount = (subs?.data || []).length;
//       } catch (e) {
//         console.error("submissions count failed:", e.message);
//       }

//       data.push({
//         _id: row._id,
//         title: row.title,
//         description: row.description || "",
//         prize: row.prize,
//         currency: row.currency || "",
//         image: imageurl,
//         categoryid: row.categoryid || "",
//         categoryname: row.categoryid
//           ? catMap[String(row.categoryid)] || ""
//           : "",
//         limit: row.limit || 0,
//         startdatetime: row.startdatetime,
//         enddatetime: row.enddatetime,
//         joinedcount,
//       });
//     }

//     return {
//       success: true,
//       data,
//       count: totalCount,
//       page,
//       hasMore: page * perPage < totalCount,
//     };
//   } catch (error) {
//     console.error("getChallengesByCategory error:", error);
//     return {
//       success: false,
//       data: [],
//       count: 0,
//       page: 1,
//       hasMore: false,
//       message: error.message,
//     };
//   }
// };

// // ---------- helpers ----------
// const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// const nowISTString = () =>
//   new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 16);

// const calcAge = (dob) => {
//   if (!dob) return null;
//   const d = new Date(dob);
//   if (isNaN(d.getTime())) return null;
//   const now = new Date();
//   let age = now.getFullYear() - d.getFullYear();
//   const m = now.getMonth() - d.getMonth();
//   if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
//   return age;
// };

// // "6-8" / "6-8, 9-12" / "13+" -> [[6,8],[9,12]] / [[13,200]]
// const extractRanges = (v) => {
//   const s = String(v);
//   const ranges = [];
//   for (const m of s.matchAll(/(\d+)\s*-\s*(\d+)/g)) ranges.push([+m[1], +m[2]]);
//   for (const m of s.matchAll(/(\d+)\s*\+/g)) ranges.push([+m[1], 200]);
//   return ranges;
// };

// // groups = null -> no age filtering (no user / no dob)
// // groups = []   -> user has an age but no stored group matches
// // const getUserAgeGroups = async (userid) => {
// //   if (!userid) return { age: null, groups: null };
// //   try {
// //     const u = await getUserInfo({ userid });
// //     const age = calcAge(u?.data?.dob);
// //     if (age === null) return { age: null, groups: null };

// //     const all = await challengeCollection.distinct("agegroup", { status: 1 });
// //     const groups = all.filter(
// //       (g) => g && extractRanges(g).some(([min, max]) => age >= min && age <= max),
// //     );
// //     return { age, groups };
// //   } catch (e) {
// //     console.error("getUserAgeGroups failed:", e.message);
// //     return { age: null, groups: null };
// //   }
// // };

// const getUserAgeGroups = async (userid) => {
//   try {
//     let dob = null;

//     // read dob directly from the users collection
//     try {
//       const user = await mongoose
//         .model("clients")
//         .findById(userid)
//         .select("dob")
//         .lean();
//       dob = user?.dob;
//     } catch (e) {}

//     // fallback
//     if (!dob) {
//       const info = await getUserInfo({ userid });
//       dob = info?.data?.dob;
//     }

//     const age = calcAge(dob);
//     if (age === null) return []; // unknown age -> nothing matches

//     const all = await challengeCollection.distinct("agegroup", { status: 1 });
//     return all.filter(
//       (g) =>
//         g && extractRanges(g).some(([min, max]) => age >= min && age <= max),
//     );
//   } catch (e) {
//     console.error("getUserAgeGroups failed:", e.message);
//     return [];
//   }
// };

// // ---------- main function ----------
// const getChallengesByCategory = async (postData) => {
//   try {
//     postData = postData && typeof postData === "object" ? postData : {};

//     const perPage = parseInt(postData.perpage, 10) || 10;
//     const page = Math.max(parseInt(postData.page, 10) || 1, 1);

//     const and = [{ status: 1 }, { enddatetime: { $gte: nowISTString() } }];

//     // category: match string or ObjectId storage
//     if (postData.categoryid) {
//       const ids = [postData.categoryid];
//       if (mongoose.Types.ObjectId.isValid(postData.categoryid)) {
//         ids.push(new mongoose.Types.ObjectId(postData.categoryid));
//       }
//       and.push({ categoryid: { $in: ids } });
//     }

//     // age group from the user's dob
//     const { age, groups } = await getUserAgeGroups(postData.userid);
//     if (groups) and.push({ agegroup: { $in: groups } });

//     // search
//     const search = String(postData.search || "").trim();
//     if (search) {
//       const rx = new RegExp(escapeRegex(search), "i");
//       and.push({ $or: [{ title: rx }, { description: rx }] });
//     }

//     const filter = { $and: and };
//     const totalCount = await challengeCollection.countDocuments(filter);

//     const rows = await challengeCollection
//       .find(filter)
//       .sort({ createddatetime: -1 })
//       .skip((page - 1) * perPage)
//       .limit(perPage)
//       .lean();

//     const catMap = {};
//     try {
//       const cats = await categoryCollection.find({}).lean();
//       cats.forEach((c) => (catMap[String(c._id)] = c.name));
//     } catch (e) {
//       console.error("category lookup failed:", e.message);
//     }

//     const data = [];
//     for (const row of rows) {
//       let imageurl = "";
//       if (row.image) {
//         try {
//           imageurl = await commonfunctions.getImageExistsOrnot(
//             "challengeImages",
//             row.image,
//           );
//         } catch (e) {
//           console.error("challenge image failed:", e.message);
//         }
//       }

//       let joinedcount = 0;
//       try {
//         const subs = await getChallengesubmissions({
//           challengeid: row._id,
//           url: postData.url,
//         });
//         joinedcount = (subs?.data || []).length;
//       } catch (e) {
//         console.error("submissions count failed:", e.message);
//       }

//       data.push({
//         _id: row._id,
//         title: row.title,
//         description: row.description || "",
//         prize: row.prize,
//         currency: row.currency || "",
//         image: imageurl,
//         categoryid: row.categoryid || "",
//         categoryname: row.categoryid
//           ? catMap[String(row.categoryid)] || ""
//           : "",
//         limit: row.limit || 0,
//         startdatetime: row.startdatetime,
//         enddatetime: row.enddatetime,
//         joinedcount,
//       });
//     }

//     return {
//       success: true,
//       data,
//       count: totalCount,
//       page,
//       hasMore: page * perPage < totalCount,
//       debug: {
//         age,
//         ageGroups: groups,
//         categoryid: postData.categoryid || "All",
//       },
//     };
//   } catch (error) {
//     console.error("getChallengesByCategory error:", error);
//     return {
//       success: false,
//       data: [],
//       count: 0,
//       page: 1,
//       hasMore: false,
//       message: error.message,
//     };
//   }
// };

// ---------- helpers ----------
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const nowISTString = () =>
  new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 16);

const calcAge = (dob) => {
  if (!dob) return null;
  const d = new Date(dob);
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age;
};

// "6-8" / "6-8, 9-12" / "13+" -> [[6,8],[9,12]] / [[13,200]]
const extractRanges = (v) => {
  const s = String(v);
  const ranges = [];
  for (const m of s.matchAll(/(\d+)\s*-\s*(\d+)/g)) ranges.push([+m[1], +m[2]]);
  for (const m of s.matchAll(/(\d+)\s*\+/g)) ranges.push([+m[1], 200]);
  return ranges;
};

// returns an ARRAY of age groups that match the user's age
// empty array = nothing matches
const getUserAgeGroups = async (userid) => {
  try {
    let dob = null;

    // read dob directly from the users collection
    try {
      const user = await mongoose
        .model("clients")
        .findById(userid)
        .select("dob")
        .lean();
      dob = user?.dob;
    } catch (e) {}

    // fallback
    if (!dob) {
      const info = await getUserInfo({ userid });
      dob = info?.data?.dob;
    }

    const age = calcAge(dob);
    if (age === null) return [];

    const all = await challengeCollection.distinct("agegroup", { status: 1 });
    return all.filter(
      (g) =>
        g && extractRanges(g).some(([min, max]) => age >= min && age <= max),
    );
  } catch (e) {
    console.error("getUserAgeGroups failed:", e.message);
    return [];
  }
};

// ---------- main function ----------
const getChallengesByCategory = async (postData) => {
  try {
    postData = postData && typeof postData === "object" ? postData : {};

    if (!postData.userid) {
      return {
        success: false,
        data: [],
        count: 0,
        message: "userid is required",
      };
    }

    const perPage = parseInt(postData.perpage, 10) || 10;
    const page = Math.max(parseInt(postData.page, 10) || 1, 1);

    const and = [{ status: 1 }, { enddatetime: { $gte: nowISTString() } }];

    // category: match string or ObjectId storage
    if (postData.categoryid) {
      const ids = [postData.categoryid];
      if (mongoose.Types.ObjectId.isValid(postData.categoryid)) {
        ids.push(new mongoose.Types.ObjectId(postData.categoryid));
      }
      and.push({ categoryid: { $in: ids } });
    }

    // age group filter (always applied)
    const groups = await getUserAgeGroups(postData.userid);
    and.push({ agegroup: { $in: groups } });

    // search
    const search = String(postData.search || "").trim();
    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      and.push({ $or: [{ title: rx }, { description: rx }] });
    }

    const filter = { $and: and };
    const totalCount = await challengeCollection.countDocuments(filter);

    const rows = await challengeCollection
      .find(filter)
      .sort({ createddatetime: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean();

    const catMap = {};
    try {
      const cats = await categoryCollection.find({}).lean();
      cats.forEach((c) => (catMap[String(c._id)] = c.name));
    } catch (e) {
      console.error("category lookup failed:", e.message);
    }

    const data = [];
    for (const row of rows) {
      let imageurl = "";
      if (row.image) {
        try {
          imageurl = await commonfunctions.getImageExistsOrnot(
            "challengeImages",
            row.image,
          );
        } catch (e) {
          console.error("challenge image failed:", e.message);
        }
      }

      let joinedcount = 0;
      try {
        const subs = await getChallengesubmissions({
          challengeid: row._id,
          url: postData.url,
        });
        joinedcount = (subs?.data || []).length;
      } catch (e) {
        console.error("submissions count failed:", e.message);
      }

      data.push({
        _id: row._id,
        title: row.title,
        description: row.description || "",
        prize: row.prize,
        currency: row.currency || "",
        image: imageurl,
        categoryid: row.categoryid || "",
        categoryname: row.categoryid
          ? catMap[String(row.categoryid)] || ""
          : "",
        limit: row.limit || 0,
        startdatetime: row.startdatetime,
        enddatetime: row.enddatetime,
        joinedcount,
      });
    }

    return {
      success: true,
      data,
      count: totalCount,
      page,
      hasMore: page * perPage < totalCount,
    };
  } catch (error) {
    console.error("getChallengesByCategory error:", error);
    return {
      success: false,
      data: [],
      count: 0,
      page: 1,
      hasMore: false,
      message: error.message,
    };
  }
};

module.exports = {
  registerUser,
  loginUser,
  resetPassword,
  updatePassword,
  changePassword,
  getSettings,
  updateSettings,
  settingsimageUpload,
  profileimageUpload,

  updateSmtpSettings,
  updateSocialSettings,
  updateSeoSettings,
  updateFooterSettings,
  updateAdSettings,

  updatePaymentSettings,
  updateProfile,
  getProfile,
  getUsers,
  updateUser,
  deleteUser,

  getRoles,
  updateRole,
  deleteRole,

  getCms,
  updateCms,

  getEmailtemplates,
  updateEmailtemplate,
  addSchool,
  getSchools,
  updateSchool,
  deleteSchool,
  getSubjects,
  updateSubject,
  deleteSubject,

  getChallenges,
  getUpcomingchallenges,
  updateChallenge,
  deleteChallenge,
  getChallengesubmissionsAll,
  setCurrentChallenge,
  updateChallengewinner,
  getWinners,

  getClients,
  getPosts,
  getAdsDashboard,
  getPostDetailInfo,
  updatePost,

  getTableCounts,

  getEnquiries,

  deleteStream,

  getSaved,

  checkAuser,
  checkPermissions,

  getNewentriescount,
  updateNewentriescount,
  getChallengesByCategory,
};

// var strtotime = require('strtotime');
// const fs = require("fs");

// /***Models****/

// let blockedCollection = require('./models/blockedlists');

// let newentriesnotificationsCollection = require('./models/newentriesnotifications');

// /***Models****/
// var os = require("os");

// var hostname = os.hostname();

// const updateAdminnewentries= async(type,updatevalue='') => {

//   var newentries =  await newentriesnotificationsCollection.findOne();

//    if(newentries == null){

//    var newentryinsert=  new newentriesnotificationsCollection({
//             schools:0 ,
//             subjects:0 ,
//             teachers:0 ,
//             students:0 ,
//             posts:0 ,
//             ads:0 ,
//             orders:0 ,
//             streams:0 ,
//             challenges:0 ,
//             enquiries:0
//             });
//             newentryinsert.save() ;

//     newentries =  await newentriesnotificationsCollection.findOne();

//   }

//   if (type == 'schools') {
//   await newentriesnotificationsCollection.updateMany({}, { $inc: { schools: 1 } })
// }

// if (type == 'teachers') {
//   await newentriesnotificationsCollection.updateMany({}, { $inc: { teachers: 1 } })
// }

// if (type == 'students') {
//   await newentriesnotificationsCollection.updateMany({}, { $inc: { students: 1 } })
// }

// if (type == 'posts') {
//   await newentriesnotificationsCollection.updateMany({}, { $inc: { posts: 1 } })
// }

// if (type == 'ads') {
//   await newentriesnotificationsCollection.updateMany({}, { $inc: { ads: 1 } })
// }

// if (type == 'orders') {
//   await newentriesnotificationsCollection.updateMany({}, { $inc: { orders: 1 } })
// }

// if (type == 'streams') {
//   await newentriesnotificationsCollection.updateMany({}, { $inc: { streams: 1 } })
// }

// if (type == 'challenges') {
//   await newentriesnotificationsCollection.updateMany({}, { $inc: { challenges: 1 } })
// }

// if (type == 'enquiries') {
//   await newentriesnotificationsCollection.updateMany({}, { $inc: { enquiries: 1 } })
// }

// }

// const getImagePostThumbnailbyUrl= async(videourl) => {

//  var youtubeviid = videourl.replace('https://www.youtube.com/watch?v=','')

//   var youtubeviid = videourl.replace('https://youtu.be/','')

//     var youtubeviid = videourl.replace('https://www.youtube.com/shorts/','')

// youtubeviid = youtubeviid.split('&');

// return  'https://img.youtube.com/vi/'+youtubeviid[0]+'/0.jpg';

// }

// const getAlteredYoutubeUrlLink= async(videourl) => {

//     if( videourl.includes('https://www.youtube.com/shorts/') === true ) {
//      var youtubeviid = videourl.replace('https://www.youtube.com/shorts/','')

//      return  'https://youtu.be/'+youtubeviid

// }else{

//     return videourl
// }

// }

// const getInvoiceUrl= async() => {

// if( hostname == 'Amigoways'){
//  var frontUrl ="http://localhost/alfakids/";

// }else{
//     var frontUrl ="https://www.alfakidz.com/";

// }

// return frontUrl+'assets/'
// }

// const getLogoImage= async() => {

// if( hostname == 'Amigoways'){
//  var frontUrl ="http://localhost/alfakids/";

// }else{
//     var frontUrl ="https://www.alfakidz.com/";

// }

//   return frontUrl+'assets/images/'+'logo.png';

// }

// const getImageExistsOrnot= async(type, image) => {

// if( hostname == 'Amigoways'){
//  var frontUrl ="http://localhost/alfakids/";

// }else{
//     var frontUrl ="https://www.alfakidz.com/";

// }

// if(type == 'post'){

//     var filepath ='assets/images/posts/'
// }
// if(type == 'user'){

//     var filepath ='assets/images/users/'
// }
// if(type == 'blog'){

//     var filepath ='assets/images/blog/'
// }

//  var exists = false;
// if(typeof image != 'undefined'){
//     exists = fs.existsSync(filepath+image)

// }

// if (exists ) {
//    return frontUrl+filepath+image;
// } else {
//   return frontUrl+'assets/images/'+'logo.png';
// }

// }

// const getDistanceBetweenTwolats= async(LatLongs) => {

//          $lat1=LatLongs.fromlatitude
//         $lon1=LatLongs.fromlongitude

//         $lat2=LatLongs.tolatitude
//         $lon2=LatLongs.tolongitude

//         if(typeof LatLongs.fromlatitude != 'undefined'){
//              $R = 6371; // km
//         $dLat =  ($lat2-$lat1) * (Math.PI / 180);
//         $dLon =  ($lon2-$lon1) * (Math.PI / 180);
//         $lat1 =  ($lat1) * (Math.PI / 180);
//         $lat2 =  ($lat2) * (Math.PI / 180);

//         $a = Math.sin($dLat/2) * Math.sin($dLat/2) +Math.sin($dLon/2) * Math.sin($dLon/2) * Math.cos($lat1) * Math.cos($lat2);
//         $c = 2 * Math.atan2(Math.sqrt($a), Math.sqrt(1-$a));
//         $d = $R * $c;

//  return parseInt($d);
//          }else{
//             return 0;
//         }

// }

// const AddDaysWithCurrenttimeVal= async(days) => {

//   var current_date = new Date(new Date().toLocaleString('en', {timeZone: 'Asia/Kolkata'}))

//    current_date.setDate(current_date.getDate() + days);

// var currentyear = current_date.getFullYear()
// var currentmonth = ((current_date.getMonth() + 1)  < 10 ) ?  '0'+ (current_date.getMonth() + 1) :(current_date.getMonth() + 1) ;
// var today = (current_date.getDate()  < 10 ) ?  '0'+ current_date.getDate():current_date.getDate();
// var currenthours = (current_date.getHours()  < 10 ) ?  '0'+ current_date.getHours():current_date.getHours();
// var currentminutes = (current_date.getMinutes() < 10 ) ?  '0'+current_date.getMinutes() :current_date.getMinutes()

// var currentseconds =(current_date.getSeconds() < 10 ) ?  '0'+current_date.getSeconds() :current_date.getSeconds()

// var createddatetime = currentyear + '-' + currentmonth + '-' + today + "T"+currenthours+':'+currentminutes+":"+currentseconds+".000Z";
// var currenttimestamp = currentyear + '-' + currentmonth + '-' + today + "T"+currenthours+':'+currentminutes+":"+currentseconds+".000Z";
// var currenttimestampval = currentyear + '-' + currentmonth + '-' + today + "T"+currenthours+':'+currentminutes+":"+currentseconds+".000Z";

//   return createddatetime;

// }

// const getCurrenttimeVal= async() => {

//      var current_date = new Date(new Date().toLocaleString('en', {timeZone: 'Asia/Kolkata'}))

// var currentyear = current_date.getFullYear()
// var currentmonth = ((current_date.getMonth() + 1)  < 10 ) ?  '0'+ (current_date.getMonth() + 1) :(current_date.getMonth() + 1) ;
// var today = (current_date.getDate()  < 10 ) ?  '0'+ current_date.getDate():current_date.getDate();
// var currenthours = (current_date.getHours()  < 10 ) ?  '0'+ current_date.getHours():current_date.getHours();
// var currentminutes = (current_date.getMinutes() < 10 ) ?  '0'+current_date.getMinutes() :current_date.getMinutes()

// var currentseconds =(current_date.getSeconds() < 10 ) ?  '0'+current_date.getSeconds() :current_date.getSeconds()

// var createddatetime = currentyear + '-' + currentmonth + '-' + today + "T"+currenthours+':'+currentminutes+":"+currentseconds+".000Z";
// var currenttimestamp = currentyear + '-' + currentmonth + '-' + today + "T"+currenthours+':'+currentminutes+":"+currentseconds+".000Z";
// var currenttimestampval = currentyear + '-' + currentmonth + '-' + today + "T"+currenthours+':'+currentminutes+":"+currentseconds+".000Z";

//   return createddatetime;

// }

// const getTimediffwithtwodates=   async(greaterdate,lesserdate) => {

//   var difference = (strtotime(greaterdate)  ) - strtotime(lesserdate);

//     var minutesDifference = Math.floor(difference/60);
//     var hoursDifference = Math.floor(difference/3600 );
//     var daysDifference = Math.floor(difference /86400 );
//     var  MonthDifference = Math.floor(difference /2620800 );
//     var  YearDifference = Math.floor(difference /31449600  );

// return daysDifference;

// }

// const getTimediffwithcurrent=   async(timestampVal) => {

// const current_date = new Date(new Date().toLocaleString('en', {timeZone: 'Asia/Kolkata'}))
// var currentyear = current_date.getFullYear()
// var currentmonth = ((current_date.getMonth() + 1)  < 10 ) ?  '0'+ (current_date.getMonth() + 1) :(current_date.getMonth() + 1) ;
// var today = (current_date.getDate()  < 10 ) ?  '0'+ current_date.getDate():current_date.getDate();
// var currenthours = (current_date.getHours()  < 10 ) ?  '0'+ current_date.getHours():current_date.getHours();
// var currentminutes = (current_date.getMinutes() < 10 ) ?  '0'+current_date.getMinutes() :current_date.getMinutes()

// let createddatetime = currentyear + '-' + currentmonth + '-' + today + "T"+currenthours+':'+currentminutes+":00.000Z";
// let currenttimestamp = currentyear + '-' + currentmonth + '-' + today + "T"+currenthours+':'+currentminutes+":00.000Z";

//     var difference = (strtotime(currenttimestamp)  ) - strtotime(timestampVal);

//     var minutesDifference = Math.floor(difference/60);
//     var hoursDifference = Math.floor(difference/3600 );
//     var daysDifference = Math.floor(difference /86400 );
//     var  MonthDifference = Math.floor(difference /2620800 );
//     var  YearDifference = Math.floor(difference /31449600  );

// var posttimediff='Just now';

//     if(parseInt(YearDifference) > 0 ){
//     posttimediff=YearDifference +' years ago';

//     }else if(parseInt(MonthDifference) > 0 ){
//     posttimediff=MonthDifference +' months ago';
//     }else if(parseInt(daysDifference) > 0 ){
//     posttimediff=daysDifference +' days ago';
//     }else if(parseInt(hoursDifference) > 0 ){
//     posttimediff=hoursDifference +' hours ago';
//     }else if(parseInt(minutesDifference) > 0 ){
//     posttimediff=minutesDifference +' minutes ago';
//     }

// return posttimediff;

// }

// const convertTimeStampval =   async(timestampVal) => {
// /*

// const current_date = new Date()
// var currentyear = new_date.getFullYear()
// var currentmonth = ((new_date.getMonth() + 1)  < 10 ) ?  '0'+ (new_date.getMonth() + 1) :(new_date.getMonth() + 1) ;
// var today = (current_date.getDate()  < 10 ) ?  '0'+ current_date.getDate():current_date.getDate();
// var currenthours = (current_date.getHours()  < 10 ) ?  '0'+ current_date.getHours():current_date.getHours();
// var currentminutes = (current_date.getMinutes() < 10 ) ?  '0'+current_date.getMinutes() :current_date.getMinutes()

// var currenttimestamp = currentyear + '-' + currentmonth + '-' + today + "T"+currenthours+':'+currentminutes+":00.000Z";

// */

// var months_arr = ['January','February','March','April','May','June','July','August','September','October','November','December'];
// var date = new Date(timestampVal);
// var year = date.getFullYear();
// // var month = months_arr[date.getUTCMonth()];
// // var day = date.getUTCDate();
// // var hours = date.getUTCHours();
// // var minutes = "0" + date.getUTCMinutes();
// // var seconds = "0" + date.getSeconds();

// var month = months_arr[date.getMonth()];
// var day = date.getDate();
// var hours = date.getHours();
// var minutes = "0" + date.getMinutes();
// var seconds = "0" + date.getSeconds();

// var timevalue = hours + ':' + minutes.substr(-2)+' AM';

// if(hours >= 12){

//     hours =  (hours > 12) ? parseInt(hours) - parseInt(12) : hours;

//     timevalue = hours + ':' + minutes.substr(-2)+' PM';
// }

// var fulldate = month+' '+day+', '+year+' '+timevalue;
// var convdataTime = month+' '+day;

// return fulldate;

// }

// const getBlockedbyusers = async(blockeduserid)=>{

//     //blockeduserid == currentuserid
//   var result = await blockedCollection.find({

//                 blockeduserId: blockeduserid
//            })

// var returnData=[]
//   for(let key=0;key<parseInt(result.length); key++ ){

//       returnData[key]=result[key].blockedbyuserId;
//   }

//   return returnData;

// }

// const getRandomnumber= async() => {
//     var d=new Date( );

// var randnum=Math.floor(Math.random() * (12 - 1) + 1)

// var text = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"+d.getTime()
//   var a = text.split("")  ;

// var c=0;
// var randomtext=[]

// for(let i =0 ; i<=6;i++ ){

//  var j = Math.floor(Math.random() * (46 - 1) + 1) ;

//             randomtext.push(a[j])

// }

//   return randomtext.join("");

// }

// const getDummytimeVal= async() => {

// var randnum=Math.floor(Math.random() * (12 - 1) + 1)

// randnum = (randnum <= 9) ? '0'+randnum : randnum

//  return "2024-"+randnum+"-30T11:29:52.000Z";

// }
// module.exports = {
//     getAlteredYoutubeUrlLink,
// getImagePostThumbnailbyUrl,

// convertTimeStampval,
// getTimediffwithcurrent,
// getBlockedbyusers,
// getCurrenttimeVal,
// getDummytimeVal,
// getDistanceBetweenTwolats,
// getImageExistsOrnot,
// AddDaysWithCurrenttimeVal,

// getTimediffwithtwodates,

// updateAdminnewentries,
// getLogoImage,
// getRandomnumber,

// getInvoiceUrl

// }

const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");
const os = require("os");

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const transporter = nodemailer.createTransport({
  secure: true,
  host: "smtp.hostinger.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

/**
 * @param {string} userId -
 * @param {string} expiresIn -
 * @returns {string} -
 */
const generateToken = (userId, expiresIn = "1h") => {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn });
};

/**
 * @param {string} token -
 * @returns {object} -
 * @throws {Error} -
 */
const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

/**
 * @param {string} to -
 * @param {string} subject -
 * @param {string} html -
 * @returns {Promise<void>}
 */

const sendEmail = async (to, subject, html) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      html,
    };
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Email sending failed.");
  }
};
const getCurrenttimeVal = async () => {
  var current_date = new Date(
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
  var currentseconds =
    current_date.getSeconds() < 10
      ? "0" + current_date.getSeconds()
      : current_date.getSeconds();

  return (
    currentyear +
    "-" +
    currentmonth +
    "-" +
    today +
    "T" +
    currenthours +
    ":" +
    currentminutes +
    ":" +
    currentseconds +
    ".000Z"
  );
};

const getRandomnumber = async () => {
  var d = new Date();
  var text = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ" + d.getTime();
  var a = text.split("");
  var randomtext = [];

  for (let i = 0; i <= 6; i++) {
    var j = Math.floor(Math.random() * (46 - 1) + 1);
    randomtext.push(a[j]);
  }

  return randomtext.join("");
};

const updateAdminnewentries = async (type) => {
  const newentriesnotificationsCollection = require("./models/newentriesnotifications"); // adjust path to your actual model file

  var newentries = await newentriesnotificationsCollection.findOne();

  if (newentries == null) {
    var newentryinsert = new newentriesnotificationsCollection({
      schools: 0,
      subjects: 0,
      teachers: 0,
      students: 0,
      posts: 0,
      ads: 0,
      orders: 0,
      streams: 0,
      challenges: 0,
      enquiries: 0,
    });
    await newentryinsert.save();
    newentries = await newentriesnotificationsCollection.findOne();
  }

  if (type == "schools")
    await newentriesnotificationsCollection.updateMany(
      {},
      { $inc: { schools: 1 } },
    );
  if (type == "teachers")
    await newentriesnotificationsCollection.updateMany(
      {},
      { $inc: { teachers: 1 } },
    );
  if (type == "students")
    await newentriesnotificationsCollection.updateMany(
      {},
      { $inc: { students: 1 } },
    );
  if (type == "posts")
    await newentriesnotificationsCollection.updateMany(
      {},
      { $inc: { posts: 1 } },
    );
  if (type == "ads")
    await newentriesnotificationsCollection.updateMany(
      {},
      { $inc: { ads: 1 } },
    );
  if (type == "orders")
    await newentriesnotificationsCollection.updateMany(
      {},
      { $inc: { orders: 1 } },
    );
  if (type == "streams")
    await newentriesnotificationsCollection.updateMany(
      {},
      { $inc: { streams: 1 } },
    );
  if (type == "challenges")
    await newentriesnotificationsCollection.updateMany(
      {},
      { $inc: { challenges: 1 } },
    );
  if (type == "enquiries")
    await newentriesnotificationsCollection.updateMany(
      {},
      { $inc: { enquiries: 1 } },
    );
};

const verifytoken = (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token)
    return res.status(401).json({ success: false, message: "Access Denied" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(400).json({ success: false, message: "Invalid Token" });
  }
};

// const getImageExistsOrnot = async (type, image) => {
//   const hostname = os.hostname();

//   const frontUrl =
//     hostname === "DESKTOP-BPNEBT1"
//       ? "http://localhost:3000/"
//       : // ? 'http://localhost:5050/'
//         // : 'https://amigo.scriptzol.in/';
//         // : "https://www.kasjewellery.org/"
//         // : "https://www.umycompany.com/";
//         "https://icspro.in/";

//   let relativeUrlPath = "";
//   let absoluteDirPath = "";

//   if (type === "projectdocuments") {
//     relativeUrlPath = "assets/images/projectdocuments/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/projectdocuments/",
//     );
//   } else if (type === "socialplatformicons") {
//     relativeUrlPath = "assets/images/socialplatformicons/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/socialplatformicons/",
//     );
//   } else if (type === "userimages") {
//     relativeUrlPath = "assets/images/userimages/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/userimages/");
//   } else if (type === "companylogo") {
//     relativeUrlPath = "assets/images/companylogo/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/companylogo/");
//   } else if (type === "companysampleexcel") {
//     relativeUrlPath = "assets/images/companysampleexcel/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/companysampleexcel/",
//     );
//   } else if (type === "bucertificates") {
//     relativeUrlPath = "assets/images/bucertificates/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/bucertificates/",
//     );
//   } else if (type === "panfile") {
//     relativeUrlPath = "assets/images/panfile/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/panfile/");
//   }

//   //  bareacts
//   else if (type === "bareacts") {
//     relativeUrlPath = "assets/images/bareacts/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/bareacts/");
//   }

//   //
//   else if (type === "noticetemplate") {
//     relativeUrlPath = "assets/images/noticetemplate/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/noticetemplate/",
//     );
//   } else if (type === "noticeabstractdocuments") {
//     relativeUrlPath = "assets/images/noticeabstractdocuments/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/noticeabstractdocuments/",
//     );
//   }
//   //
//   else if (type === "taskscheduleproof") {
//     relativeUrlPath = "assets/images/taskscheduleproof/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/taskscheduleproof/",
//     );
//   }

//   //
//   else if (type === "aadharinfo") {
//     relativeUrlPath = "assets/images/aadharinfo/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/aadharinfo/");
//   }
//   //
//   else if (type === "personimage") {
//     relativeUrlPath = "assets/images/personimage/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/personimage/");
//   } else if (type === "excelsheetdata") {
//     relativeUrlPath = "assets/images/excelsheetdata/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/excelsheetdata/",
//     );
//   }

//   // vendorcopy
//   else if (type === "vendorsampleexcel") {
//     relativeUrlPath = "assets/images/vendorsampleexcel/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/vendorsampleexcel/",
//     );
//   }

//   // excel uplaod data
//   else if (type === "uploadedbusinessunits") {
//     relativeUrlPath = "assets/images/uploadedbusinessunits/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/uploadedbusinessunits/",
//     );
//   }
//   //
//   else if (type === "welcomeimage") {
//     relativeUrlPath = "assets/images/welcomeimage/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/welcomeimage/");
//   } else if (type === "agreementcopy") {
//     relativeUrlPath = "assets/images/agreementcopy/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/agreementcopy/",
//     );
//   }

//   // jewels
//   else if (type === "products") {
//     relativeUrlPath = "assets/images/products/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/products/");
//   } else if (type === "jewelProducts") {
//     relativeUrlPath = "assets/images/jewelProducts/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/jewelProducts/",
//     );
//   } else if (type === "vendorimage") {
//     relativeUrlPath = "assets/images/vendorimage/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/vendorimage/");
//   } else if (type === "jewelProductGroups") {
//     relativeUrlPath = "assets/images/jewelProductGroups/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/jewelProductGroups/",
//     );
//   } else if (type === "productModels") {
//     relativeUrlPath = "assets/images/productModels/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/productModels/",
//     );
//   } else if (type === "ledgerImage") {
//     relativeUrlPath = "assets/images/ledgerImage/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/ledgerImage/");
//   } else if (type === "employeeImage") {
//     relativeUrlPath = "assets/images/employeeImage/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/employeeImage/",
//     );
//   } else if (type === "customerImages") {
//     relativeUrlPath = "assets/images/customerImages/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/customerImages/",
//     );
//   } else if (type === "notificationImages") {
//     relativeUrlPath = "assets/images/notificationImages/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/notificationImages/",
//     );
//   }

//   // ── ADDED: training materials (images/videos/audios all share this folder) ──
//   else if (type === "trainingmaterials") {
//     relativeUrlPath = "assets/images/trainingmaterials/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/trainingmaterials/",
//     );
//   }

//   // If image is an array, handle each file
//   // if (Array.isArray(image)) {
//   //   const urls = image.map((img) => {
//   //     if (!img) return frontUrl + "images/logo.png";
//   //     const fullImagePath = path.join(absoluteDirPath, img);
//   //     const exists = fs.existsSync(fullImagePath);
//   //     return exists ? frontUrl + relativeUrlPath + img : frontUrl + "images/logo.png";
//   //   });
//   //   return urls; // return array of URLs
//   // }

//   // productImage
//   else if (type === "productImage") {
//     relativeUrlPath = "assets/images/productImage/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/productImage/");
//   } else if (type === "attachment") {
//     relativeUrlPath = "assets/images/stockadjustmentfile/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/stockadjustmentfile/",
//     );
//   }

//   // assets
//   else if (type === "assets") {
//     relativeUrlPath = "assets/images/assets/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/assets/");
//   }
//   //
//   else if (type === "testingImageUrl") {
//     relativeUrlPath = "assets/images/testingImageUrl/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/testingImageUrl/",
//     );
//   }

//   //
//   else if (type === "adminimages") {
//     relativeUrlPath = "assets/images/adminimages/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/adminimages/");
//   }
//   // else {
//   //   return frontUrl + "assets/images/logo.png";
//   // }
//   else if (type === "themesettings") {
//     relativeUrlPath = "assets/images/themesettings/";
//     absoluteDirPath = path.resolve(
//       __dirname,
//       "../assets/images/themesettings/",
//     );
//   } else {
//     relativeUrlPath = "assets/images/";
//     absoluteDirPath = path.resolve(__dirname, "../assets/images/");
//     return frontUrl + relativeUrlPath + "logo.png";
//   }

//   const fullImagePath = path.join(absoluteDirPath, image || "");

//   // console.log(`Checking for file: ${fullImagePath}`);
//   // console.log('Current __dirname:', __dirname);
//   // console.log('Resolved absoluteDirPath:', absoluteDirPath);
//   // console.log('Check file exists:', fs.existsSync(fullImagePath));

//   const imageExists = image && fs.existsSync(fullImagePath);

//   if (imageExists) {
//     return frontUrl + relativeUrlPath + image;
//   } else {
//     return frontUrl + "images/logo.png";
//   }
// };
const getImageExistsOrnot = async (type, image) => {
  const hostname = os.hostname();

  const frontUrl =
    hostname === "DESKTOP-BPNEBT1"
      ? "http://localhost:3000/"
      : "https://icspro.in/";

  let relativeUrlPath = "";
  let absoluteDirPath = "";

  if (type === "studentProfiles" || type === "user") {
    relativeUrlPath = "assets/images/studentProfiles/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/studentProfiles/",
    );
  } else if (type === "projectdocuments") {
    relativeUrlPath = "assets/images/projectdocuments/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/projectdocuments/",
    );
  } else if (type === "socialplatformicons") {
    relativeUrlPath = "assets/images/socialplatformicons/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/socialplatformicons/",
    );
  } else if (type === "userimages") {
    relativeUrlPath = "assets/images/userimages/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/userimages/");
  } else if (type === "companylogo") {
    relativeUrlPath = "assets/images/companylogo/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/companylogo/");
  } else if (type === "companysampleexcel") {
    relativeUrlPath = "assets/images/companysampleexcel/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/companysampleexcel/",
    );
  } else if (type === "bucertificates") {
    relativeUrlPath = "assets/images/bucertificates/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/bucertificates/",
    );
  } else if (type === "panfile") {
    relativeUrlPath = "assets/images/panfile/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/panfile/");
  } else if (type === "bareacts") {
    relativeUrlPath = "assets/images/bareacts/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/bareacts/");
  } else if (type === "noticetemplate") {
    relativeUrlPath = "assets/images/noticetemplate/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/noticetemplate/",
    );
  } else if (type === "noticeabstractdocuments") {
    relativeUrlPath = "assets/images/noticeabstractdocuments/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/noticeabstractdocuments/",
    );
  } else if (type === "taskscheduleproof") {
    relativeUrlPath = "assets/images/taskscheduleproof/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/taskscheduleproof/",
    );
  } else if (type === "aadharinfo") {
    relativeUrlPath = "assets/images/aadharinfo/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/aadharinfo/");
  } else if (type === "personimage") {
    relativeUrlPath = "assets/images/personimage/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/personimage/");
  } else if (type === "excelsheetdata") {
    relativeUrlPath = "assets/images/excelsheetdata/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/excelsheetdata/",
    );
  } else if (type === "vendorsampleexcel") {
    relativeUrlPath = "assets/images/vendorsampleexcel/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/vendorsampleexcel/",
    );
  } else if (type === "uploadedbusinessunits") {
    relativeUrlPath = "assets/images/uploadedbusinessunits/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/uploadedbusinessunits/",
    );
  } else if (type === "welcomeimage") {
    relativeUrlPath = "assets/images/welcomeimage/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/welcomeimage/");
  } else if (type === "agreementcopy") {
    relativeUrlPath = "assets/images/agreementcopy/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/agreementcopy/",
    );
  } else if (type === "products") {
    relativeUrlPath = "assets/images/products/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/products/");
  } else if (type === "jewelProducts") {
    relativeUrlPath = "assets/images/jewelProducts/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/jewelProducts/",
    );
  } else if (type === "vendorimage") {
    relativeUrlPath = "assets/images/vendorimage/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/vendorimage/");
  } else if (type === "jewelProductGroups") {
    relativeUrlPath = "assets/images/jewelProductGroups/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/jewelProductGroups/",
    );
  } else if (type === "productModels") {
    relativeUrlPath = "assets/images/productModels/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/productModels/",
    );
  } else if (type === "ledgerImage") {
    relativeUrlPath = "assets/images/ledgerImage/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/ledgerImage/");
  } else if (type === "employeeImage") {
    relativeUrlPath = "assets/images/employeeImage/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/employeeImage/",
    );
  } else if (type === "customerImages") {
    relativeUrlPath = "assets/images/customerImages/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/customerImages/",
    );
  } else if (type === "notificationImages") {
    relativeUrlPath = "assets/images/notificationImages/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/notificationImages/",
    );
  } else if (type === "trainingmaterials") {
    relativeUrlPath = "assets/images/trainingmaterials/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/trainingmaterials/",
    );
  } else if (type === "productImage") {
    relativeUrlPath = "assets/images/productImage/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/productImage/");
  } else if (type === "attachment") {
    relativeUrlPath = "assets/images/stockadjustmentfile/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/stockadjustmentfile/",
    );
  } else if (type === "assets") {
    relativeUrlPath = "assets/images/assets/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/assets/");
  } else if (type === "testingImageUrl") {
    relativeUrlPath = "assets/images/testingImageUrl/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/testingImageUrl/",
    );
  } else if (type === "adminimages") {
    relativeUrlPath = "assets/images/adminimages/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/adminimages/");
  } else if (type === "themesettings") {
    relativeUrlPath = "assets/images/themesettings/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/themesettings/",
    );
  } else if (type === "challengeCategories") {
    relativeUrlPath = "assets/images/challengeCategories/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/challengeCategories/",
    );
  } else if (type === "challengeImages") {
    relativeUrlPath = "assets/images/challengeImages/";
    absoluteDirPath = path.resolve(
      __dirname,
      "../assets/images/challengeImages/",
    );
  } else {
    relativeUrlPath = "assets/images/";
    absoluteDirPath = path.resolve(__dirname, "../assets/images/");
  }

  const fullImagePath = path.join(absoluteDirPath, image || "");
  const imageExists = image && fs.existsSync(fullImagePath);

  if (imageExists) {
    return frontUrl + relativeUrlPath + image;
  } else {
    return frontUrl + "assets/images/logo.png";
  }
};

const sendMail = async ({ to, subject, text, html }) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
    html,
  };

  return transporter.sendMail(mailOptions);
};

const getMobileImageUrl = async (imagePath) => {
  if (!imagePath) return "";
  const cleanPath = imagePath.replace(/^\/+/, "");
  return `https://icspro.in/${cleanPath}`;
};

module.exports = {
  generateToken,
  verifyToken,
  sendEmail,
  verifytoken,
  getImageExistsOrnot,
  sendMail,
  getMobileImageUrl,
  getCurrenttimeVal,
  getRandomnumber,
  updateAdminnewentries,
};

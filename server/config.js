const nodemailer = require('nodemailer');
const crypto = require('crypto');
const assert = require('assert');
const md5 = require("md5");
const multer = require("multer");
var path = require('path')
const fs = require("fs");
/***Models****/
let userCollection = require('./models/users');
let settingsCollection = require('./models/settings');
let roleCollection = require('./models/roles');
let cmsCollection = require('./models/cms');
let emailtemplateCollection = require('./models/emailtemplate');
let schoolCollection = require('./models/school');
let subjectCollection = require('./models/subject');

/***Models****/
/***Variables****/
let folderStorage = '../src/assets/';
let logofolderStorage = `${folderStorage}images/`;
let profilefolderStorage = `${folderStorage}images/profile/`;

let adminemail = "homenath@amigoways.com";
/***Variables****/

//File Storage
const settingsStorage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, logofolderStorage)
    },
    filename: function(req, file, cb) {
        var _extension = path.extname(file.originalname);
        var logofilePath = `${logofolderStorage}${file.fieldname}${_extension}`;
        if (fs.existsSync(logofilePath)) {
            fs.unlinkSync(logofilePath);
        }
        cb(null, `${file.fieldname}${_extension}`)
    }
})
const settingsimageUpload = multer({
    storage: settingsStorage
})

//Profile Storage
const profileStorage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, profilefolderStorage)
    },
    filename: function(req, file, cb) {
        var _extension = path.extname(file.originalname);
        var logofilePath = `${profilefolderStorage}${file.fieldname}${_extension}`;
        if (fs.existsSync(logofilePath)) {
            fs.unlinkSync(logofilePath);
        }
        cb(null, `${file.fieldname}${_extension}`)
    }
})
const profileimageUpload = multer({
    storage: profileStorage
})

//File Storage


const smtpconfig  = async function() {
 
 try {
        var result =   settingsCollection.findOne()
            .then(async (data) => {

                return {
                    data: data,
                    success: true,
                    message: 'Data Fetched'
                };
            })
            .catch((err) => {
                return {
                    data: user,
                    success: false,
                    message: 'Something went wrong'
                };
            });

              global.smtpemail=result;
        return result;
    } catch (error) {
           return error;
    }

}


 

 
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


const sendMail = async function(from, to, sub, emailBody)   {
  const smtpdata = await smtpconfig( );

 var smtpConfigdata=smtpdata.data;

const transporter = nodemailer.createTransport({

    host: smtpConfigdata.smtphost,
    port: smtpConfigdata.smtpport,
    secure: true,
    auth: {
        user:  smtpConfigdata.smtpusername,
        pass:  smtpConfigdata.smtppassword,
    }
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
            //console.log(err)
            return false
        } else {
            return true
        }
    })
};



// const getuserByEmail = async (email) => {};
const registerUser = async (name, username, email, password) => {
    try {
        let username = email;
        let userpassword = (password);
        var result = await userCollection.findOne({
                $and: [{
                    username: username
                }, {
                    password: userpassword
                }],
            })
            .then(async (user) => {
                if (user != null) {
                    return {
                        data: user,
                        success: true,
                        message: 'Login successful'
                    };
                } else {
                    return {
                        data: user,
                        success: false,
                        message: 'Invalid credentials'
                    };
                }
            })
            .catch((err) => {
                return {
                    data: user,
                    success: false,
                    message: 'Something went wrong'
                };
            });
        return result;
    } catch (error) {
        console.log(error);
    }
};
const loginUser = async (postData) => {
    try {
        let username = postData.email;
        let userpassword = postData.password;
        var result = await userCollection.findOne({
                $and: [{
                    $or: [{
                        username: username
                    }, {
                        email: username
                    }]
                }, {
                    password: userpassword
                }],
            })
            .then(async (user) => {
                if (user != null) {
                    return {
                        data: user,
                        success: true,
                        message: 'Login successful'
                    };
                } else {
                    return {
                        data: user,
                        success: false,
                        message: 'Invalid credentials'
                    };
                }
            })
            .catch((err) => {
                return {
                    data: user,
                    success: false,
                    message: 'Something went wrong'
                };
            });
        return result;
    } catch (error) {
        console.log(error);
    }
};
const resetPassword = async (postData) => {
    try {
        let emailid = postData.email;
        let token = md5(emailid);
        await userCollection.findOneAndUpdate({
            email: emailid
        }, {
            $set: {
                token: token
            },
        });
       
        var  resetPasswordMessage= postData.url+'reset-password/'+token;
        var result = await userCollection.find({
                email: emailid
            })
            .then(async (user) => {
                if (user != null && user.length > 0) {
                    sendMail(adminemail, emailid, 'resetPassword',resetPasswordMessage);
                    return {
                        data: user,
                        success: true,
                        message: 'Password reset link has been sent to your email'
                    };
                } else {
                    return {
                        data: user,
                        success: false,
                        message: 'Email has not been registered'
                    };
                }
            })
            .catch((err) => {
                
                return {
                    data: user,
                    success: false,
                    message: 'Something went wrong'
                };
            });
        return result;
    } catch (error) {
        console.log(error);
    }
}
const updatePassword = async (postData) => {
    let token = postData.token;
    let password = postData.password;
    let tokenExists = await userCollection.find({
            token: token
        })
        .then(async (user) => {
            if (user != null && user.length > 0) {
                return {
                    success: true
                };
            } else {
                return {
                    success: false,
                    message: 'The Link is Expired'
                };
            }
        })
    if (tokenExists.success) {
        await userCollection.findOneAndUpdate({
            token: token
        }, {
            $set: {
                password: password,
            },
        });
        return {
            success: true,
            message: 'Updated successfully'
        };
    } else {
        return tokenExists;
    }
}
const encryptData = async (textToencrypt) => {
    return encrypted = md5(textToencrypt);
}
const changePassword = async (postData) => {
    let _id = postData.userid;
    let currentpassword = postData.currentpassword;
    let newpassword = postData.newpassword;
    let currentPasswordOk = await userCollection.find({
            $and: [{
                _id: _id
            }, {
                password: currentpassword
            }],
        })
        .then(async (user) => {
            if (user != null && user.length > 0) {
                return {
                    success: true
                };
            } else {
                return {
                    success: false,
                    message: 'Password wrong'
                };
            }
        })
    if (currentPasswordOk.success) {
        await userCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                password: newpassword,
            },
        });
        return {
            success: true,
            message: 'Updated successfully'
        };
    } else {
        return currentPasswordOk;
    }
}
const updateSettings = async (postData) => {
    let companyname = postData.companyname;
    let address = postData.address;
    let city = postData.city;
    let country = postData.country;
    let state = postData.state;
    let email = postData.email;
    let phone = postData.phone;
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
            website: website
        },
    });
    return {
        success: true,
        message: 'Updated successfully'
    };
}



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
            smtpport: smtpport
        },
    });
    return {
        success: true,
        message: 'Updated successfully'
    };
}
const updateSocialSettings = async (postData) => {
    let facebook = postData.facebook;
    await settingsCollection.findOneAndUpdate({
        $set: {
            facebook: postData.facebook,
            instagram: postData.instagram,
            youtube: postData.youtube,
            linkedin: postData.linkedin,
            pinterest: postData.pinterest
        },
    });
    return {
        success: true,
        message: 'Updated successfully'
    };
}

const updateSeoSettings = async (postData) => {
     
    await settingsCollection.findOneAndUpdate({
        $set: {
            meta_title: postData.meta_title,
            meta_keywords: postData.meta_keywords,
            meta_description: postData.meta_description 
        },
    });
    return {
        success: true,
        message: 'Updated successfully'
    };
}


const updateFooterSettings = async (postData) => {
     
    await settingsCollection.findOneAndUpdate({
        $set: {
            footer_content: postData.footer_content 
        },
    });
    return {
        success: true,
        message: 'Updated successfully'
    };
}




const getSettings = async () => {
    try {
        var result = await settingsCollection.findOne()
            .then(async (data) => {
                return {
                    data: data,
                    success: true,
                    message: 'Login successful'
                };
            })
            .catch((err) => {
                return {
                    data: user,
                    success: false,
                    message: 'Something went wrong'
                };
            });
        return result;
    } catch (error) {
        console.log(error);
    }
};

const updateProfile = async (postData) => {
    let _id = postData.id;


    await userCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                profilepicture: postData.profilepicture
               
            },
        });
    return {
        success: true,
        message: 'Updated successfully'
    };
}


const getProfile = async (postData) => {
    if(typeof postData.id !== 'undefined' &&  postData.id !='' ){ 
    try {
        var result = await userCollection.findOne({
                _id: postData.id
            })
            .then(async (data) => {
                return {
                    data: data,
                    success: true,
                    message: 'Data Fetched'
                };
            })
            .catch((err) => {
                return {
                    data: user,
                    success: false,
                    message: 'Something went wrong'
                };
            });
        return result;
    } catch (error) {
        console.log(error);
    }
    }
};


const getUsers = async (postData) => {
    try {
        if (typeof  postData._id !== 'undefined') {
            let _id = postData._id;
            var findbyid = {
                _id: _id
            };
            let rows = await userCollection.findOne({
                _id: _id
            });
            return {
                data: rows,
                success: true
            };
        } else {
            let perPage=postData.perpage;
            let currentPage=postData.currentpage;
            let TotalRows = await userCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                });
            let rows = await userCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                }).skip((currentPage-1)*perPage).limit(perPage);

             

             
            return {
                count:TotalRows.length,
                data: rows,
                success: true
            };
        }
    } catch (error) {
        console.log(error)
        return error;
    }
}

const deleteUser= async (postData) => {
let _id = postData.id;


  await userCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                status: 2,
            },
        });
        return {
            success: true,
            message: 'Deleted successfully'
        };

}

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
    if (typeof _id !== 'undefined') {
        await userCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                name: name,
                username: username,
                email: email,
                role:role,
                status:status
            },
        });
        return {
            success: true,
            message: 'Updated successfully'
        };
    } else {


     var checkEmailUsernameExists = await userCollection.findOne({
            $and: [{
                $or: [{
                    username: username
                }, {
                    email: email
                }]
            } ],
        })
        .then(async (user) => {
            if (user != null) {

                    return {
                        data: user,
                        success: false,
                        message: 'Email / username Exists'
                    };

            } else {

                    const newuser = new userCollection({
                    name: name,
                    username: username,
                    email: email,
                    role:role,
                      status:status 
                    });
                    newuser.save().then();
                    return {
                    success: true,
                    message: 'Inserted successfully'
                    };
                
            }
        })
        .catch((err) => {
            return {
                data: user,
                success: false,
                message: 'Something went wrong'
            };
        });



        return checkEmailUsernameExists;

       
    }
}


const getRoles = async (postData) => {
    try {
        if (typeof  postData._id !== 'undefined') {
            let _id = postData._id;
            var findbyid = {
                _id: _id
            };
            let rows = await roleCollection.findOne({
                _id: _id
            });
            return {
                data: rows,
                success: true
            };
        } else {
            let perPage=postData.perpage;
            let currentPage=postData.currentpage;
            let TotalRows = await roleCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                });
            let rows = await roleCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                }).skip((currentPage-1)*perPage).limit(perPage);

             

             
            return {
                count:TotalRows.length,
                data: rows,
                success: true
            };
        }
    } catch (error) {
        console.log(error)
        return error;
    }
}

const deleteRole= async (postData) => {
let _id = postData.id;


  await roleCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                status: 2,
            },
        });
        return {
            success: true,
            message: 'Deleted successfully'
        };

}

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
    let permissions = JSON.stringify(postData.permissions) ;
    let status = postData.status;
     
    let _id = postData._id;
    if (typeof _id !== 'undefined') {
        await roleCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                name: name,
                permissions: permissions,
                status:status 
            },
        });
        return {
            success: true,
            message: 'Updated successfully'
        };
    } else {
        const newrole = new roleCollection({
             name: name,
             permissions: permissions,
                status:status 
        });
        newrole.save().then();
        return {
            success: true,
            message: 'Inserted successfully'
        };
    }
}


const getCms = async (postData) => {
    try {
        if (typeof  postData._id !== 'undefined') {
            let _id = postData._id;
            var findbyid = {
                _id: _id
            };
            let rows = await cmsCollection.findOne({
                _id: _id
            });
            return {
                data: rows,
                success: true
            };
        } else {
            let perPage=postData.perpage;
            let currentPage=postData.currentpage;
            let TotalRows = await userCollection.find();
            let rows = await cmsCollection.find().skip((currentPage-1)*perPage).limit(perPage);

             

             
            return {
                count:TotalRows.length,
                data: rows,
                success: true
            };
        }
    } catch (error) {
        console.log(error)
        return error;
    }
}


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
    let content = postData.content  ;
    let status = postData.status;
     
    let _id = postData._id;
    if (typeof _id !== 'undefined') {
        await cmsCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                name: name,
                content: content ,
                  status:status 
            },
        });
        return {
            success: true,
            message: 'Updated successfully'
        };
    } else {
        const newcms = new cmsCollection({
             name: name,
               content: content 
        });
        newcms.save().then();
        return {
            success: true,
            message: 'Inserted successfully'
        };
    }
}




const getEmailtemplates = async (postData) => {
    try {
        if (typeof  postData._id !== 'undefined') {
            let _id = postData._id;
            var findbyid = {
                _id: _id
            };
            let rows = await emailtemplateCollection.findOne({
                _id: _id
            });
            return {
                data: rows,
                success: true
            };
        } else {
            let perPage=postData.perpage;
            let currentPage=postData.currentpage;
            let TotalRows = await userCollection.find();
            let rows = await emailtemplateCollection.find().skip((currentPage-1)*perPage).limit(perPage);

             

             
            return {
                count:TotalRows.length,
                data: rows,
                success: true
            };
        }
    } catch (error) {
        console.log(error)
        return error;
    }
}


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
    let content = postData.content  ;
     let status = postData.status;
     
    let _id = postData._id;
    if (typeof _id !== 'undefined') {
        await emailtemplateCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                name: name,
                content: content ,
                status:status
            },
        });
        return {
            success: true,
            message: 'Updated successfully'
        };
    } else {
        const newemailtemplate = new emailtemplateCollection({
             name: name,
               content: content ,
               status:status
        });
        newemailtemplate.save().then();
        return {
            success: true,
            message: 'Inserted successfully'
        };
    }
}



const getSubjects = async (postData) => {
    try {
        if (typeof  postData._id !== 'undefined') {
            let _id = postData._id;
            var findbyid = {
                _id: _id
            };
            let rows = await subjectCollection.findOne({
                _id: _id
            });
            return {
                data: rows,
                success: true
            };
        } else {
            let perPage=postData.perpage;
            let currentPage=postData.currentpage;
            let TotalRows = await userCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                });
            let rows = await subjectCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                }).skip((currentPage-1)*perPage).limit(perPage);

             

             
            return {
                count:TotalRows.length,
                data: rows,
                success: true
            };
        }
    } catch (error) {
        console.log(error)
        return error;
    }
}

const updateSubject = async (postData) => {
    
    let name = postData.name;
      let status = postData.status;
     
    let _id = postData._id;
    if (typeof _id !== 'undefined') {
        await subjectCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                name: name ,
                status:status
            },
        });
        return {
            success: true,
            message: 'Updated successfully'
        };
    } else {
        const newsubject = new subjectCollection({
             name: name,
             
                status:status
        });
        newsubject.save().then();
        return {
            success: true,
            message: 'Inserted successfully'
        };
    }
}


const deleteSubject= async (postData) => {
let _id = postData.id;


  await subjectCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                status: 2,
            },
        });
        return {
            success: true,
            message: 'Deleted successfully'
        };

}
const getSchools = async (postData) => {
    try {
        if (typeof  postData._id !== 'undefined') {
            let _id = postData._id;
            var findbyid = {
                _id: _id
            };
            let rows = await schoolCollection.findOne({
                _id: _id
            });
            return {
                data: rows,
                success: true
            };
        } else {
            let perPage=postData.perpage;
            let currentPage=postData.currentpage;
            let TotalRows = await userCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                });
            let rows = await schoolCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                }).skip((currentPage-1)*perPage).limit(perPage);

             

             
            return {
                count:TotalRows.length,
                data: rows,
                success: true
            };
        }
    } catch (error) {
        console.log(error)
        return error;
    }
}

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
    if (typeof _id !== 'undefined') {
        await schoolCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                name: name ,
                status:status,
                address1: address1,
                address2: address2,
                city: city,
                country: country,
                state: state,
                phone: phone,
                email: email,
                website: website,
                 pincode: pincode
            },
        });
        return {
            success: true,
            message: 'Updated successfully'
        };
    } else {
        const newschool = new schoolCollection({
             name: name ,
                status:status,
                address1: address1,
                address2: address2,
                city: city,
                country: country,
                state: state,
                phone: phone,
                email: email,
                website: website,
                 pincode: pincode
        });
        newschool.save().then();
        return {
            success: true,
            message: 'Inserted successfully'
        };
    }
}
const deleteSchool= async (postData) => {
let _id = postData.id;


  await schoolCollection.findOneAndUpdate({
            _id: _id
        }, {
            $set: {
                status: 2,
            },
        });
        return {
            success: true,
            message: 'Deleted successfully'
        };

}

const getTableCounts = async (postData) => {
let userTotalRows = await userCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                });

let schoolTotalRows = await schoolCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                });

let subjectTotalRows = await subjectCollection.find({
                                    $and: [{
                                        $or: [{
                                            status: 0
                                        }, {
                                            status: 1
                                        }]
                                    } ]
                                });
  return {
                
                data: { usersCount:userTotalRows.length,
                 schoolsCount:schoolTotalRows.length,
                 subjectsCount:subjectTotalRows.length},
                success: true
            };

}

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

    getSchools,
    updateSchool,
    deleteSchool,
    getSubjects,
    updateSubject,
    deleteSubject,


    getTableCounts

}
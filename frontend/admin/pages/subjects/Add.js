import React, { useEffect, useState } from "react";

import {
  Url,
  CommonNotify,
  UrlSplitter,
  checkEmptyUndefined,
  redirectPage,
  checkpermissionredirect,
} from "./../../Api.js";
import {
  Allowsubjects_view,
  Allowsubjects_add,
  Allowsubjects_edit,
  Allowsubjects_delete,
} from "./../../Permissions.js";

import Header from "../../includes/Header";
import Sidebar from "../../includes/Sidebar";
import Navbar from "../../includes/Navbar";
import Pagetitle from "../../includes/Pagetitle";

import Footer from "../../includes/Footer";

const General = () => {
  const [notification, setnotification] = useState("");
  const [notificationtype, setnotificationtype] = useState("");

  const [id] = useState(UrlSplitter(4));

  const [name, setName] = useState("");
  const [status, setStatus] = useState(1);

  const [submitLoading, setsubmitLoading] = useState(false);

  const Getsubject = async (e) => {
    try {
      var postdata = { _id: id };

      const response = await fetch(Url + "getsubject", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postdata }),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.success) {
            var subjectdata = data.data;
            setName(subjectdata.name);
            setStatus(subjectdata.status);
          } else {
            //
          }
        });
    } catch (error) {
      //
    }
  };

  const Updatesubject = async (e) => {
    e.preventDefault();
    setsubmitLoading(true);
    if (checkEmptyUndefined(name) === false) {
      setnotificationtype("error");
      setnotification("* Fields Required");
      setsubmitLoading(false);
      return false;
    }

    try {
      var statusupdate =
        typeof status == "undefined" || status == "" || status == "1" ? "1" : 0;
      var postdata = { _id: id, name: name, status: statusupdate };

      const response = await fetch(Url + "updatesubject", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postdata }),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.success) {
            setnotificationtype("success");
            setnotification(data.message);
            redirectPage("subjects");
          } else {
            setnotificationtype("error");
            setnotification(data.message);
          }
        });
      setsubmitLoading(false);
    } catch (error) {}
  };

  const handleSubjectInput = (e) => {
    setnotification("");
    var name = e.target.name;
    var value = e.target.value;
    console.log(value);
    switch (name) {
      case "name":
        setName(value);

        break;
      case "status":
        setStatus(value);

        break;

      default:
        break;
    }
  };

  useEffect(() => {
    Getsubject(id);

    if (typeof id != "undefined" && id != "") {
      checkpermissionredirect(Allowsubjects_edit);
    } else {
      checkpermissionredirect(Allowsubjects_add);
    }
  }, []);

  return (
    <div id="app">
      <Header
        title={typeof id !== "undefined" ? "Edit Subject" : "Add Subject"}
      />

      <Sidebar activePage="Subjects" activeChildPage="Add" />
      <div id="main">
        <Navbar />

        <div className="main-content container-fluid">
          <Pagetitle
            activePage={
              typeof id !== "undefined" ? "Edit Subject" : "Add Subject"
            }
          />
          <div className="row match-height">
            <div className="col-md-6 col-12 mx-auto">
              <div className="card">
                <div className="card-header">
                  <h4 className="card-title">
                    {typeof id !== "undefined" ? "Edit Subject" : "Add Subject"}
                  </h4>
                </div>
                <div className="card-content">
                  <div className="card-body">
                    <form className="form form-horizontal">
                      <div className="form-body">
                        <div className="row">
                          <div className="col-md-4">
                            <label>
                              Name <span className="field-required">*</span>
                            </label>
                          </div>
                          <div className="col-md-8 form-group">
                            <input
                              className="form-control"
                              value={name}
                              type="text"
                              name="name"
                              placeholder="Name"
                              onChange={(e) => handleSubjectInput(e)}
                              required
                            />
                          </div>

                          <div className="col-md-4">
                            <label>
                              Status <span className="field-required">*</span>
                            </label>
                          </div>
                          <div className="col-md-8 form-group">
                            <select
                              className="form-control"
                              name="status"
                              onChange={(e) => handleSubjectInput(e)}
                            >
                              <option
                                value="1"
                                selected={1 == status ? "selected" : ""}
                              >
                                Active
                              </option>
                              <option
                                value="0"
                                selected={0 == status ? "selected" : ""}
                              >
                                InActive
                              </option>
                            </select>
                          </div>

                          {submitLoading === false ? (
                            <div className="col-sm-12 d-flex justify-content-end">
                              <button
                                type="submit"
                                className="btn btn-primary me-1 mb-1"
                                onClick={Updatesubject}
                              >
                                Submit
                              </button>
                            </div>
                          ) : (
                            ""
                          )}
                          {notification !== ""
                            ? CommonNotify(notification, notificationtype)
                            : ""}
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
};
export default General;

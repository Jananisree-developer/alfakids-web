import React, { useEffect, useState } from "react";
import {
  convertTimeStamp,
  baseUrl,
  Url,
  ModalPopupDelete,
  UpdateNotify,
  checkpermissionredirect,
} from "./../../Api.js";

import { Allowenquiries_view } from "./../../Permissions.js";

import Header from "../../includes/Header";
import Sidebar from "../../includes/Sidebar";
import Navbar from "../../includes/Navbar";
import Pagetitle from "../../includes/Pagetitle";

import Footer from "../../includes/Footer";

//import Pagination from "../../includes/Pagination";

const Postlist = () => {
  const [enquiriesList, setenquiriesList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(10);

  //const [notification, setnotification] = useState("");
  //const [notificationtype, setnotificationtype] = useState("");
  const [nPages, setnPages] = useState(1);
  const [pageNumbers, setpageNumbers] = useState(
    [...Array(nPages + 1).keys()].slice(1),
  );

  //const nPages = Math.ceil(enquiriesList.length / recordsPerPage)

  const goToNextPage = () => {
    if (currentPage !== nPages) {
      setCurrentPage(currentPage + 1);
      GetEnquiries();
    }
  };
  const goToPrevPage = () => {
    if (currentPage !== nPages) {
      setCurrentPage(currentPage - 1);
      GetEnquiries();
    }
  };

  const goToPage = (value) => {
    setCurrentPage(value);

    GetEnquiries(value);
  };

  const GetEnquiries = async (value) => {
    // let formData = new FormData()
    //  formData.append('currentpage', currentPage)
    //   formData.append('perpage', recordsPerPage)

    value = typeof value !== "undefined" ? value : currentPage;

    var postdata = { currentpage: value, perpage: recordsPerPage };

    const response = await fetch(Url + "getenquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ postdata }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setenquiriesList(data.data);
          if (data.count > 1) {
            //setnPages(data.count / recordsPerPage);

            setpageNumbers(
              [
                ...Array(Math.ceil(data.count / recordsPerPage) + 1).keys(),
              ].slice(1),
            );
          }
        } else {
        }
      });
  };

  const convertTimeStampval = (timestampVal) => {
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
    var date = new Date(timestampVal * 1000);
    var year = date.getFullYear();
    var month = months_arr[date.getMonth()];
    var day = date.getDate();
    var hours = date.getHours();
    var minutes = "0" + date.getMinutes();
    var seconds = "0" + date.getSeconds();
    var fulldate =
      month +
      " " +
      day +
      ", " +
      year +
      " " +
      hours +
      ":" +
      minutes.substr(-2) +
      ":" +
      seconds.substr(-2);
    var convdataTime = month + " " + day;
    return fulldate;
  };

  // const indexOfLastRecord = currentPage * recordsPerPage;
  //  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  //  const currentRecords = enquiriesList.slice(indexOfFirstRecord, indexOfLastRecord);
  //  const nPages = Math.ceil(enquiriesList.length / recordsPerPage)

  //pagination part

  const updateEntriescount = async () => {
    var postdata = { type: "enquiries" };
    const response = await fetch(Url + "update-entries-count", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ postdata }),
    })
      .then((response) => response.json())
      .then((data) => {});
  };

  useEffect(() => {
    GetEnquiries();
    checkpermissionredirect(Allowenquiries_view);
    updateEntriescount();
  }, []);

  //pagination part

  return (
    <div id="app">
      <Header title="Enquiries List" />

      <Sidebar activePage="Enquiries" />
      <div id="main">
        <Navbar />

        <div className="main-content container-fluid">
          <Pagetitle activePage="Enquiries" />

          {ModalPopupDelete()}

          <section className="section">
            <div className="card">
              <div className="card-header">
                <span>Enquiries</span>
              </div>
              <div className="card-body">
                <table className="table table-striped" id="table1">
                  <thead>
                    <tr>
                      <th>Email</th>
                      <th>Message</th>

                      <th>Date</th>
                    </tr>
                  </thead>
                  {enquiriesList.length > 0 ? (
                    <tbody>
                      {enquiriesList.map((enquiry) => (
                        <tr>
                          <td>{enquiry.email}</td>

                          <td>
                            {" "}
                            <div
                              dangerouslySetInnerHTML={{
                                __html: enquiry.message,
                              }}
                            ></div>
                          </td>

                          <td> {enquiry.createddatetime} </td>
                        </tr>
                      ))}
                    </tbody>
                  ) : (
                    <tbody>
                      <tr>
                        {" "}
                        <td colspan="3" align="center">
                          No Enquiries Found
                        </td>
                      </tr>
                    </tbody>
                  )}
                </table>
              </div>
            </div>
            {pageNumbers.length > 1 ? (
              <nav>
                <ul className="pagination pagination-primary justify-content-center">
                  <li className="page-item prev-paging-single">
                    <a className="page-link" onClick={goToPrevPage} href="#">
                      Previous
                    </a>
                  </li>
                  {pageNumbers.map((pgNumber) => (
                    <li
                      key={pgNumber}
                      className={`page-item ${currentPage == pgNumber ? "active" : ""} `}
                    >
                      <a
                        onClick={(e) => goToPage(pgNumber)}
                        className="page-link"
                        href="#"
                      >
                        {pgNumber}
                      </a>
                    </li>
                  ))}
                  <li className="page-item paging-next-single">
                    <a className="page-link" onClick={goToNextPage} href="#">
                      Next
                    </a>
                  </li>
                </ul>
              </nav>
            ) : (
              ""
            )}
          </section>

          <Footer />
        </div>
      </div>
    </div>
  );
};
export default Postlist;

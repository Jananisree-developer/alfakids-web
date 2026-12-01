import React, { useEffect, useState } from "react";
import {
  baseUrl,
  Url,
  ModalPopupDelete,
  DeleteNotify,
  checkpermissionredirect,
} from "./../../Api.js";

import Header from "../../includes/Header";
import Sidebar from "../../includes/Sidebar";
import Navbar from "../../includes/Navbar";
import Pagetitle from "../../includes/Pagetitle";

import Footer from "../../includes/Footer";

//import Pagination from "../../includes/Pagination";

import { Allowcms_view, Allowcms_edit } from "./../../Permissions.js";

const CMSlist = () => {
  const [cmsList, setcmsList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(10);

  //const [notification, setnotification] = useState("");
  //const [notificationtype, setnotificationtype] = useState("");
  const [nPages, setnPages] = useState(1);
  const [pageNumbers, setpageNumbers] = useState(
    [...Array(nPages + 1).keys()].slice(1),
  );

  //const nPages = Math.ceil(cmsList.length / recordsPerPage)

  const goToNextPage = () => {
    if (currentPage !== nPages) {
      setCurrentPage(currentPage + 1);
      GetCMS();
    }
  };
  const goToPrevPage = () => {
    if (currentPage !== nPages) {
      setCurrentPage(currentPage - 1);
      GetCMS();
    }
  };

  const goToPage = (value) => {
    setCurrentPage(value);

    GetCMS(value);
  };

  const GetCMS = async (value) => {
    // let formData = new FormData()
    //  formData.append('currentpage', currentPage)
    //   formData.append('perpage', recordsPerPage)

    value = typeof value !== "undefined" ? value : currentPage;

    var postdata = { currentpage: value, perpage: recordsPerPage };

    const response = await fetch(Url + "getcms", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ postdata }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setcmsList(data.data);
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

  const DeleteConfirm = async (id) => {
    if (window.confirm("Are you sure?")) {
      var postdata = { id: id };
      const response = await fetch(Url + "deletecms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postdata }),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.success) {
            // setnotificationtype('success')
            //        setnotification(data.message)
          } else {
          }
        });
    }
  };

  // const indexOfLastRecord = currentPage * recordsPerPage;
  //  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  //  const currentRecords = cmsList.slice(indexOfFirstRecord, indexOfLastRecord);
  //  const nPages = Math.ceil(cmsList.length / recordsPerPage)

  //pagination part

  useEffect(() => {
    GetCMS();

    checkpermissionredirect(Allowcms_view);
  }, []);

  //pagination part

  return (
    <div id="app">
      <Header title="CMS List" />

      <Sidebar activePage="CMS" />
      <div id="main">
        <Navbar />

        <div className="main-content container-fluid">
          <Pagetitle activePage="CMS" />

          {ModalPopupDelete()}

          <section className="section">
            <div className="card">
              <div className="card-header">
                <span>CMS</span>
              </div>
              <div className="card-body">
                <table className="table table-striped" id="table1">
                  <thead>
                    <tr>
                      <th>Name</th>

                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cmsList.map((cms) => (
                      <tr>
                        <td>{cms.name}</td>

                        <td>
                          <span className="badge bg-success">Active</span>
                        </td>
                        <td className="table-action-sections">
                          {Allowcms_edit == 1 ? (
                            <a
                              href={baseUrl + "cms/edit/" + cms._id}
                              className="fa-edit-btn"
                            >
                              {" "}
                              <i className="fa fa-pencil"></i>
                            </a>
                          ) : (
                            ""
                          )}

                          <a
                            style={{ display: "none" }}
                            onClick={() => DeleteConfirm(cms._id)}
                            className="fa-del-btn"
                          >
                            <i className="fa fa-trash"></i>{" "}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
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
export default CMSlist;

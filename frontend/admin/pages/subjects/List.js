import React, { useEffect, useState } from "react";
import {
  baseUrl,
  Url,
  ModalPopupDelete,
  DeleteNotify,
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

//import Pagination from "../../includes/Pagination";

const Subjectlist = () => {
  const [subjectsList, setsubjectsList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(10);

  //const [notification, setnotification] = useState("");
  //const [notificationtype, setnotificationtype] = useState("");
  const [nPages, setnPages] = useState(1);
  const [pageNumbers, setpageNumbers] = useState(
    [...Array(nPages + 1).keys()].slice(1),
  );

  //const nPages = Math.ceil(subjectsList.length / recordsPerPage)

  var [s_no] = useState(1);

  const goToNextPage = () => {
    if (currentPage !== nPages) {
      setCurrentPage(currentPage + 1);
      GetSubjects();
    }
  };
  const goToPrevPage = () => {
    if (currentPage !== nPages) {
      setCurrentPage(currentPage - 1);
      GetSubjects();
    }
  };

  const goToPage = (value) => {
    setCurrentPage(value);

    GetSubjects(value);
  };

  const GetSubjects = async (value) => {
    // let formData = new FormData()
    //  formData.append('currentpage', currentPage)
    //   formData.append('perpage', recordsPerPage)

    value = typeof value !== "undefined" ? value : currentPage;

    var postdata = { currentpage: value, perpage: recordsPerPage };

    const response = await fetch(Url + "getsubjects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ postdata }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setsubjectsList(data.data);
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
      const response = await fetch(Url + "deletesubject", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postdata }),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.success) {
            DeleteNotify();
          } else {
            DeleteNotify(data.message);
          }
        });
    }
  };

  // const indexOfLastRecord = currentPage * recordsPerPage;
  //  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  //  const currentRecords = subjectsList.slice(indexOfFirstRecord, indexOfLastRecord);
  //  const nPages = Math.ceil(subjectsList.length / recordsPerPage)

  //pagination part

  useEffect(() => {
    checkpermissionredirect(Allowsubjects_view);

    GetSubjects();
  }, []);

  //pagination part

  return (
    <div id="app">
      <Header title="Subjects List" />

      <Sidebar activePage="Subjects" activeChildPage="List" />
      <div id="main">
        <Navbar />

        <div className="main-content container-fluid">
          <Pagetitle activePage="Subjects" />

          {ModalPopupDelete()}

          <section className="section">
            <div className="card">
              <div className="card-header">
                <span>Subjects</span>
                <div className="pull-right">
                  <a
                    href={baseUrl + "subjects/add"}
                    className="btn btn-success me-1 mb-1"
                  >
                    Add Subject
                  </a>
                </div>
              </div>
              <div className="card-body">
                <table className="table table-striped" id="table1">
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>Name</th>

                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjectsList.map((subject) => (
                      <tr>
                        <td>{s_no++}</td>
                        <td>{subject.name}</td>

                        <td>
                          {subject.status == 1 ? (
                            <span className="badge bg-success">Active</span>
                          ) : (
                            <span className="badge bg-danger">InActive</span>
                          )}
                        </td>
                        <td className="table-action-sections">
                          {Allowsubjects_edit == 1 ? (
                            <a
                              href={baseUrl + "subjects/edit/" + subject._id}
                              className="fa-edit-btn"
                            >
                              {" "}
                              <i className="fa fa-pencil"></i>
                            </a>
                          ) : (
                            ""
                          )}

                          {Allowsubjects_delete == 1 ? (
                            <a
                              onClick={() => DeleteConfirm(subject._id)}
                              className="fa-del-btn"
                            >
                              <i className="fa fa-trash"></i>{" "}
                            </a>
                          ) : (
                            ""
                          )}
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
export default Subjectlist;

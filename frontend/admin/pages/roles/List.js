import React, { useEffect, useState } from "react";
import { baseUrl, Url, ModalPopupDelete, DeleteNotify } from "./../../Api.js";

import Header from "../../includes/Header";
import Sidebar from "../../includes/Sidebar";
import Navbar from "../../includes/Navbar";
import Pagetitle from "../../includes/Pagetitle";

import Footer from "../../includes/Footer";

//import Pagination from "../../includes/Pagination";

const Rolelist = () => {
  const [rolesList, setrolesList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(10);

  //const [notification, setnotification] = useState("");
  //const [notificationtype, setnotificationtype] = useState("");
  const [nPages, setnPages] = useState(1);
  const [pageNumbers, setpageNumbers] = useState(
    [...Array(nPages + 1).keys()].slice(1),
  );

  //const nPages = Math.ceil(rolesList.length / recordsPerPage)

  const goToNextPage = () => {
    if (currentPage !== nPages) {
      setCurrentPage(currentPage + 1);
      GetRoles();
    }
  };
  const goToPrevPage = () => {
    if (currentPage !== nPages) {
      setCurrentPage(currentPage - 1);
      GetRoles();
    }
  };

  const goToPage = (value) => {
    setCurrentPage(value);

    GetRoles(value);
  };

  const GetRoles = async (value) => {
    // let formData = new FormData()
    //  formData.append('currentpage', currentPage)
    //   formData.append('perpage', recordsPerPage)

    value = typeof value !== "undefined" ? value : currentPage;

    var postdata = { currentpage: value, perpage: recordsPerPage };

    const response = await fetch(Url + "getroles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ postdata }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setrolesList(data.data);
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
      const response = await fetch(Url + "deleterole", {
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
  //  const currentRecords = rolesList.slice(indexOfFirstRecord, indexOfLastRecord);
  //  const nPages = Math.ceil(rolesList.length / recordsPerPage)

  //pagination part

  useEffect(() => {
    GetRoles();
  }, []);

  //pagination part

  return (
    <div id="app">
      <Header title="Roles List" />

      <Sidebar activePage="Roles" activeChildPage="List" />
      <div id="main">
        <Navbar />

        <div className="main-content container-fluid">
          <Pagetitle activePage="Roles" />

          {ModalPopupDelete()}

          <section className="section">
            <div className="card">
              <div className="card-header">
                <span>Roles</span>
                <div className="pull-right">
                  <a
                    href={baseUrl + "roles/add"}
                    className="btn btn-success me-1 mb-1"
                  >
                    Add Role
                  </a>
                </div>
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
                  {rolesList.length > 0 ? (
                    <tbody>
                      {rolesList.map((role) => (
                        <tr>
                          <td>{role.name}</td>

                          <td>
                            {role.status == 1 ? (
                              <span className="badge bg-success">Active</span>
                            ) : (
                              <span className="badge bg-danger">InActive</span>
                            )}
                          </td>
                          <td className="table-action-sections">
                            <a
                              href={baseUrl + "roles/edit/" + role._id}
                              className="fa-edit-btn"
                            >
                              {" "}
                              <i className="fa fa-pencil"></i>
                            </a>

                            <a
                              onClick={() => DeleteConfirm(role._id)}
                              className="fa-del-btn"
                            >
                              <i className="fa fa-trash"></i>{" "}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  ) : (
                    <tbody>
                      <tr>
                        {" "}
                        <td colspan="3" align="center">
                          No Roles Found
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
export default Rolelist;

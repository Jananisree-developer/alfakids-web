import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Redirectlogin, Url, SiteFavicon } from "../Api.js";

import "react-notifications/lib/notifications.css";
import { NotificationContainer } from "react-notifications";

const Header = ({ title, meta_description, meta_keywords }) => {
  Redirectlogin();

  const [companyname, setCompanyname] = useState("");

  const Getsettings = async () => {
    try {
      const postdata = { getdata: 1 };

      const response = await fetch(Url + "get-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postdata }),
      });
      const data = await response.json();

      if (data.success) {
        setCompanyname(data.data.companyname);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    Getsettings();
  }, []);

  return (
    <div>
      <Helmet>
        <title>{companyname + " - " + title}</title>
        <link rel="shortcut icon" href={SiteFavicon} />
        <meta name="description" content={meta_description || ""} />
        <meta name="keywords" content={meta_keywords || ""} />
        <meta property="og:title" content={title} />
        <meta property="og:image" content="path/to/image.jpg" />
      </Helmet>
      <NotificationContainer />
    </div>
  );
};

export default Header;

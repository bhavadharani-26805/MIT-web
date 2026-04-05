import React from "react";
import { Link } from "react-router-dom";
import { HeaderLanguage } from "./HeaderLanguage";

export const HeaderSecondaryNav = () => {
  return (
    <div className="td_secondary_nav td_sticky_header td_accent_bg">
      <div className="container-fluid">
        <nav className="td_secondary_nav_menu d-flex justify-content-between align-items-center py-2">
            <ul className="td_secondary_nav_list d-flex align-items-center mb-0 list-unstyled td_white_color">
            <li className="me-4"><Link to="/contact" className="td_white_color">Contact Us</Link></li>
            <li className="me-4"><Link to="/grievance-redressal-cell" className="td_white_color">Grievance</Link></li>
            <li className="me-4"><Link to="/contact#feedback" className="td_white_color">Feedback</Link></li>
            <li className="me-4"><Link to="/pledge" className="td_white_color">Pledge</Link></li>
            <li className="me-4"><Link to="/alumni" className="td_white_color">Alumni</Link></li>
          </ul>
          <div className="td_secondary_nav_right d-flex align-items-center">
            <Link to="/login" className="td_white_color td_medium td_fs_14 me-3">
              Login / Register
            </Link>
            <div className="position-relative td_language_wrap">
              <HeaderLanguage />
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

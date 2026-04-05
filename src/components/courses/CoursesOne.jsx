import React from "react";
import { useTabs } from "../../lib/hooks/useTabs";
import { CoursesOneItem } from "./CoursesOneItem";

import courseThumb1 from "../../assets/img/home_1/course_thumb_1.jpg";
import courseThumb2 from "../../assets/img/home_1/course_thumb_2.jpg";
import courseThumb3 from "../../assets/img/home_1/course_thumb_3.jpg";
import courseThumb4 from "../../assets/img/home_1/course_thumb_4.jpg";
import courseThumb5 from "../../assets/img/home_1/course_thumb_5.jpg";
import courseThumb6 from "../../assets/img/home_1/course_thumb_6.jpg";

export const CoursesOne = () => {
  useTabs();

  return (
    <section className="td_gray_bg_3">
      <div className="td_height_112 td_height_lg_75" />

      <div className="container">
        {/* header */}
        <div
          className="td_section_heading td_style_1 text-center wow fadeInUp"
          data-wow-duration="1s"
          data-wow-delay="0.15s"
        >
          <p className="td_section_subtitle_up td_fs_18 td_semibold td_spacing_1 td_mb_10 text-uppercase td_accent_color">
            Our Programs
          </p>
          <h2 className="td_section_title td_fs_48 mb-0">Academic Courses</h2>
        </div>
        <div className="td_height_30 td_height_lg_30" />

        {/* tabs */}
        <div className="td_tabs">
          <ul
            className="td_tab_links td_style_1 td_mp_0 td_fs_20 td_medium td_heading_color wow fadeInUp"
            data-wow-duration="1s"
            data-wow-delay="0.2s"
          >
            <li className="active">
              <a href="#tab_1">Diploma</a>
            </li>
            <li>
              <a href="#tab_2">ITI</a>
            </li>
          </ul>
          <div className="td_height_50 td_height_lg_50" />

          <div className="td_tab_body">
            <div className="td_tab active" id="tab_1">
              <div className="row td_gap_y_24">
                {coursesDiploma.map((course, idx) => (
                  <div
                    key={idx}
                    className="col-lg-4 col-md-6 wow fadeInUp"
                    data-wow-duration="1s"
                    data-wow-delay="0.2s"
                  >
                    <CoursesOneItem {...course} />
                  </div>
                ))}
              </div>
            </div>

            <div className="td_tab" id="tab_2">
              <div className="row td_gap_y_24">
                {coursesITI.map((course, idx) => (
                  <div key={idx} className="col-lg-4 col-md-6">
                    <CoursesOneItem {...course} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="td_height_120 td_height_lg_80" />
    </section>
  );
};

const coursesDiploma = [
  {
    src: courseThumb1,
    seats: 60,
    semesters: 6,
    subtitle: "Diploma",
    title: "Civil Engineering",
    description:
      "Build a strong foundation in civil engineering principles and practices.",
    totalRatings: 5,
    delay: "0.2s",
  },
  {
    src: courseThumb2,
    seats: 60,
    semesters: 6,
    subtitle: "Diploma",
    title: "Mechanical Engineering",
    description: "Master the fundamentals of mechanical systems and design.",
    totalRatings: 10,
    delay: "0.25s",
  },
  {
    src: courseThumb3,
    seats: 60,
    semesters: 6,
    subtitle: "Diploma",
    title: "EEE (Electrical and Electronics Engineering)",
    description:
      "Explore electrical systems and electronics technology.",
    totalRatings: 12,
    delay: "0.3s",
  },
  {
    src: courseThumb4,
    seats: 60,
    semesters: 6,
    subtitle: "Diploma",
    title: "ECE (Electronics and Communications Engineering)",
    description:
      "Dive into electronics and modern communication systems.",
    totalRatings: 30,
    delay: "0.2s",
  },
  {
    src: courseThumb5,
    seats: 60,
    semesters: 6,
    subtitle: "Diploma",
    title: "Computer Engineering",
    description:
      "Learn computer systems, programming, and software development.",
    totalRatings: 5,
    delay: "0.25s",
  },
  {
    src: courseThumb6,
    seats: 60,
    semesters: 6,
    subtitle: "Diploma",
    title: "Basic Engineering",
    description:
      "Get comprehensive training in core engineering concepts.",
    totalRatings: 15,
    delay: "0.3s",
  },
  {
    src: courseThumb1,
    seats: 30,
    semesters: 4,
    subtitle: "Diploma",
    title: "DMLT (Diploma in Medical Laboratory Technology)",
    description:
      "Gain expertise in medical laboratory procedures and diagnostics.",
    totalRatings: 8,
    delay: "0.2s",
  },
  {
    src: courseThumb2,
    seats: 30,
    semesters: 6,
    subtitle: "Diploma",
    title: "DEE & EVT (Diploma in Electrical Engineering & Electric Vehicle Technology)",
    description:
      "Study electrical engineering with a focus on electric vehicle technology.",
    totalRatings: 12,
    delay: "0.25s",
  },
];

const coursesITI = [
  {
    src: courseThumb3,
    seats: 24,
    semesters: 2,
    subtitle: "ITI",
    title: "COPA (Computer Operator and Programming Assistant)",
    description:
      "Learn computer operations, programming basics, and office applications.",
    totalRatings: 12,
    delay: "0.2s",
  },
  {
    src: courseThumb4,
    seats: 20,
    semesters: 2,
    subtitle: "ITI",
    title: "Electrician",
    description:
      "Get trained in electrical installations, maintenance, and safety.",
    totalRatings: 30,
    delay: "0.25s",
  },
  {
    src: courseThumb5,
    seats: 20,
    semesters: 2,
    subtitle: "ITI",
    title: "Mechanic Electric Vehicle",
    description:
      "Specialize in electric vehicle maintenance and repair.",
    totalRatings: 5,
    delay: "0.3s",
  },
  {
    src: courseThumb6,
    seats: 20,
    semesters: 2,
    subtitle: "ITI",
    title: "Wire Man",
    description: "Master wiring techniques for electrical and communication systems.",
    totalRatings: 10,
    delay: "0.2s",
  },
];

import { useState, useEffect } from 'react';
import { api } from '../api';
import { getImageUrl } from '../config';
import pageHeadingBg from "../../assets/img/others/page_heading_bg.jpg";

const USE_REMOTE_API = import.meta.env.VITE_USE_REMOTE_API === "true";

const fallbackBanners = {
  about: {
    title: "About Us",
    subtitle: "About",
    imageUrl: pageHeadingBg,
  },
  alumni: {
    title: "Alumni",
    subtitle: "Alumni",
    imageUrl: pageHeadingBg,
  },
  placements: {
    title: "Placements",
    subtitle: "Placements",
    imageUrl: pageHeadingBg,
  },
  gallery: {
    title: "Gallery",
    subtitle: "Gallery",
    imageUrl: pageHeadingBg,
  },
  departments: {
    title: "Our Departments",
    subtitle: "Departments",
    imageUrl: pageHeadingBg,
  },
  iti: {
    title: "ITI Programs",
    subtitle: "ITI",
    imageUrl: pageHeadingBg,
  },
  committees: {
    title: "Committees",
    subtitle: "Committees",
    imageUrl: pageHeadingBg,
  },
  "course-details": {
    title: "Course Details",
    subtitle: "Course Details",
    imageUrl: pageHeadingBg,
  },
  contact: {
    title: "Contact",
    subtitle: "Contact",
    imageUrl: pageHeadingBg,
  },
  pledge: {
    title: "Pledge",
    subtitle: "Pledge",
    imageUrl: pageHeadingBg,
  },
  error: {
    title: "Page Not Found",
    subtitle: "Error",
    imageUrl: pageHeadingBg,
  },
  "students-registrations": {
    title: "Student Registration",
    subtitle: "Admissions",
    imageUrl: pageHeadingBg,
  },
  associations: {
    title: "Associations",
    subtitle: "Associations",
    imageUrl: pageHeadingBg,
  },
};

/**
 * Custom hook to fetch page banner data from Strapi
 * @param {string} pageName - The unique page name identifier (e.g., 'about', 'placements', 'gallery')
 * @returns {Object} - { banner, loading, error }
 */
export const usePageBanner = (pageName) => {
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!USE_REMOTE_API) {
      setBanner(fallbackBanners[pageName] || null);
      setLoading(false);
      setError(null);
      return;
    }

    const fetchBanner = async () => {
      if (!pageName) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await api.getPageBanner(pageName);
        
        if (response?.data && response.data.length > 0) {
          const bannerData = response.data[0];
          setBanner({
            title: bannerData.pageTitle,
            subtitle: bannerData.breadcrumbSubtitle || bannerData.pageTitle,
            imageUrl: getImageUrl(bannerData.bannerImage),
          });
        } else {
          setBanner(null);
        }
        setError(null);
      } catch (err) {
        console.error(`Error fetching banner for ${pageName}:`, err);
        setError(err);
        setBanner(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBanner();
  }, [pageName]);

  return { banner, loading, error };
};

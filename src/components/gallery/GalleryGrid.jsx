import React, { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { getImageUrl } from "../../lib/config";

export const GalleryGrid = () => {
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeSection, setActiveSection] = useState("All");
  const itemsPerPage = 12;

  const sections = ["All", "Campus", "Events", "Classes", "Workshop", "Sports", "Other"];

  useEffect(() => {
    const fetchGallery = async () => {
      setLoading(true);
      try {
        const params = {
          pagination: {
            page: currentPage,
            pageSize: itemsPerPage,
          },
        };

        // Add filter if not "All"
        if (activeSection !== "All") {
          params.filters = {
            section: {
              $eq: activeSection
            }
          };
        }

        const response = await api.getGallery(params);
        
        if (response && response.data) {
          const formatted = response.data
            .map((item) => {
              const attrs = item.attributes || item;
              return {
                id: item.id,
                image: getImageUrl(attrs.image),
                title: attrs.title || 'Untitled',
                description: attrs.caption || '',
                section: attrs.section || 'General',
              };
            })
            .filter(item => !!item.image);
          
          setGalleries(formatted);
          
          if (response.meta?.pagination) {
            setTotalPages(response.meta.pagination.pageCount);
          }
        }
      } catch (error) {
        console.error('Error fetching gallery:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, [currentPage, activeSection]);

  const openLightbox = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const handlePrevImage = () => {
    const currentIndex = galleries.findIndex(g => g.id === selectedImage.id);
    if (currentIndex > 0) {
      setSelectedImage(galleries[currentIndex - 1]);
    }
  };

  const handleNextImage = () => {
    const currentIndex = galleries.findIndex(g => g.id === selectedImage.id);
    if (currentIndex < galleries.length - 1) {
      setSelectedImage(galleries[currentIndex + 1]);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') handlePrevImage();
      if (e.key === 'ArrowRight') handleNextImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, galleries]);

  return (
    <section>
      <div className="td_height_70 td_height_lg_50" />
      <div className="container">
        {/* Filter UI */}
        <div className="td_tabs td_style_1">
          <ul className="td_tab_links td_mp_0 td_fs_18 td_medium td_heading_color text-center justify-content-center mb-4">
            {sections.map((section) => (
              <li 
                key={section}
                className={activeSection === section ? "active" : ""}
                style={{ cursor: 'pointer', margin: '0 10px' }}
              >
                <a 
                  href="#!" 
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection(section);
                    setCurrentPage(1);
                  }}
                >
                  {section}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="td_height_40 td_height_lg_30" />

        {loading ? (
          <div className="text-center py-5">
            <p>Loading gallery items...</p>
          </div>
        ) : galleries.length === 0 ? (
          <div className="text-center py-5">
             <p>No gallery items found in "{activeSection}".</p>
          </div>
        ) : (
          <div className="row" style={{ rowGap: '15px', columnGap: '15px' }}>
            {galleries.map((item) => (
              <div className="col-lg-4 col-md-6 col-sm-12" key={item.id} style={{ paddingLeft: '7.5px', paddingRight: '7.5px' }}>
                <div 
                  className="td_gallery_item td_style_1"
                  onClick={() => openLightbox(item)}
                  style={{ cursor: 'pointer' }}
                >
                  <div 
                    className="td_gallery_thumb" 
                    style={{ 
                      borderRadius: '20px', 
                      overflow: 'hidden',
                      position: 'relative'
                    }}
                  >
                    <img 
                      src={item.image} 
                      alt={item.title}
                      style={{ 
                        width: '100%', 
                        height: '280px', 
                        objectFit: 'cover',
                        display: 'block',
                        borderRadius: '20px',
                        transition: 'transform 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    />
                    <div className="td_gallery_overlay" style={{ borderRadius: '20px' }}>
                      <div className="td_gallery_content">
                        <h3 className="td_gallery_title td_white_color td_fs_24 td_mb_5">
                          {item.title}
                        </h3>
                        <p className="td_white_color td_fs_14">
                          {item.section}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination logic remains identical but uses current state */}
        <div className="td_height_60 td_height_lg_40" />
        {totalPages > 1 && (
          <div className="row">
            <div className="col-12 text-center">
              <ul className="td_pagination td_style_1 td_mp_0 d-inline-flex">
                 {/* Pagination Items */}
                 {[...Array(totalPages)].map((_, index) => (
                   <li key={index} className={currentPage === (index + 1) ? 'active' : ''}>
                     <button 
                       className="page-link"
                       onClick={() => setCurrentPage(index + 1)}
                       style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
                     >
                       {index + 1}
                     </button>
                   </li>
                 ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              zIndex: 10000
            }}
          >
            ×
          </button>
          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            style={{
              maxWidth: '90%',
              maxHeight: '80vh',
              objectFit: 'contain',
              borderRadius: '10px'
            }}
          />
          <div style={{ position: 'absolute', bottom: '10%', color: 'white', textAlign: 'center' }}>
            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.section}</p>
          </div>
        </div>
      )}
    </section>
  );
};

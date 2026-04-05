import React, { useState, useEffect } from "react";
import { Layout } from "../../layouts/Layout";
import { useParams, Link } from "react-router-dom";
import { api } from "../../lib/api";
import { getImageUrl } from "../../lib/config";
import { BlogContainer } from "../../components/blogs/BlogContainer";
import avatar1 from "../../assets/img/home_1/avatar/avatar_1.jpg";
import { usePageBanner } from "../../lib/hooks/usePageBanner";

export const ClubDetails = ({ slug: propSlug }) => {
  const { slug: paramSlug } = useParams();
  const slug = propSlug || paramSlug;
  
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);
  const { banner } = usePageBanner(slug); // Try to get a specific banner for this club if it exists

  useEffect(() => {
    const fetchClub = async () => {
      if (!slug) {
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        // Fetch all associations and filter on client side due to Strapi v5 filter issues
        const response = await api.getAssociations();
        console.log('Associations response:', response);
        console.log('Looking for slug:', slug);
        
        if (response?.data && response.data.length > 0) {
          // Filter by slug on the client side
          const foundClub = response.data.find(item => {
            const itemSlug = item.attributes?.slug || item.slug;
            console.log('Checking item:', itemSlug, 'against', slug);
            return itemSlug === slug;
          });
          
          console.log('Found club:', foundClub);
          
          if (foundClub) {
            setClub(foundClub);
          }
        }
      } catch (error) {
        console.error('Error fetching club:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClub();
  }, [slug]);

  if (loading) {
    return (
      <Layout header={1} footer={1} breadcrumbTitle="Loading..." breadcrumbSubtitle="Please wait">
        <BlogContainer>
          <div className="text-center" style={{ padding: '100px 0' }}>
            <p>Loading details...</p>
          </div>
        </BlogContainer>
      </Layout>
    );
  }

  if (!club && slug) {
    return (
      <Layout header={1} footer={1} breadcrumbTitle="Not Found" breadcrumbSubtitle="Error">
        <BlogContainer>
          <div className="text-center" style={{ padding: '100px 0' }}>
            <h3>Content not found</h3>
            <p>We couldn't find the page you're looking for.</p>
            <Link to="/" className="td_btn td_style_1 td_radius_10 td_medium">
              <span className="td_btn_in td_white_color td_accent_bg">
                <span>Back to Home</span>
              </span>
            </Link>
          </div>
        </BlogContainer>
      </Layout>
    );
  }

  // Handle both Strapi v4 (attributes) and v5 (flat) structures
  const attrs = club?.attributes || club;
  const title = attrs?.title || "Club Details";
  const content = attrs?.description || "No description available.";
  const image = getImageUrl(attrs?.image) || attrs?.imageUrl || '/placeholder.jpg';
  const date = attrs?.date ? new Date(attrs.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : "";

  return (
    <Layout
      header={1}
      footer={1}
      breadcrumbTitle={title}
      breadcrumbSubtitle={banner?.subtitle || "Associations"}
      breadcrumbImage={banner?.imageUrl}
    >
      <BlogContainer>
        <div className="td_blog_details_head td_mb_40">
          {image && image !== '/placeholder.jpg' && (
            <img src={image} alt={title} className="w-100 mb-4" style={{ maxHeight: '500px', objectFit: 'cover' }} />
          )}

          <div className="td_blog_details_head_meta">
            <div className="td_blog_details_avatar">
              <img src={avatar1} alt="Avatar" />
              <p className="mb-0 td_heading_color td_bold">
                <span className="td_normal td_opacity_5">By</span> MIT Polytechnic
              </p>
            </div>
            {date && (
              <ul className="td_blog_details_head_meta_list td_mp_0 td_heading_color">
                <li>{date}</li>
              </ul>
            )}
          </div>
        </div>

        <div className="td_blog_details_content">
          <h2 className="td_mb_20">{title}</h2>
          <div dangerouslySetInnerHTML={{ __html: content }} />
        </div>
      </BlogContainer>
    </Layout>
  );
};

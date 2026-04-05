import React from "react";
import { Layout } from "../../layouts/Layout";
import DESSF from "../../assets/img/DESSF.jpeg";
import { usePageBanner } from "../../lib/hooks/usePageBanner";

export const Pledge = () => {
  const { banner, loading } = usePageBanner("pledge");

  return (
    <Layout
      header={1}
      footer={1}
      breadcrumbTitle={banner?.title || "Anti-Ragging Pledge"}
      breadcrumbSubtitle={banner?.subtitle || "Pledge"}
      breadcrumbImage={banner?.imageUrl || DESSF}
    >
      <div className="container td_mt_80 td_mb_80">
        <div className="td_section_heading td_style_1 text-center td_mb_50">
          <h2 className="td_section_title td_fs_48">Anti-Ragging Pledge</h2>
          <p className="td_section_subtitle td_fs_18">Step towards a ragging-free campus</p>
        </div>
        
        <div className="td_p_40 td_white_bg td_radius_10 shadow-lg border">
          <div className="td_blog_details_content">
            <h3 className="td_fs_28 td_mb_30">I, [Student Name], hereby solemnly pledge that:</h3>
            <ul className="td_fs_18 td_spacing_1" style={{ listStyleType: 'decimal', paddingLeft: '20px' }}>
              <li className="td_mb_20">I will not indulge in any behavior or act that may come under the definition of ragging.</li>
              <li className="td_mb_20">I will not participate in or abet or propagate ragging in any form.</li>
              <li className="td_mb_20">I will not hurt anyone physically or psychologically or cause any other harm.</li>
              <li className="td_mb_20">I am aware that if I am found guilty of any aspect of ragging, I may be punished as per the provisions of the UGC Regulations and/or as per the law in force.</li>
              <li className="td_mb_20">I will cooperate with the college authorities in maintaining a ragging-free environment.</li>
            </ul>
            
            <div className="td_height_50" />
            
            <div className="row">
              <div className="col-md-6">
                <p className="td_fs_18 td_mb_10"><strong>Place:</strong> Mettur Dam</p>
                <p className="td_fs_18"><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
              </div>
              <div className="col-md-6 text-md-right">
                <div className="td_height_60 border-bottom d-inline-block" style={{ width: '200px' }} />
                <p className="td_fs_18 td_mt_10">Signature of the Student</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Pledge;

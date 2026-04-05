import React, { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { getImageUrl } from "../../lib/config";
import { AssociationCard } from "./AssociationCard";
import DESSF from "../../assets/img/DESSF.jpeg";

export const AssociationsList = ({ filterSlug }) => {
  const [associations, setAssociations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssociations = async () => {
      setLoading(true);
      const response = await api.getAssociations();
      
      console.log('Associations API response:', response);
      
      if (response && response.data) {
        const formatted = response.data.map((association) => {
          // Handle both Strapi v4 (attributes) and v5 (flat) structures
          const attrs = association.attributes || association;
          
          const formattedAssoc = {
            id: association.id,
            slug: attrs.slug,
            image: getImageUrl(attrs.image) || attrs.imageUrl || '/placeholder.jpg',
            date: attrs.date ? new Date(attrs.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }) : '',
            author: 'MIT Polytechnic',
            title: attrs.title,
            excerpt: attrs.description,
            link: `/association-details/${attrs.documentId || association.id}`,
          };
          
          console.log('Formatted association:', formattedAssoc);
          
          return formattedAssoc;
        });
        
        console.log('Formatted associations:', formatted);
        
        // Filter by slug if provided
        const filteredAssociations = filterSlug 
          ? formatted.filter(a => a.slug === filterSlug)
          : formatted;
        
        setAssociations(filteredAssociations);
      }
      setLoading(false);
    };

    fetchAssociations();
  }, [filterSlug]);

  if (loading) {
    return (
      <section>
        <div className="td_height_120 td_height_lg_80" />
        <div className="container text-center">
          <p>Loading...</p>
        </div>
        <div className="td_height_120 td_height_lg_80" />
      </section>
    );
  }

  return (
    <section>
      <div className="td_height_120 td_height_lg_80" />
      <div className="container">
        <div className="row td_gap_y_30">
          {associations.length > 0 ? (
            associations.map((association) => (
              <div className="col-lg-4" key={association.id}>
                <AssociationCard {...association} />
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p>No associations found.</p>
            </div>
          )}
        </div>
      </div>
      <div className="td_height_120 td_height_lg_80" />
    </section>
  );
};

// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:1337';
export const API_TOKEN = import.meta.env.VITE_STRAPI_TOKEN || '619f2d0889e1b28bb1782ab9cc742a6bf1d47699b25e48ab3214133817a47ac5394750ec135ff9fc0597cefe301d412bc81fa14841751bc49080e06ec5debbb9f084dd424edd0105ff667e0be3a8d91a51c2ec3cc3e792185349ce04a61dccccb5605ee3646e37177db9710f595edd280dc3a672c9fbdd740e4b55822b98f353';

// During development use the local dev-server proxy (`/api`) so requests
// are forwarded by Vite and avoid browser CORS errors. In production
// use the full backend URL from `VITE_API_URL`.
export const API_URL = import.meta.env.DEV ? '/api' : `${API_BASE_URL}/api`;

/**
 * Get full URL for an image from Strapi
 * @param {string|object} imageData - Image data from Strapi (can be string path or object)
 * @returns {string} - Full image URL
 */
export const getImageUrl = (imageData) => {
  if (!imageData) return null;
  
  // If it's already a full URL, return as is
  if (typeof imageData === 'string' && imageData.startsWith('http')) {
    return imageData;
  }
  
  // If it's a string path
  if (typeof imageData === 'string') {
    const path = imageData.startsWith('/') ? imageData : `/${imageData}`;
    // In development return a relative path so the Vite proxy can forward
    // media requests (e.g. /uploads/...) to the backend. In production
    // return a fully-qualified URL using the backend base.
    if (import.meta.env.DEV) return path;
    return `${API_BASE_URL}${path}`;
  }
  
  // If it's a Strapi object with data.attributes.url
  // If it's a Strapi object with data.attributes.url or an array of data
  if (imageData.data) {
    const dataItem = Array.isArray(imageData.data) ? imageData.data[0] : imageData.data;
    const url = dataItem?.attributes?.url;
    if (url) {
      const path = url.startsWith('http') ? url : (url.startsWith('/') ? url : `/${url}`);
      if (url.startsWith('http')) return url;
      // Use relative path in dev so proxy handles it
      if (import.meta.env.DEV) return path;
      return `${API_BASE_URL}${path}`;
    }
  }
  
  // If it has a direct url property
  if (imageData.url) {
    const url = imageData.url;
    const path = url.startsWith('http') ? url : (url.startsWith('/') ? url : `/${url}`);
    if (url.startsWith('http')) return url;
    if (import.meta.env.DEV) return path;
    return `${API_BASE_URL}${path}`;
  }
  
  return null;
};

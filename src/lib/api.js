import { API_URL } from './config';
import { API_TOKEN } from './config';

export const api = {
  async get(endpoint, params = {}) {
    // Build query string for Strapi format
    const buildQueryString = (params, prefix = '') => {
      const parts = [];
      
      Object.keys(params).forEach(key => {
        const value = params[key];
        const paramKey = prefix ? `${prefix}[${key}]` : key;
        
        if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
          // Recursively build nested params
          const nested = buildQueryString(value, paramKey);
          if (nested) parts.push(nested);
        } else if (Array.isArray(value)) {
          value.forEach((item, index) => {
            parts.push(`${paramKey}[${index}]=${encodeURIComponent(item)}`);
          });
        } else if (value !== undefined && value !== null) {
          // Fix for top-level non-prefixed simple strings like 'populate'
          const finalKey = prefix ? paramKey : key;
          parts.push(`${finalKey}=${encodeURIComponent(value)}`);
        }
      });
      
      return parts.filter(p => p).join('&');
    };
    
    console.log('API GET Params:', params);
    const queryString = buildQueryString(params);
    const url = `${API_URL}${endpoint}${queryString ? `?${queryString}` : ''}`;
    
    console.log('Final API URL:', url);
    
    try {
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${API_TOKEN}`,
        }
      });
      if (!response.ok) throw new Error(`API error: ${response.statusText}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
      return null;
    }
  },

  async post(endpoint, data) {
    const url = `${API_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_TOKEN}`,
        },
        body: JSON.stringify({ data }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `API error: ${response.statusText}`);
      }
      
      const result = await response.json();
      return result;
    } catch (error) {
      console.error(`Error posting to ${endpoint}:`, error);
      throw error;
    }
  },

  // Single Types
  getHeroSection: () => api.get('/hero-section', { populate: '*' }),
  getContactInfo: () => api.get('/contact-info', { populate: '*' }),
  
  // Collection Types
  getBlogs: (params) => api.get('/blogs', { populate: '*', ...params }),
  getBlog: (id) => api.get(`/blogs/${id}`, { populate: '*' }),
  getCourses: (params) => api.get('/courses', { populate: '*', ...params }),
  getCourse: (id) => api.get(`/courses/${id}`, { populate: '*' }),
  getDepartments: (params) => api.get('/departments', { populate: '*', ...params }),
  getDepartment: (id) => api.get(`/departments/${id}`, { populate: '*' }),
  getGallery: (params) => api.get('/galleries', { populate: ['image'], sort: 'createdAt:desc', ...params }),
  getEvents: (params) => api.get('/events', { populate: '*', ...params }),
  getEvent: (id) => api.get(`/events/${id}`, { populate: '*' }),
  getTeamMembers: (params) => api.get('/team-members', { populate: '*', ...params }),
  getTeamMember: (id) => api.get(`/team-members/${id}`, { populate: '*' }),
  getTestimonials: (params) => api.get('/testimonials', { populate: '*', ...params }),
  getCommittees: (params) => api.get('/committees', { populate: '*', sort: 'order:asc', ...params }),
  getCommittee: (id) => api.get(`/committees/${id}`, { populate: '*' }),
  getAssociations: (params) => api.get('/associations', { populate: '*', sort: 'order:asc', ...params }),
  getAssociation: (id) => api.get(`/associations/${id}`, { populate: '*' }),
  getAssociationBySlug: (slug) => api.get('/associations', { 
    populate: '*', 
    filters: { slug: { $eq: slug } } 
  }),
  
  // Page Banners
  getPageBanners: (params) => api.get('/page-banners', { populate: '*', ...params }),
  getPageBanner: (pageName) => api.get('/page-banners', { 
    populate: '*', 
    filters: { pageName: { $eq: pageName } } 
  }),
  
  // Student Registration
  submitStudentRegistration: (data) => api.post('/student-registrations', data),
};

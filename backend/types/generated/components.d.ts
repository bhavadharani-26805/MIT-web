import type { Schema, Struct } from '@strapi/strapi';

export interface GlobalApprovedCourse extends Struct.ComponentSchema {
  collectionName: 'components_global_approved_courses';
  info: {
    description: 'Approved course and intake details';
    displayName: 'Approved Course';
    icon: 'book';
  };
  attributes: {
    course: Schema.Attribute.String & Schema.Attribute.Required;
    intake2024: Schema.Attribute.String;
    intake2025: Schema.Attribute.String;
  };
}

export interface GlobalMember extends Struct.ComponentSchema {
  collectionName: 'components_global_members';
  info: {
    description: 'Committee member details';
    displayName: 'Member';
    icon: 'user';
  };
  attributes: {
    designation: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    role: Schema.Attribute.String;
    sno: Schema.Attribute.String;
  };
}

export interface GlobalOrderMeta extends Struct.ComponentSchema {
  collectionName: 'components_global_order_metas';
  info: {
    description: 'Metadata for official orders';
    displayName: 'Order Meta';
    icon: 'info-circle';
  };
  attributes: {
    date: Schema.Attribute.String;
    office: Schema.Attribute.String;
    reference: Schema.Attribute.String;
    sourceNote: Schema.Attribute.Text;
    subject: Schema.Attribute.String;
  };
}

export interface GlobalOverviewItem extends Struct.ComponentSchema {
  collectionName: 'components_global_overview_items';
  info: {
    displayName: 'OverviewItem';
    icon: 'book';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface GlobalSimplePoint extends Struct.ComponentSchema {
  collectionName: 'components_global_simple_points';
  info: {
    displayName: 'SimplePoint';
    icon: 'bulletList';
  };
  attributes: {
    point: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'global.approved-course': GlobalApprovedCourse;
      'global.member': GlobalMember;
      'global.order-meta': GlobalOrderMeta;
      'global.overview-item': GlobalOverviewItem;
      'global.simple-point': GlobalSimplePoint;
    }
  }
}

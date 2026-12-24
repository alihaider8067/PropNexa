import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::property.property', ({ strapi }) => ({
  async create(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized();

    const d = (ctx.request as any).body.data ?? {};
    const data = await strapi.documents('api::property.property').create({
      data: {
        title: d.title, purpose: d.purpose, propertyType: d.propertyType,
        price: d.price, areaSize: d.areaSize, areaUnit: d.areaUnit,
        bedrooms: d.bedrooms, bathrooms: d.bathrooms, description: d.description,
        city: d.city, address: d.address, images: d.images,
        slug: `property-${Date.now()}`,
        owner: user.documentId,
        listingStatus: 'pending',
        isFeatured: false,
      },
    });
    return { data };
  },
}));
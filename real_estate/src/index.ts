
import type { Core } from '@strapi/strapi';

export default {

register({ strapi }: { strapi: Core.Strapi }) {
  strapi.documents.use(async (context, next) => {
    if (
      context.uid !== 'api::property.property' ||
      context.action !== 'create'
    ) {
      return next();
    }

    // Keep Strapi's original return type
    const result = await next();

    // Separate type for reading property fields
    const property = result as unknown as {
      title?: string;
      price?: number;
      areaSize?: number;
      areaUnit?: string;
      propertyType?: string;
      purpose?: string;
      listingStatus?: string;
    } | null;

    if (property?.listingStatus !== 'pending') {
      return result;
    }

    try {
      const adminUsers = await strapi.db
        .query('admin::user')
        .findMany({
          populate: ['roles'],
        });

      const adminClients = adminUsers.filter(
        (user) =>
          user.isActive &&
          !user.blocked &&
          user.roles?.some(
            (role: any) => role.name === 'Admin(Client)'
          )
      );

      if (adminClients.length === 0) {
        strapi.log.warn('No active Admin(Client) found.');
        return result;
      }

      await Promise.all(
        adminClients.map((admin) =>
          strapi.plugin('email').service('email').send({
            to: admin.email,
            subject: 'New Property Submitted - Review Required',
            text: `
A new property has been submitted for review.

Property Details:

Title: ${property.title}
Price: PKR ${property.price}
Area: ${property.areaSize} ${property.areaUnit}
Property Type: ${property.propertyType}
Purpose: ${property.purpose}

Status: Pending Review

Please login to PropNexa Admin Panel and review this property.
            `,
          })
        )
      );

      strapi.log.info(
        `Property notification sent to ${adminClients.length} Admin(Client) user(s).`
      );
    } catch (error) {
      strapi.log.error(`Property notification failed: ${error}`);
    }

    // Return original Strapi result
    return result;
  });
},



  bootstrap({ strapi }: { strapi: Core.Strapi }) {
    strapi.db.lifecycles.subscribe({
      models: ['admin::user'],

      async afterCreate(event: any) {
        const { email, firstname, registrationToken } = event.result;
        if (!registrationToken) return;

        const base = strapi.config.get('server.url') || 'http://localhost:1337';
        const link = `${base}/admin/auth/register?registrationToken=${registrationToken}`;

        try {
          await strapi.plugin('email').service('email').send({
            to: email,
            subject: 'PropNexa admin invitation',
            text: `Hi ${firstname},\n\nSet your password here:\n${link}`,
          });
        } catch (error) {
          strapi.log.error(`Invite email failed: ${error}`);
        }
      },
    });
  },
};

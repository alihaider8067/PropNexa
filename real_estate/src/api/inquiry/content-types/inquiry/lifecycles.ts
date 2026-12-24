export default {
  async afterCreate(event: any) {
    const { name, phone, email, message } = event.result;

    try {
      await strapi.plugin('email').service('email').send({
        to: process.env.ADMIN_EMAIL,
        subject: `New inquiry from ${name}`,
        text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email ?? '-'}\nMessage: ${message ?? '-'}`,
      });
    } catch (error) {
      strapi.log.error(`Inquiry email failed: ${error}`);
    }
  },
};
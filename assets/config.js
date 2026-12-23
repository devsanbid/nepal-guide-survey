/*
 * Nepal Guide — site configuration.
 *
 * HOW RESPONSES ARE DELIVERED
 * Each completed survey is sent through FormSubmit (formsubmit.co), a free
 * form-to-email service, to the address below. Before going live, FormSubmit
 * sends a one-time activation link to that inbox. Click it once and future
 * responses will arrive as a clean table in your email.
 *
 * TO CHANGE THE OWNER
 * Replace the two parts of the email address below, commit and push.
 * The address is written in two pieces so simple email harvesters do not
 * pick it up from the page source.
 */
window.NEPAL_GUIDE_CONFIG = {
  ownerEmail: ['devsanbid', 'gmail.com'].join('@'),
  formSubmitEndpoint: function () {
    return 'https://formsubmit.co/ajax/' + this.ownerEmail;
  },
  officialSite: 'https://nepalpassport.gov.np/',
  officialApply: 'https://online.nepalpassport.gov.np/',
  shareUrl: 'https://devsanbid.github.io/nepal-guide-survey/'
};

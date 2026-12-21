const enquiryDialog = document.querySelector('#enquiry');
const enquiryForm = document.querySelector('#enquiry-form');
const enquiryTitle = document.querySelector('#enquiry-title');
const detailsLabel = document.querySelector('#details-label');
const menu = document.querySelector('.menu');

const enquiries = {
  quote: {
    title: 'Share your requirement',
    prompt: 'Grade, quantity, specification and destination',
    subject: 'Request for quotation',
  },
  stock: {
    title: 'Submit Your Stock Details',
    prompt: 'Material, grade, quantity, dimensions and stock location',
    subject: 'Surplus stock offer',
  },
  contact: {
    title: 'Contact the Desk',
    prompt: 'How can we help?',
    subject: 'AMR Universal enquiry',
  },
};

let enquiryType = 'quote';

document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!menu.contains(event.target) || link) menu.open = false;
  if (!link) return;

  if (link.dataset.enquiry) {
    event.preventDefault();
    enquiryType = link.dataset.enquiry;
    enquiryTitle.textContent = enquiries[enquiryType].title;
    detailsLabel.textContent = enquiries[enquiryType].prompt;
    enquiryDialog.showModal();
  }
});

function openEmailDraft(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const type = form.dataset.mailEnquiry || enquiryType;
  const fields = new FormData(form);
  const body = [
    'Name: ' + fields.get('name'),
    'Company: ' + fields.get('company'),
    'Email: ' + fields.get('email'),
    'Phone: ' + fields.get('phone'),
    '',
    fields.get('details'),
  ].join('\r\n');
  const subject = encodeURIComponent(enquiries[type].subject);
  location.href = 'mailto:info@amruniversal.co.uk?subject=' + subject + '&body=' + encodeURIComponent(body);
}
enquiryForm.addEventListener('submit', openEmailDraft);
const contactForm = document.querySelector('#contact-form');
if (contactForm) contactForm.addEventListener('submit', openEmailDraft);

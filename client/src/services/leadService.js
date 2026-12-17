const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const DEFAULT_WEB3FORMS_KEY = '0035c679-d932-4bdb-a4fc-7fcbbe60d23b';

/**
 * Submit an HVAC quote / enquiry directly via Web3Forms
 * Sends email directly to sales@shuklaenterprises.in and logs in Web3Forms Submissions dashboard.
 */
export async function submitLead(payload) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || DEFAULT_WEB3FORMS_KEY;
  const leadRef = `VRF-${Date.now().toString().slice(-6)}`;

  const response = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `[VRF Homes Lead ${leadRef}] ${payload.fullName || 'Client'} - ${payload.city || 'India'}`,
      from_name: 'VRF Homes Lead Desk',
      replyto: payload.email || undefined,
      reference_id: leadRef,
      name: payload.fullName || '',
      phone: payload.mobile || '',
      email: payload.email || '',
      city: payload.city || '',
      pincode: payload.pincode || '',
      segment: payload.segment || '',
      property_type: payload.propertyType || '',
      preferred_brand: payload.preferredBrand || '',
      service_required: payload.serviceRequired || payload.enquiryType || '',
      project_size: payload.projectSize || '',
      lead_source: payload.leadSource || 'Website',
      message: payload.message || payload.requirements || 'Requested Free Site Sizing & Itemized BOQ'
    })
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Unable to send your request. Please call +91 88969 21318.');
  }

  return {
    success: true,
    leadRef,
    message: 'Your HVAC quote request has been sent directly to our Engineering Email desk.'
  };
}

import api from './api';

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

/**
 * Submit an HVAC enquiry / quote request across:
 * 1. Web3Forms (direct Gmail email delivery)
 * 2. Supabase REST API (persistent PostgreSQL lead storage)
 * 3. Express backend /api/enquiries (fallback & legacy alert pipeline)
 */
export async function submitLead(payload) {
  const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  const leadRef = `VRF-${Date.now().toString().slice(-6)}`;
  const tasks = [];

  // 1. Web3Forms -> Direct Gmail Notification
  if (web3Key) {
    tasks.push(
      fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: web3Key,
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
          message: payload.message || payload.requirements || 'Requested Free Site Sizing & Itemized BOQ'
        })
      }).then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms submission failed');
        }
        return data;
      })
    );
  }

  // 2. Supabase -> Enquiries Table
  if (supabaseUrl && supabaseAnonKey) {
    const cleanUrl = supabaseUrl.replace(/\/+$/, '');
    const supabaseHeaders = {
      'Content-Type': 'application/json',
      apikey: supabaseAnonKey,
      Prefer: 'return=minimal'
    };
    if (!supabaseAnonKey.startsWith('sb_publishable_')) {
      supabaseHeaders.Authorization = `Bearer ${supabaseAnonKey}`;
    }
    tasks.push(
      fetch(`${cleanUrl}/rest/v1/enquiries`, {
        method: 'POST',
        headers: supabaseHeaders,
        body: JSON.stringify({
          reference_id: leadRef,
          full_name: payload.fullName || '',
          mobile: payload.mobile || '',
          email: payload.email || '',
          city: payload.city || '',
          pincode: payload.pincode || '',
          segment: payload.segment || 'Residential VRF',
          property_type: payload.propertyType || '',
          preferred_brand: payload.preferredBrand || '',
          service_required: payload.serviceRequired || payload.enquiryType || 'General Enquiry',
          project_size: payload.projectSize || '',
          message: payload.message || payload.requirements || '',
          lead_source: payload.leadSource || 'Website'
        })
      }).then((res) => {
        if (!res.ok) {
          throw new Error(`Supabase insert failed (${res.status})`);
        }
        return true;
      })
    );
  }

  // 3. Backend API fallback / primary persistence
  tasks.push(api.post('/enquiries', payload));

  const results = await Promise.allSettled(tasks);
  const anySucceeded = results.some((r) => r.status === 'fulfilled');

  if (!anySucceeded) {
    const firstErr = results.find((r) => r.status === 'rejected')?.reason;
    throw firstErr || new Error('Unable to submit enquiry at the moment.');
  }

  return {
    success: true,
    leadRef,
    message: 'Your HVAC estimate request has been sent directly to our Engineering Email desk.'
  };
}

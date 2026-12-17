import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function SEO({ title, description, keywords, schemaData }) {
  const { pathname } = useLocation();

  useEffect(() => {
    let fullTitle = title || 'VRF Homes | HVAC, VRF, VRV & Air Conditioning Engineering in India';
    if (!fullTitle.toLowerCase().includes('vrf home')) {
      fullTitle = `${fullTitle} | VRF Homes`;
    }
    document.title = fullTitle;

    const descText =
      description ||
      'Design, installation and maintenance of modern VRF, VRV, central air conditioning, ducting, and HVAC systems for homes, businesses and large facilities across India.';

    const setMeta = (attr, key, val) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };

    setMeta('name', 'description', descText);
    setMeta(
      'name',
      'keywords',
      keywords ||
        'HVAC Solutions India, VRF VRV Installation, Central Air Conditioning, Commercial HVAC Services, HVAC Ducting, AC Installation, HVAC AMC, Residential HVAC'
    );

    const canonicalUrl = `https://vrfhomes.com${pathname === '/' ? '/' : pathname}`;
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', descText);
    setMeta('property', 'og:url', canonicalUrl);

    let scriptTag = document.getElementById('seo-jsonld');
    if (schemaData) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'seo-jsonld';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.text = JSON.stringify(schemaData);
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [title, description, keywords, schemaData, pathname]);

  return null;
}

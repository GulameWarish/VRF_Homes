const BRAND_OUTDOOR_MAP = {
  'blue star': '/images/equipment/bluestar-vrf-outdoor.jpg',
  'voltas': '/images/equipment/voltas-outdoor.jpg',
  'hitachi': '/images/equipment/hitachi-outdoor.jpg',
  'o general': '/images/equipment/ogeneral-outdoor.jpg',
  'carrier': '/images/equipment/carrier-outdoor.jpg',
  'trane': '/images/equipment/trane-outdoor.jpg',
  'mitsubishi': '/images/equipment/mitsubishi-outdoor.jpg',
  'haier': '/images/equipment/haier-outdoor-dual-fan.jpg'
};

const BRAND_INDOOR_MAP = {
  'blue star': '/images/equipment/bluestar-inverter-indoor.jpg',
  'voltas': '/images/equipment/voltas-indoor.jpg',
  'hitachi': '/images/equipment/hitachi-indoor.jpg',
  'o general': '/images/equipment/ogeneral-indoor.jpg',
  'carrier': '/images/equipment/carrier-indoor.webp',
  'trane': '/images/equipment/trane-indoor.jpg',
  'mitsubishi': '/images/equipment/mitsubishi-indoor.jpg',
  'haier': '/images/equipment/ductable-ac-indoor.jpg'
};

function detectBrandKey(product) {
  const haystack = `${product?.relatedBrands?.join(' ') || ''} ${product?.name || ''}`.toLowerCase();
  for (const key of Object.keys(BRAND_OUTDOOR_MAP)) {
    if (haystack.includes(key)) return key;
  }
  return 'carrier';
}

export function getProductImages(product) {
  const name = (product?.name || '').toLowerCase();
  const cat = (product?.category || '').toLowerCase();
  const brandKey = detectBrandKey(product);

  const brandOutdoor = BRAND_OUTDOOR_MAP[brandKey] || '/images/equipment/carrier-outdoor.jpg';
  const brandIndoor = BRAND_INDOOR_MAP[brandKey] || '/images/equipment/carrier-indoor.webp';

  let indoor = brandIndoor;
  let outdoor = brandOutdoor;
  let defaultView = 'indoor';

  if (cat.includes('tower') || name.includes('tower ac') || name.includes('floor standing')) {
    indoor = '/images/equipment/tower-ac-indoor.jpg';
    outdoor = brandOutdoor;
    defaultView = 'indoor';
  } else if (cat.includes('cassette') || name.includes('cassette')) {
    indoor = '/images/equipment/cassette-ac-indoor.jpg';
    outdoor = brandOutdoor;
    defaultView = 'indoor';
  } else if (cat.includes('ahu') || cat.includes('air handling') || name.includes('ahu') || name.includes('climate changer')) {
    indoor = '/images/equipment/ahu-modular-unit.jpg';
    outdoor = brandOutdoor;
    defaultView = 'indoor';
  } else if (cat.includes('ductable') || cat.includes('concealed') || name.includes('ductable') || name.includes('concealed') || name.includes('duct')) {
    indoor = '/images/equipment/ductable-ac-indoor.jpg';
    outdoor = brandOutdoor;
    defaultView = 'indoor';
  } else if (cat.includes('chiller') || name.includes('chiller')) {
    indoor = '/images/equipment/ahu-modular-unit.jpg';
    outdoor = '/images/equipment/trane-chiller-plant.jpg';
    defaultView = 'outdoor';
  } else if (cat.includes('vrf') || name.includes('outdoor') || cat.includes('central')) {
    indoor = brandIndoor;
    outdoor = brandOutdoor;
    defaultView = name.includes('outdoor') ? 'outdoor' : 'indoor';
  }

  return {
    indoor,
    outdoor,
    primary: defaultView === 'outdoor' ? outdoor : indoor,
    defaultView
  };
}

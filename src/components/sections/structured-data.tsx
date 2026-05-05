import propertiesContent from '@content/properties.json';
import faqContent from '@content/faq.json';
import siteConfig from '@content/site.json';

const SITE_URL = 'https://abhijeetmaurya.com';

// 1. RealEstateAgent Schema
const realEstateAgentSchema = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: siteConfig.name,
  jobTitle: 'Real Estate Consultant',
  description: `Trusted real estate consultant with ₹10Cr+ transactions. Specializing in plots, flats, villas, apartments, and commercial spaces across Delhi NCR.`,
  url: SITE_URL,
  telephone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  image: `${SITE_URL}/logo.svg`,
  priceRange: '₹24L - ₹5.5Cr',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Gurgaon',
    addressRegion: 'Haryana',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Gurgaon' },
    { '@type': 'City', name: 'Noida' },
    { '@type': 'City', name: 'Faridabad' },
    { '@type': 'City', name: 'Delhi' },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '50',
    reviewCount: '50',
  },
  knowsLanguage: ['English', 'Hindi'],
  sameAs: [],
};

// 2. WebSite Schema with SearchAction
const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.title,
  url: SITE_URL,
  description: siteConfig.description,
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/?search={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

// 3. FAQPage Schema
const faqPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqContent.faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

// 4. RealEstateListing Schema for each property
const realEstateListingSchemas = propertiesContent.properties
  .filter((p) => p.status === 'available')
  .map((property) => ({
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description,
    url: `${SITE_URL}/#properties`,
    image: property.image.startsWith('/') ? `${SITE_URL}${property.image}` : property.image,
    datePosted: new Date().toISOString(),
    price: {
      '@type': 'PriceSpecification',
      price: property.price,
      priceCurrency: 'INR',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.location,
      addressLocality: property.city,
      addressRegion: 'Haryana',
      addressCountry: 'IN',
    },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.area,
      unitCode: 'FTK',
    },
    numberOfRooms: property.bedrooms || undefined,
    ...(property.bedrooms && { numberOfBedrooms: property.bedrooms }),
  }));

export default function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(realEstateAgentSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema),
        }}
      />
      {realEstateListingSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
    </>
  );
}

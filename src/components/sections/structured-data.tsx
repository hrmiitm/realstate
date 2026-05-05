import { db } from '@/lib/db';

const SITE_URL = 'https://abhijeetmaurya.com';

const faqData = [
  {
    question: 'What types of properties do you deal in?',
    answer: 'I specialize in a wide range of properties including residential plots, premium flats, luxury villas, modern apartments, and commercial spaces. Whether you\'re looking for an investment opportunity or your dream home, I can help you find the perfect property.',
  },
  {
    question: 'Are all properties RERA verified?',
    answer: 'Yes, all the properties I deal with are RERA verified. I believe in complete transparency and ensure that every property meets the regulatory standards. You can verify the RERA ID for any property directly on the listing.',
  },
  {
    question: 'What areas/cities do you cover?',
    answer: 'I primarily operate in Gurgaon, Delhi NCR, Noida, Faridabad, and surrounding areas. These are some of the fastest-growing real estate markets in India with excellent investment potential.',
  },
  {
    question: 'What is the typical process for buying a property through you?',
    answer: 'The process is simple: 1) Share your requirements and budget, 2) I\'ll shortlist the best properties for you, 3) We\'ll visit the properties together, 4) Once you decide, I handle all paperwork and negotiations, 5) Smooth handover with post-sale support. I\'m with you at every step!',
  },
  {
    question: 'Do you charge any brokerage or hidden fees?',
    answer: 'I believe in complete transparency. All costs are discussed upfront before any agreement. There are no hidden charges. The pricing you see is what you get, and I always ensure my clients get the best deal possible.',
  },
  {
    question: 'Can you help with home loan assistance?',
    answer: 'Absolutely! I have partnerships with leading banks and NBFCs to help you secure the best home loan rates. I\'ll guide you through the entire loan process and help you with documentation.',
  },
  {
    question: 'What makes you different from other real estate agents?',
    answer: 'With my experience at Money Tree and over ₹10 Crore in successful transactions, I bring institutional-grade expertise with personalized service. I focus on understanding your needs rather than pushing sales. My clients appreciate my honest advice, market knowledge, and commitment to finding the right property — not just any property.',
  },
  {
    question: 'Do you provide post-sale support?',
    answer: 'Yes! My relationship doesn\'t end at the sale. I provide post-sale support including property management guidance, rental assistance, resale advice, and market updates. Many of my clients come back for their next investment!',
  },
];

function formatPriceINR(price: number): string {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(1)} Cr`;
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(1)} L`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

export default async function StructuredData() {
  // Fetch properties for RealEstateListing schema
  let properties: Array<{
    title: string;
    type: string;
    location: string;
    city: string;
    price: number;
    area: number;
    bedrooms: number | null;
    description: string;
    image: string;
  }> = [];

  try {
    properties = await db.property.findMany({
      select: {
        title: true,
        type: true,
        location: true,
        city: true,
        price: true,
        area: true,
        bedrooms: true,
        description: true,
        image: true,
      },
      where: { status: 'available' },
      take: 20,
    });
  } catch {
    // If DB is unavailable, skip property listings
  }

  // 1. RealEstateAgent Schema
  const realEstateAgentSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Abhijeet Maurya',
    jobTitle: 'Real Estate Consultant',
    description: 'Trusted real estate consultant with ₹10Cr+ transactions. Specializing in plots, flats, villas, apartments, and commercial spaces across Delhi NCR.',
    url: SITE_URL,
    telephone: '+91 81828 38799',
    email: 'everythingsinurmind@gmail.com',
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
    name: 'Abhijeet Maurya - Real Estate Consultant',
    url: SITE_URL,
    description: 'Professional real estate consultant specializing in plots, flats, villas, and apartments across Delhi NCR. ₹10Cr+ successful transactions.',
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
    mainEntity: faqData.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  // 4. RealEstateListing Schema for each property
  const realEstateListingSchemas = properties.map((property) => ({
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

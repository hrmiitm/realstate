import { db } from '@/lib/db';

async function seed() {
  console.log('🌱 Seeding database...');

  const properties = [
    {
      title: 'Sunrise Villa - Premium 4BHK Villa',
      type: 'villa',
      location: 'Sector 45, Gurgaon',
      city: 'Gurgaon',
      price: 25000000,
      area: 3500,
      bedrooms: 4,
      bathrooms: 4,
      description: 'Luxurious 4BHK villa with private pool, landscaped garden, and modern interiors. Located in a premium gated community with 24/7 security. Perfect for families looking for a premium lifestyle.',
      image: '/properties/villa-1.png',
      featured: true,
      status: 'available',
      amenities: 'Swimming Pool, Garden, Gym, Club House, 24/7 Security, Power Backup, Parking',
      facing: 'East',
      reraId: 'RERA/GGN/2024/001',
    },
    {
      title: 'Sky Heights - 3BHK Premium Apartment',
      type: 'apartment',
      location: 'Dwarka Expressway, Gurgaon',
      city: 'Gurgaon',
      price: 12000000,
      area: 1800,
      bedrooms: 3,
      bathrooms: 2,
      description: 'Modern 3BHK apartment in a high-rise with panoramic city views. Premium finishes, modular kitchen, and smart home features. Excellent connectivity to Delhi and IGI Airport.',
      image: '/properties/apartment-1.png',
      featured: true,
      status: 'available',
      amenities: 'Gym, Swimming Pool, Club House, Children Play Area, Power Backup, Parking',
      facing: 'North-East',
      reraId: 'RERA/GGN/2024/002',
    },
    {
      title: 'Green Valley Plot - 200 Sq Yd',
      type: 'plot',
      location: 'Sector 92, Gurgaon',
      city: 'Gurgaon',
      price: 4500000,
      area: 1800,
      description: 'Prime residential plot in a rapidly developing sector. RERA approved with clear title deed. Excellent for investment or building your dream home. Close to upcoming metro station.',
      image: '/properties/plot-1.png',
      featured: true,
      status: 'available',
      amenities: 'Gated Community, Wide Roads, Park, Underground Utilities',
      facing: 'North',
      reraId: 'RERA/GGN/2024/003',
    },
    {
      title: 'Royal Residency - 2BHK Luxury Flat',
      type: 'flat',
      location: 'Sohna Road, Gurgaon',
      city: 'Gurgaon',
      price: 7500000,
      area: 1200,
      bedrooms: 2,
      bathrooms: 2,
      description: 'Elegant 2BHK flat with premium interiors and smart home automation. Located on Sohna Road with excellent social infrastructure. Ideal for young professionals and small families.',
      image: '/properties/flat-1.png',
      featured: false,
      status: 'available',
      amenities: 'Smart Home, Gym, Swimming Pool, Jogging Track, Power Backup',
      facing: 'South-East',
      reraId: 'RERA/GGN/2024/004',
    },
    {
      title: 'Palm Villas - 5BHK Ultra Luxury Villa',
      type: 'villa',
      location: 'Golf Course Road, Gurgaon',
      city: 'Gurgaon',
      price: 55000000,
      area: 5000,
      bedrooms: 5,
      bathrooms: 5,
      description: 'Ultra-luxury 5BHK villa on Golf Course Road with Italian marble, private elevator, home theater, and temperature-controlled pool. The epitome of luxury living.',
      image: '/properties/villa-2.png',
      featured: true,
      status: 'available',
      amenities: 'Private Elevator, Home Theater, Pool, Garden, Staff Quarters, Smart Home, 24/7 Security',
      facing: 'East',
      reraId: 'RERA/GGN/2024/005',
    },
    {
      title: 'Urban Square - Commercial Shop',
      type: 'commercial',
      location: 'Sector 29, Gurgaon',
      city: 'Gurgaon',
      price: 8000000,
      area: 500,
      description: 'Prime commercial shop in a bustling sector. High footfall area near food courts and offices. Ideal for retail, F&B, or service businesses. Assured rental returns.',
      image: '/properties/commercial-1.png',
      featured: false,
      status: 'available',
      amenities: 'Power Backup, Central AC, Parking, Lift, Fire Safety',
      facing: 'Main Road',
    },
    {
      title: 'Heritage Plots - 120 Sq Yd',
      type: 'plot',
      location: 'Sector 89, Faridabad',
      city: 'Faridabad',
      price: 2400000,
      area: 1080,
      description: 'Affordable residential plot in a well-planned sector of Faridabad. Near upcoming metro corridor. Great investment opportunity with expected high returns in 2-3 years.',
      image: '/properties/plot-2.png',
      featured: false,
      status: 'available',
      amenities: 'Gated Community, Park, Wide Roads, Water Supply',
      facing: 'West',
    },
    {
      title: 'Metro City Township - 3BHK Apartment',
      type: 'apartment',
      location: 'Greater Noida West',
      city: 'Noida',
      price: 6500000,
      area: 1450,
      bedrooms: 3,
      bathrooms: 2,
      description: 'Modern township living with world-class amenities. 3BHK apartment with spacious rooms, modular kitchen, and balcony. Near proposed metro station and FNG expressway.',
      image: '/properties/township-1.png',
      featured: false,
      status: 'upcoming',
      amenities: 'Club House, Gym, Pool, Tennis Court, School, Hospital, Shopping Center',
      facing: 'East',
    },
  ];

  for (const property of properties) {
    await db.property.upsert({
      where: { id: property.title },
      update: property,
      create: {
        ...property,
        id: property.title,
      },
    });
  }

  console.log(`✅ Seeded ${properties.length} properties`);
  console.log('🎉 Seeding complete!');
}

seed()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

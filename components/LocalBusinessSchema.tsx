export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://avantpiping.com',
    name: 'Avant Piping',
    description: 'Premium plumbing services for residential and commercial properties. Licensed, insured, and trusted.',
    url: 'https://avantpiping.com',
    telephone: '+1234567890',
    email: 'info@avantpiping.com',
    image: 'https://avantpiping.com/og-image.jpg',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Your City',
      addressRegion: 'Your State',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 0, // Add your actual coordinates
      longitude: 0,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    sameAs: [
      // Add your social media URLs here
      // 'https://facebook.com/avantpiping',
      // 'https://twitter.com/avantpiping',
      // 'https://instagram.com/avantpiping',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Plumbing Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Emergency Plumbing',
            description: '24/7 emergency plumbing services',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Leak Detection & Repair',
            description: 'Professional leak detection and repair services',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Pipe Installation & Repair',
            description: 'Complete pipe services',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Water Heater Service',
            description: 'Water heater installation, repair, and maintenance',
          },
        },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// Edit this file for each property. Values here are public when deployed.
const listing = {
  address: '7794 Hygiene Road',
  location: 'Hygiene, Colorado',
  headline: 'A farmhouse in Hygiene',
  description: 'A 1951 farmhouse, a separate living space, and a workshop share this property in Boulder County.',
  price: '',             // Example: '$850,000'
  status: '',            // Example: 'For sale' or 'Sold'
  mapQuery: '7794 Hygiene Rd, Longmont, CO 80503',
  openHouses: ['Saturday, January 9, 2027 · 11 a.m.–2 p.m.'],
  facts: [
    ['1951', 'Year built'],
    ['Approx. 3,000 sq ft', 'Finished living area'],
    ['Approx. 1,800 sq ft', 'Workshop']
  ],
  spaces: [
    {name: 'Farmhouse', description: 'Explore the main home, from the hardwood-floored living area to the updated bathrooms.'},
    {name: 'Separate living space', description: 'A separate living area adds flexibility to the property.'},
    {name: 'Workshop', description: 'A dedicated outbuilding with space for projects and storage.'}
  ],
  // The first photo is the cover. Repeat group names to create gallery filters.
  galleryGroups: ['Exterior', 'Interiors', 'Workshop', 'ADU', 'Garages', 'Aerial'],
  photos: [
    {src: 'photos/subject-9.jpg', alt: 'Farmhouse and yard', group: 'Exterior'},
    {src: 'photos/subject-8.jpg', alt: 'Living area with hardwood floors', group: 'Interiors'},
    {src: 'photos/subject-6.jpg', alt: 'Buildings from the driveway', group: 'Exterior'},
    {src: 'photos/subject-10.jpg', alt: 'Workshop exterior', group: 'Workshop'},
    {src: 'photos/subject-5.jpg', alt: 'Bathroom vanity and shower', group: 'Interiors'},
    {src: 'photos/subject-2.jpg', alt: 'Home from the driveway', group: 'Exterior'},
    {src: 'photos/subject-7.jpg', alt: 'Bathroom with double vanity', group: 'Interiors'},
    {src: 'photos/subject-4.jpg', alt: 'Side of the farmhouse', group: 'Exterior'},
    {src: 'photos/subject-3.jpg', alt: 'Driveway and garage', group: 'Exterior', alsoIn: ['Garages']},
    {src: 'photos/subject-1.jpg', alt: 'View across the grounds', group: 'Exterior'}
  ],
  // Use the tour provider's iframe src and optional full-screen share link.
  tour: null,            // {embed: 'https://my.matterport.com/show/?m=MODEL_ID', link: 'https://…'}
  aerialVideo: null,     // {embed: 'https://…', link: 'https://…'}
  floorPlanPdf: 'photos/7794-hygiene-floor-plan.pdf',
  floorPlans: [
    {src: 'photos/hygiene-floor-plan-1.jpg', alt: 'Floor plan, page 1'},
    {src: 'photos/hygiene-floor-plan-2.jpg', alt: 'Floor plan, page 2'}
  ],
  documents: [],         // [{src: 'photos/floor-plans.pdf', label: 'Download floor plans (PDF)'}]
  agent: {
    name: 'James Taylor',
    brokerage: 'Homestead Real Estate LLC',
    phone: '720-340-6743',
    email: '',
    showingUrl: ''       // Optional HTTPS link to a scheduling service
  }
};

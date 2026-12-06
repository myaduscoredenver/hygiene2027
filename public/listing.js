// Edit this file for each property. Values here are public when deployed.
const listing = {
  address: '7794 Hygiene Road',
  location: 'Hygiene, Colorado',
  headline: 'A farmhouse in Hygiene',
  openHouseAnnouncement: 'Open House Saturday January 9th 11am - 2pm!',
  description: [
    'Set on an acre near downtown Hygiene, this 1951 farmhouse offers 2,792 finished square feet with four bedrooms and two bathrooms in the main house. A brand-new roof and brand-new air conditioning are already in place. A separate 402-square-foot accessory dwelling unit (ADU) adds another living space on the property.',
    'A 1,164-square-foot workshop gives hobbyists room to spread out and take on bigger projects. The property also has a 582-square-foot three-car garage and a separate 321-square-foot detached garage, with room for vehicles, tools, and machinery. A shed and loafing shed provide additional covered space, and the gazebo is a spot to sit outside and enjoy the yard.',
    'Take in sweeping mountain views that include Longs Peak and the Flatirons. The property is close to downtown Hygiene and within easy reach of Longmont, Lyons, and Boulder. It’s a homestead with room to work, tinker, and spend time outdoors, with shops, restaurants, and everyday amenities nearby.'
  ],
  price: '',             // Example: '$850,000'
  status: '',            // Example: 'For sale' or 'Sold'
  mapQuery: '7794 Hygiene Rd, Longmont, CO 80503',
  openHouses: ['Saturday, January 9, 2027 · 11 a.m.–2 p.m.'],
  facts: [
    ['1951', 'Year built'],
    ['2,792 sq ft', 'Finished main house'],
    ['1,164 sq ft', 'Workshop']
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
    {src: 'photos/subject-1.jpg', alt: 'View across the grounds', group: 'Exterior'},
    {"src":"photos/farmhouse-fall.webp","alt":"Farmhouse and covered porch framed by fall trees","group":"Exterior"},
    {"src":"photos/porch-view.webp","alt":"View from the covered porch toward the yard","group":"Exterior"},
    {"src":"photos/detached-garage.webp","alt":"Detached garage and yard at sunset","group":"Exterior","alsoIn":["Garages"]},
    {"src":"photos/workshop-path.webp","alt":"Path alongside the workshop toward the farmhouse","group":"Exterior","alsoIn":["Workshop"]},
    {"src":"photos/yard-tire-swing.webp","alt":"Tire swing and gazebo beneath mature trees","group":"Exterior"},
    {"src":"photos/covered-porch.webp","alt":"Covered farmhouse porch and garden path","group":"Exterior"},
    {"src":"photos/gazebo.webp","alt":"White gazebo set among mature trees","group":"Exterior"},
    {"src":"photos/red-shed.webp","alt":"Red storage shed with white trim","group":"Exterior"},
    {"src":"photos/white-shed.webp","alt":"White shed with red trim by the fence","group":"Exterior"},
    {"src":"photos/workshop-and-yard.webp","alt":"Workshop exterior and walkway through the yard","group":"Exterior","alsoIn":["Workshop"]},
    {"src":"photos/basement-glass-doors.webp","alt":"Basement room with wood-look flooring and glass doors","group":"Interiors"},
    {"src":"photos/basement-wide.webp","alt":"Wide view of the basement and freestanding stove","group":"Interiors"},
    {src: 'photos/fire-pit-sunset.webp', alt: 'Fire pit at sunset with mountain views', group: 'Exterior'},
    {"src":"photos/kitchen-counter.webp","alt":"Kitchen counter overlooking hardwood floors and white cabinets","group":"Interiors"},
    {"src":"photos/kitchen-built-ins.webp","alt":"Built-in kitchen cabinets between two arched doorways","group":"Interiors"},
    {"src":"photos/kitchen-window.webp","alt":"View through the kitchen window toward the driveway and garages","group":"Interiors","alsoIn":["Garages"]},
    {"src":"photos/greenhouse-benches.webp","alt":"Glass greenhouse with planting benches along both sides","group":"Exterior"},
    {"src":"photos/hygiene-barn-view.webp","alt":"Hygiene scenery with a red barn, white fences and mountains beyond","group":"Exterior"},
    {"src":"photos/winter-foothills.webp","alt":"Snow-dusted foothills beyond an open field in Hygiene","group":"Exterior"}
  ],
  // Use the tour provider's iframe src and optional full-screen share link.
  tour: null,            // {embed: 'https://my.matterport.com/show/?m=MODEL_ID', link: 'https://…'}
  aerialVideo: null,     // {embed: 'https://…', link: 'https://…'}
  floorPlanPdf: 'photos/7794-hygiene-floor-plan.pdf',
  floorPlans: [
    {src: 'photos/hygiene-floor-plan-1.jpg', alt: '7794 Hygiene Road floor plan'}
  ],
  documents: [],         // [{src: 'photos/floor-plans.pdf', label: 'Download floor plans (PDF)'}]
  agent: {
    name: 'James Taylor',
    brokerage: 'Homestead Real Estate LLC',
    phone: '720-340-6743',
    email: 'JamesTaylorHomeSales@gmail.com',
    showingUrl: ''       // Optional HTTPS link to a scheduling service
  }
};

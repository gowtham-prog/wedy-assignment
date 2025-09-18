import type { VendorRole } from "./auth"

export interface ContractTemplate {
  title: string
  content: string
}

export const CONTRACT_TEMPLATES: Record<VendorRole, ContractTemplate[]> = {
  photographer: [
    {
      title: "Wedding Photography Services Agreement",
      content: `WEDDING PHOTOGRAPHY SERVICES AGREEMENT

This agreement is entered into between [CLIENT NAME] ("Client") and [PHOTOGRAPHER NAME] ("Photographer") for photography services on [EVENT DATE] at [EVENT VENUE].

SERVICES PROVIDED:
- Pre-wedding consultation and planning session
- [PACKAGE HOURS] hours of wedding day photography coverage
- Professional editing and color correction of all images
- Online gallery delivery within 4-6 weeks
- High-resolution digital images with print release

PACKAGE DETAILS:
- Coverage includes ceremony, reception, and formal portraits
- Second photographer included for premium packages
- Engagement session available as add-on
- Print packages and albums available separately

PAYMENT TERMS:
- 50% deposit required to secure date
- Remaining balance due 30 days before event
- Late payment may result in service cancellation

CANCELLATION POLICY:
- Client cancellations: Deposit non-refundable
- Photographer cancellations: Full refund plus assistance finding replacement

The Photographer retains copyright to all images but grants Client unlimited personal use rights.

By signing below, both parties agree to the terms outlined in this contract.`,
    },
    {
      title: "Portrait Session Agreement",
      content: `PORTRAIT PHOTOGRAPHY SESSION AGREEMENT

This agreement covers portrait photography services between [CLIENT NAME] and [PHOTOGRAPHER NAME].

SESSION DETAILS:
- [SESSION TYPE] portrait session
- Duration: [SESSION LENGTH]
- Location: [SESSION LOCATION]
- Date: [SESSION DATE]

DELIVERABLES:
- Professional editing of selected images
- Online gallery for viewing and downloading
- High-resolution digital files
- Print release for personal use

PRICING:
- Session fee: [SESSION FEE]
- Additional prints and products available
- Payment due at time of session

USAGE RIGHTS:
- Images are for personal use only
- Commercial use requires separate licensing
- Photographer retains copyright and portfolio rights

RESCHEDULING:
- 48-hour notice required for rescheduling
- Weather-related rescheduling at no charge

This agreement ensures professional service and mutual understanding of expectations.`,
    },
    {
      title: "Event Photography Contract",
      content: `EVENT PHOTOGRAPHY SERVICES CONTRACT

Agreement between [CLIENT NAME] and [PHOTOGRAPHER NAME] for event photography services.

EVENT INFORMATION:
- Event: [EVENT TYPE]
- Date: [EVENT DATE]
- Time: [START TIME] - [END TIME]
- Venue: [EVENT VENUE]

PHOTOGRAPHY SERVICES:
- Comprehensive event coverage
- Candid and posed photography
- Key moments and detail shots
- Professional post-processing

DELIVERY:
- Edited images delivered within 2-3 weeks
- Online gallery with download access
- Images provided in high resolution
- Basic retouching included

TERMS:
- Travel fees may apply for distant locations
- Additional hours available at hourly rate
- Equipment backup ensures service continuity
- Professional liability insurance maintained

PAYMENT:
- 50% deposit secures booking
- Balance due day of event
- Accepted payment methods: [PAYMENT METHODS]

This contract protects both parties and ensures professional event documentation.`,
    },
  ],
  caterer: [
    {
      title: "Wedding Catering Services Agreement",
      content: `WEDDING CATERING SERVICES AGREEMENT

This catering agreement is between [CLIENT NAME] ("Client") and [CATERING COMPANY] ("Caterer") for wedding reception services.

EVENT DETAILS:
- Wedding Date: [EVENT DATE]
- Venue: [EVENT VENUE]
- Guest Count: [GUEST COUNT]
- Service Time: [SERVICE TIME]

CATERING SERVICES:
- [MENU PACKAGE] menu selection
- Professional service staff
- Complete table service and cleanup
- Linens, china, and glassware included
- Bar service available as add-on

MENU INCLUDES:
- Cocktail hour appetizers
- Three-course plated dinner
- Wedding cake service
- Coffee and tea service
- Dietary accommodations available

PRICING:
- Per person rate: [PRICE PER PERSON]
- Service charge: [SERVICE PERCENTAGE]%
- Gratuity: [GRATUITY PERCENTAGE]%
- Final guest count due 7 days prior

PAYMENT SCHEDULE:
- 25% deposit to secure date
- 50% due 30 days before event
- Final 25% due day of event

CANCELLATION:
- 90+ days: 50% deposit refund
- 30-89 days: 25% deposit refund
- Less than 30 days: No refund

We guarantee exceptional cuisine and professional service for your special day.`,
    },
    {
      title: "Corporate Event Catering Contract",
      content: `CORPORATE EVENT CATERING CONTRACT

Catering services agreement between [CLIENT COMPANY] and [CATERING COMPANY].

EVENT INFORMATION:
- Event Type: [EVENT TYPE]
- Date: [EVENT DATE]
- Time: [EVENT TIME]
- Location: [EVENT LOCATION]
- Expected Attendance: [GUEST COUNT]

CATERING PACKAGE:
- [PACKAGE TYPE] catering service
- Professional presentation and setup
- Serving staff and coordination
- All necessary equipment and supplies

MENU SELECTION:
- Breakfast/lunch/dinner options
- Vegetarian and dietary alternatives
- Beverage service included
- Special requests accommodated

SERVICE DETAILS:
- Setup begins [SETUP TIME]
- Service duration: [SERVICE HOURS]
- Cleanup and breakdown included
- Professional uniformed staff

PRICING:
- Base package: [BASE PRICE]
- Additional services: [ADDITIONAL COSTS]
- Tax and service charges apply
- Payment terms: Net 30 days

REQUIREMENTS:
- Kitchen/prep space access needed
- Parking arrangements for staff
- Final headcount 48 hours prior
- Venue coordination required

This agreement ensures professional catering service for your corporate event.`,
    },
    {
      title: "Private Party Catering Agreement",
      content: `PRIVATE PARTY CATERING AGREEMENT

Catering services contract for private event between [CLIENT NAME] and [CATERING COMPANY].

PARTY DETAILS:
- Event: [PARTY TYPE]
- Date: [EVENT DATE]
- Time: [PARTY TIME]
- Location: [PARTY VENUE]
- Guest Count: [GUEST COUNT]

CATERING SERVICES:
- [SERVICE STYLE] service
- Menu planning and preparation
- Professional service team
- Setup and cleanup included

MENU OPTIONS:
- Appetizer selections
- Main course options
- Dessert service
- Beverage packages available
- Special dietary needs accommodated

LOGISTICS:
- Delivery and setup: [SETUP TIME]
- Service period: [SERVICE DURATION]
- Equipment rental included
- Coordination with venue

INVESTMENT:
- Catering package: [PACKAGE PRICE]
- Service fee: [SERVICE FEE]
- Gratuity suggestions: [GRATUITY RANGE]
- Payment due: [PAYMENT TERMS]

POLICIES:
- Menu changes accepted until [DEADLINE]
- Weather contingency plans available
- Liability insurance maintained
- Satisfaction guaranteed

Let us make your private celebration memorable with exceptional food and service.`,
    },
  ],
  florist: [
    {
      title: "Wedding Floral Services Agreement",
      content: `WEDDING FLORAL SERVICES AGREEMENT

Floral design contract between [CLIENT NAME] ("Bride/Groom") and [FLORIST NAME] ("Florist").

WEDDING INFORMATION:
- Wedding Date: [EVENT DATE]
- Ceremony Venue: [CEREMONY VENUE]
- Reception Venue: [RECEPTION VENUE]
- Wedding Theme/Colors: [COLOR SCHEME]

FLORAL SERVICES:
- Bridal bouquet design
- Bridesmaids bouquets ([BRIDESMAID COUNT])
- Boutonnieres ([BOUTONNIERE COUNT])
- Ceremony arrangements
- Reception centerpieces ([TABLE COUNT])
- Additional decor as specified

DESIGN ELEMENTS:
- Seasonal flower selections
- Premium quality blooms
- Professional arrangement and styling
- Delivery and setup included
- Breakdown service available

CONSULTATION PROCESS:
- Initial design consultation
- Proposal and pricing review
- Final details confirmation
- Day-of coordination

PRICING:
- Floral package total: [PACKAGE TOTAL]
- Delivery and setup: [DELIVERY FEE]
- Additional items priced separately
- Payment schedule: 50% deposit, 50% final

TIMELINE:
- Contract signing and deposit
- Final details 30 days prior
- Delivery on wedding morning
- Setup 2-3 hours before ceremony

POLICIES:
- Flower substitutions may occur based on availability
- Weather protection for outdoor events
- Satisfaction guarantee on all arrangements

We're honored to be part of your special day with beautiful floral designs.`,
    },
    {
      title: "Event Floral Design Contract",
      content: `EVENT FLORAL DESIGN CONTRACT

Professional floral services agreement between [CLIENT NAME] and [FLORIST NAME].

EVENT DETAILS:
- Event Type: [EVENT TYPE]
- Date: [EVENT DATE]
- Venue: [EVENT VENUE]
- Event Duration: [EVENT HOURS]
- Guest Count: [GUEST COUNT]

FLORAL DESIGN SERVICES:
- Custom arrangement design
- Venue decoration and styling
- Professional installation
- Quality fresh flowers
- Coordinated color scheme

ARRANGEMENTS INCLUDE:
- Entrance arrangements
- Table centerpieces
- Accent arrangements
- Specialty installations
- Additional decor elements

DESIGN PROCESS:
- Consultation and planning
- Design proposal creation
- Client approval and revisions
- Final preparation and delivery

SERVICE DETAILS:
- Delivery: [DELIVERY TIME]
- Setup: [SETUP TIME]
- Event support if needed
- Breakdown: [BREAKDOWN TIME]

INVESTMENT:
- Design and flowers: [DESIGN FEE]
- Delivery and setup: [DELIVERY FEE]
- Additional services: [ADDITIONAL COSTS]
- Total investment: [TOTAL AMOUNT]

TERMS:
- 50% deposit required to book
- Final payment due day of event
- Changes accepted until [CHANGE DEADLINE]
- Cancellation policy applies

Transform your event space with stunning floral artistry and professional service.`,
    },
    {
      title: "Seasonal Floral Subscription Agreement",
      content: `SEASONAL FLORAL SUBSCRIPTION AGREEMENT

Ongoing floral services contract between [CLIENT NAME] and [FLORIST NAME].

SUBSCRIPTION DETAILS:
- Service Type: [SUBSCRIPTION TYPE]
- Frequency: [DELIVERY FREQUENCY]
- Duration: [CONTRACT DURATION]
- Location: [DELIVERY ADDRESS]

FLORAL SERVICES:
- Seasonal arrangement design
- Fresh flower selection
- Professional arrangement
- Regular delivery service
- Vase and container options

ARRANGEMENT SPECIFICATIONS:
- Size: [ARRANGEMENT SIZE]
- Style: [DESIGN STYLE]
- Color preferences: [COLOR PREFERENCES]
- Special requests: [SPECIAL REQUESTS]

DELIVERY SCHEDULE:
- Delivery day: [DELIVERY DAY]
- Delivery time: [DELIVERY WINDOW]
- Special occasion upgrades available
- Holiday arrangements included

SUBSCRIPTION PRICING:
- Monthly rate: [MONTHLY RATE]
- Seasonal adjustments may apply
- Premium upgrades available
- Payment: [PAYMENT SCHEDULE]

SERVICE GUARANTEE:
- Fresh flower quality assured
- Professional design standards
- Reliable delivery service
- Customer satisfaction priority

TERMS:
- Minimum subscription period: [MINIMUM TERM]
- Cancellation notice: [NOTICE PERIOD]
- Vacation holds available
- Service modifications welcome

Enjoy fresh, beautiful flowers delivered regularly to brighten your space.`,
    },
  ],
}

export function getRandomTemplate(role: VendorRole): ContractTemplate {
  const templates = CONTRACT_TEMPLATES[role]
  const randomIndex = Math.floor(Math.random() * templates.length)
  return templates[randomIndex]
}

export function generateContractContent(
  role: VendorRole,
  clientName: string,
  eventDate: string,
  eventVenue: string,
  servicePackage: string,
): string {
  const template = getRandomTemplate(role)

  // Replace placeholders with actual data
  let content = template.content
    .replace(/\[CLIENT NAME\]/g, clientName || "[CLIENT NAME]")
    .replace(/\[EVENT DATE\]/g, eventDate ? new Date(eventDate).toLocaleDateString() : "[EVENT DATE]")
    .replace(/\[EVENT VENUE\]/g, eventVenue || "[EVENT VENUE]")
    .replace(/\[SERVICE PACKAGE\]/g, servicePackage || "[SERVICE PACKAGE]")

  // Role-specific replacements
  switch (role) {
    case "photographer":
      content = content
        .replace(/\[PHOTOGRAPHER NAME\]/g, "[YOUR BUSINESS NAME]")
        .replace(/\[PACKAGE HOURS\]/g, "6-8")
        .replace(/\[SESSION TYPE\]/g, "Wedding")
        .replace(/\[SESSION LENGTH\]/g, "2 hours")
        .replace(/\[SESSION LOCATION\]/g, eventVenue || "[LOCATION]")
        .replace(/\[SESSION DATE\]/g, eventDate ? new Date(eventDate).toLocaleDateString() : "[DATE]")
        .replace(/\[SESSION FEE\]/g, "$300")
        .replace(/\[START TIME\]/g, "10:00 AM")
        .replace(/\[END TIME\]/g, "11:00 PM")
        .replace(/\[PAYMENT METHODS\]/g, "Cash, Check, Credit Card")
      break

    case "caterer":
      content = content
        .replace(/\[CATERING COMPANY\]/g, "[YOUR CATERING BUSINESS]")
        .replace(/\[CLIENT COMPANY\]/g, clientName || "[CLIENT COMPANY]")
        .replace(/\[GUEST COUNT\]/g, "100")
        .replace(/\[SERVICE TIME\]/g, "6:00 PM - 11:00 PM")
        .replace(/\[MENU PACKAGE\]/g, servicePackage || "Premium")
        .replace(/\[PRICE PER PERSON\]/g, "$45")
        .replace(/\[SERVICE PERCENTAGE\]/g, "20")
        .replace(/\[GRATUITY PERCENTAGE\]/g, "18")
        .replace(/\[PACKAGE TYPE\]/g, "Full Service")
        .replace(/\[EVENT TIME\]/g, "12:00 PM - 4:00 PM")
        .replace(/\[EVENT LOCATION\]/g, eventVenue || "[VENUE]")
        .replace(/\[SETUP TIME\]/g, "2 hours before service")
        .replace(/\[SERVICE HOURS\]/g, "4 hours")
        .replace(/\[BASE PRICE\]/g, "$2,500")
        .replace(/\[ADDITIONAL COSTS\]/g, "As quoted")
        .replace(/\[PARTY TYPE\]/g, "Celebration")
        .replace(/\[PARTY TIME\]/g, "7:00 PM - 11:00 PM")
        .replace(/\[PARTY VENUE\]/g, eventVenue || "[VENUE]")
        .replace(/\[SERVICE STYLE\]/g, "Buffet")
        .replace(/\[SERVICE DURATION\]/g, "4 hours")
        .replace(/\[PACKAGE PRICE\]/g, "$1,800")
        .replace(/\[SERVICE FEE\]/g, "18%")
        .replace(/\[GRATUITY RANGE\]/g, "15-20%")
        .replace(/\[PAYMENT TERMS\]/g, "Day of event")
        .replace(/\[DEADLINE\]/g, "7 days prior")
      break

    case "florist":
      content = content
        .replace(/\[FLORIST NAME\]/g, "[YOUR FLORAL BUSINESS]")
        .replace(/\[COLOR SCHEME\]/g, "Blush and Gold")
        .replace(/\[CEREMONY VENUE\]/g, eventVenue || "[CEREMONY LOCATION]")
        .replace(/\[RECEPTION VENUE\]/g, eventVenue || "[RECEPTION LOCATION]")
        .replace(/\[BRIDESMAID COUNT\]/g, "4")
        .replace(/\[BOUTONNIERE COUNT\]/g, "6")
        .replace(/\[TABLE COUNT\]/g, "12")
        .replace(/\[PACKAGE TOTAL\]/g, "$1,200")
        .replace(/\[DELIVERY FEE\]/g, "$150")
        .replace(/\[EVENT TYPE\]/g, "Wedding Reception")
        .replace(/\[EVENT HOURS\]/g, "6 hours")
        .replace(/\[DELIVERY TIME\]/g, "8:00 AM")
        .replace(/\[SETUP TIME\]/g, "9:00 AM - 11:00 AM")
        .replace(/\[BREAKDOWN TIME\]/g, "Next morning")
        .replace(/\[DESIGN FEE\]/g, "$800")
        .replace(/\[ADDITIONAL COSTS\]/g, "As quoted")
        .replace(/\[TOTAL AMOUNT\]/g, "$950")
        .replace(/\[CHANGE DEADLINE\]/g, "14 days prior")
        .replace(/\[SUBSCRIPTION TYPE\]/g, "Weekly Fresh Arrangements")
        .replace(/\[DELIVERY FREQUENCY\]/g, "Weekly")
        .replace(/\[CONTRACT DURATION\]/g, "6 months")
        .replace(/\[DELIVERY ADDRESS\]/g, "[CLIENT ADDRESS]")
        .replace(/\[ARRANGEMENT SIZE\]/g, "Medium")
        .replace(/\[DESIGN STYLE\]/g, "Seasonal Mixed")
        .replace(/\[COLOR PREFERENCES\]/g, "Warm tones")
        .replace(/\[SPECIAL REQUESTS\]/g, "None")
        .replace(/\[DELIVERY DAY\]/g, "Monday")
        .replace(/\[DELIVERY WINDOW\]/g, "9:00 AM - 12:00 PM")
        .replace(/\[MONTHLY RATE\]/g, "$120")
        .replace(/\[PAYMENT SCHEDULE\]/g, "Monthly automatic")
        .replace(/\[MINIMUM TERM\]/g, "3 months")
        .replace(/\[NOTICE PERIOD\]/g, "30 days")
      break
  }

  return content
}

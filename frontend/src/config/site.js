export const SITE = {
  brand: "TEJ MHE",
  legalName: "TEJ SALES AND SERVICES",
  gstin: "27AQFPD9997C1ZI",
  tagline: "Material Handling Equipment — Rental, Sales & Services",
  contactPerson: "Santosh Disle",
  phonePrimary: "+91 9175425585",
  phonePrimaryHref: "tel:+919175425585",
  phoneAdditional: "+91 8975020036",
  phoneAdditionalHref: "tel:+918975020036",
  email: "tejsales.services@gmail.com",
  whatsappNumber: "919175425585",
  address:
    "First Floor, Plot No. 374, Shivganesh Building, Line No. 3, Survey No. 53/2, Netaji Nagar, Pimple Gurav (Datta Mandir Road), Pune – 411061, Maharashtra, India",
  addressShort: "Pimple Gurav, Pune – 411061, Maharashtra",
  mapQuery:
    "Shivganesh Building, Line No 3, Netaji Nagar, Pimple Gurav, Datta Mandir Road, Pune 411061 Maharashtra",
  siteUrl: "https://tejmhe-equipment--206yili6.preview.emergentagent.com",
  logoUrl:
    "https://customer-assets-wrfwihn1.emergentagent.net/job_tejmhe-equipment--206yili6/artifacts/67c28c720f5514f4_Symbol%202.0.png",
};

// Exact Google Maps location link shared by the client.
export const mapsDirections = "https://maps.app.goo.gl/7RKnZjDvbFMob1CF8";

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  SITE.mapQuery
)}&output=embed`;

export const waLink = (message) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const waGeneralMessage =
  "Hello TEJ MHE, I would like to know more about your material handling equipment rental and sales services.";

export const waGeneral = () => waLink(waGeneralMessage);

export function waRentalMessage(d) {
  const lines = [
    `Hello TEJ MHE, I am interested in renting ${d.equipment}${
      d.capacity ? ` (${d.capacity})` : ""
    }. Please share the available options and quotation.`,
    "",
    "— Rental Enquiry Details —",
    `Equipment Required: ${d.equipment}`,
    d.capacity ? `Required Capacity: ${d.capacity}` : null,
    d.duration ? `Rental Duration: ${d.duration}` : null,
    d.location ? `Delivery Location: ${d.location}` : null,
    `Customer Name: ${d.name}`,
    d.company ? `Company Name: ${d.company}` : null,
    `Mobile Number: ${d.mobile}`,
    d.email ? `Email Address: ${d.email}` : null,
    d.requirements ? `Additional Requirements: ${d.requirements}` : null,
  ].filter((l) => l !== null);
  return lines.join("\n");
}

export function waSaleMessage(d) {
  const lines = [
    `Hello TEJ MHE, I am interested in purchasing ${d.product}. Please share the product details and quotation.`,
    "",
    "— Purchase Enquiry Details —",
    `Product Required: ${d.product}`,
    d.quantity ? `Quantity: ${d.quantity}` : null,
    d.location ? `Location: ${d.location}` : null,
    `Customer Name: ${d.name}`,
    d.company ? `Company Name: ${d.company}` : null,
    `Contact Number: ${d.mobile}`,
    d.email ? `Email Address: ${d.email}` : null,
    d.requirements ? `Additional Requirements: ${d.requirements}` : null,
  ].filter((l) => l !== null);
  return lines.join("\n");
}

export function waContactMessage(d) {
  const lines = [
    "Hello TEJ MHE, I have an enquiry.",
    "",
    `Name: ${d.name}`,
    d.company ? `Company Name: ${d.company}` : null,
    `Mobile Number: ${d.mobile}`,
    d.email ? `Email Address: ${d.email}` : null,
    `Subject: ${d.subject}`,
    "",
    `Message: ${d.message}`,
  ].filter((l) => l !== null);
  return lines.join("\n");
}

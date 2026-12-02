export type Person = { name: string; post: string; phone: string };
export type Branch = { city: string; address: string; mapQuery: string; manager: Person; staff: Person[]; image: string; hours: string; phone: string; alternatePhone: string; rating: string };
export type Firm = { name: string; tagline: string; branches: Branch[] };

const staff = (city: string): Person[] => [
  { name: `Sales Executive (${city})`, post: "Senior Salesman", phone: "+91 99777 68488" },
  { name: `Sales Executive 2 (${city})`, post: "Salesman", phone: "+91 99777 68488" },
  { name: `Service Advisor (${city})`, post: "Service Advisor", phone: "+91 99777 68488" },
  { name: `Parts Incharge (${city})`, post: "Parts Counter", phone: "+91 99777 68488" },
];
const branch = (firm: string, city: string): Branch => ({
  city,
  address: `${firm}, Main Road, ${city}, Madhya Pradesh`,
  mapQuery: `${firm} ${city} Madhya Pradesh`,
  manager: { name: `Branch Manager, ${city}`, post: "Branch Manager", phone: "+91 99777 68488" },
  staff: staff(city),
  image: "", hours: "", phone: "", alternatePhone: "", rating: "",
});

export const firms: Firm[] = [
  { name: "Aryan Motors John Deere", tagline: "Authorised John Deere tractor dealership", branches: ["Punasa", "Khandwa", "Harsud", "Burhanpur"].map((c) => branch("Aryan Motors John Deere", c)) },
  { name: "Aryan Enterprises", tagline: "Farm inputs, parts and allied business", branches: ["Punasa", "Barwaha"].map((c) => branch("Aryan Enterprises", c)) },
  { name: "Aryan Machinery", tagline: "Farm machinery and implements", branches: ["Khandwa", "Punasa"].map((c) => branch("Aryan Machinery", c)) },
];

const motors = firms[0];
const branchDetails: Record<string, { address: string; hours: string; phone: string; alternatePhone: string; rating: string }> = {
  Khandwa: { address: "Khandwa Rd, Sanjay Nagar, Khandwa, Madhya Pradesh 450001", hours: "Monday–Sunday · 9:00 AM–8:00 PM", phone: "+91 88179 69140", alternatePhone: "+91 88394 86780", rating: "4.4 / 5 · 19 reviews" },
  Punasa: { address: "Sanawad Rd, near Kalsa Mata Mandir, Punasa, Madhya Pradesh 450114", hours: "Monday–Sunday · 9:00 AM–7:30 PM", phone: "+91 99777 68488", alternatePhone: "", rating: "4.0 / 5 · 4 reviews" },
  Harsud: { address: "Opposite St. Stephen Convent School, Chhnaera, Harsud, Madhya Pradesh 450116", hours: "Monday–Saturday · 9:00 AM–8:00 PM", phone: "", alternatePhone: "", rating: "" },
  Burhanpur: { address: "Near HK Steel, opposite Bharat Petroleum, Burhanpur, Madhya Pradesh 450331", hours: "", phone: "", alternatePhone: "", rating: "" },
};
if (motors) for (const branch of motors.branches) {
  const details = branchDetails[branch.city];
  if (details) Object.assign(branch, details, { mapQuery: `Aryan Motors ${details.address}` });
}

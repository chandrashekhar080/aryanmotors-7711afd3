export type Person = { name: string; post: string; phone: string };
export type Branch = { city: string; address: string; mapQuery: string; manager: Person; staff: Person[]; image: string };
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
  image: "",
});

export const firms: Firm[] = [
  { name: "Aryan Motors John Deere", tagline: "Authorised John Deere tractor dealership", branches: ["Punasa", "Khandwa", "Harsud", "Burhanpur"].map((c) => branch("Aryan Motors John Deere", c)) },
  { name: "Aryan Enterprises", tagline: "Farm inputs, parts and allied business", branches: ["Punasa", "Barwaha"].map((c) => branch("Aryan Enterprises", c)) },
  { name: "Aryan Machinery", tagline: "Farm machinery and implements", branches: ["Khandwa", "Punasa"].map((c) => branch("Aryan Machinery", c)) },
];

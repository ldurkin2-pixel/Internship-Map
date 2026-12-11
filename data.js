// Internship data for the map.
//
// Each employer below runs a real, recurring business internship program in
// (or next to) the listed city. Specific postings open and close each
// recruiting season, so always confirm on the employer's own careers site.
//
// "contact" is the official channel for applying. Large employers route all
// intern applications through their campus / early-careers recruiting team,
// so the careers portal is the correct point of contact. Where an employer
// publishes a direct campus email, it is listed.

const MAJORS = {
  FIN:   { label: "Finance",                    color: "#1d4ed8" },
  ACC:   { label: "Accounting",                 color: "#0f766e" },
  MKT:   { label: "Marketing",                  color: "#c2410c" },
  MGT:   { label: "Management & Consulting",    color: "#7c3aed" },
  SCM:   { label: "Supply Chain & Operations",  color: "#a16207" },
  BAIS:  { label: "Business Analytics & IS",    color: "#be185d" },
  HR:    { label: "Human Resources",            color: "#15803d" },
  SALES: { label: "Sales",                      color: "#b91c1c" },
};

const CITIES = {
  "New York, NY":       [40.7128, -74.0060],
  "Los Angeles, CA":    [34.0522, -118.2437],
  "Chicago, IL":        [41.8781, -87.6298],
  "Houston, TX":        [29.7604, -95.3698],
  "Phoenix, AZ":        [33.4484, -112.0740],
  "Philadelphia, PA":   [39.9526, -75.1652],
  "San Antonio, TX":    [29.4241, -98.4936],
  "San Diego, CA":      [32.7157, -117.1611],
  "Dallas, TX":         [32.7767, -96.7970],
  "San Francisco, CA":  [37.7749, -122.4194],
  "Austin, TX":         [30.2672, -97.7431],
  "Seattle, WA":        [47.6062, -122.3321],
  "Denver, CO":         [39.7392, -104.9903],
  "Boston, MA":         [42.3601, -71.0589],
  "Atlanta, GA":        [33.7490, -84.3880],
  "Minneapolis, MN":    [44.9778, -93.2650],
  "Charlotte, NC":      [35.2271, -80.8431],
  "Washington, DC":     [38.9072, -77.0369],
  "Detroit, MI":        [42.3314, -83.0458],
  "Nashville, TN":      [36.1627, -86.7816],
  "Portland, OR":       [45.5152, -122.6784],
  "Spokane, WA":        [47.6588, -117.4260],
};

const PORTAL = "Campus / early-careers recruiting team, through the careers portal";

const INTERNSHIPS = [
  // New York
  { city: "New York, NY", company: "Goldman Sachs", program: "Summer Analyst Program", majors: ["FIN", "BAIS"], url: "https://www.goldmansachs.com/careers/students", contact: PORTAL },
  { city: "New York, NY", company: "JPMorgan Chase", program: "Summer Analyst / Internship Programs", majors: ["FIN", "BAIS", "MGT"], url: "https://careers.jpmorgan.com/us/en/students/programs", contact: PORTAL },
  { city: "New York, NY", company: "Morgan Stanley", program: "Summer Analyst Program", majors: ["FIN", "BAIS"], url: "https://www.morganstanley.com/careers", contact: PORTAL },
  { city: "New York, NY", company: "PwC", program: "Assurance, Tax & Advisory Internships", majors: ["ACC", "MGT", "BAIS"], url: "https://www.pwc.com/us/en/careers.html", contact: PORTAL },
  { city: "New York, NY", company: "NBCUniversal", program: "Media & Business Internships", majors: ["MKT", "FIN", "HR"], url: "https://www.nbcunicareers.com", contact: PORTAL },

  // Los Angeles
  { city: "Los Angeles, CA", company: "The Walt Disney Company", program: "Professional Internships (Finance, Marketing, Strategy)", majors: ["MKT", "FIN", "MGT"], url: "https://jobs.disneycareers.com", contact: PORTAL },
  { city: "Los Angeles, CA", company: "Snap Inc.", program: "University Internships (Sales, Marketing, Analytics)", majors: ["MKT", "SALES", "BAIS"], url: "https://careers.snap.com", contact: PORTAL },
  { city: "Los Angeles, CA", company: "EY", program: "Assurance, Tax & Consulting Internships", majors: ["ACC", "MGT"], url: "https://www.ey.com/en_us/careers/students", contact: PORTAL },
  { city: "Los Angeles, CA", company: "Northrop Grumman", program: "Business Internships (Finance, Supply Chain, Contracts)", majors: ["FIN", "SCM", "HR"], url: "https://www.northropgrumman.com/careers", contact: PORTAL },

  // Chicago
  { city: "Chicago, IL", company: "McDonald's", program: "Corporate Internship Program", majors: ["MKT", "FIN", "BAIS", "HR"], url: "https://careers.mcdonalds.com", contact: PORTAL },
  { city: "Chicago, IL", company: "Kraft Heinz", program: "Summer Internships (Sales, Marketing, Finance, Supply Chain)", majors: ["MKT", "SALES", "FIN", "SCM"], url: "https://careers.kraftheinz.com", contact: PORTAL },
  { city: "Chicago, IL", company: "Northern Trust", program: "Summer Analyst Program", majors: ["FIN", "ACC", "BAIS"], url: "https://careers.northerntrust.com", contact: PORTAL },
  { city: "Chicago, IL", company: "Accenture", program: "Consulting & Strategy Internships", majors: ["MGT", "BAIS"], url: "https://www.accenture.com/us-en/careers", contact: PORTAL },
  { city: "Chicago, IL", company: "United Airlines", program: "Summer Internship Program", majors: ["SCM", "FIN", "BAIS", "HR"], url: "https://careers.united.com", contact: PORTAL },

  // Houston
  { city: "Houston, TX", company: "Chevron", program: "Business & Finance Internships", majors: ["FIN", "ACC", "SCM"], url: "https://careers.chevron.com", contact: PORTAL },
  { city: "Houston, TX", company: "ExxonMobil", program: "Business Internships", majors: ["FIN", "ACC", "SCM"], url: "https://jobs.exxonmobil.com", contact: PORTAL },
  { city: "Houston, TX", company: "Sysco", program: "Corporate & Sales Internships", majors: ["SALES", "SCM", "FIN", "MKT"], url: "https://careers.sysco.com", contact: PORTAL },
  { city: "Houston, TX", company: "Phillips 66", program: "Commercial, Finance & Accounting Internships", majors: ["FIN", "ACC", "SCM"], url: "https://www.phillips66.com/careers", contact: PORTAL },

  // Phoenix
  { city: "Phoenix, AZ", company: "American Express", program: "Summer Internship Program", majors: ["FIN", "MKT", "BAIS"], url: "https://www.americanexpress.com/en-us/careers/", contact: PORTAL },
  { city: "Phoenix, AZ", company: "Intel (Chandler)", program: "Finance & Supply Chain Internships", majors: ["FIN", "SCM", "BAIS"], url: "https://jobs.intel.com", contact: PORTAL },
  { city: "Phoenix, AZ", company: "Honeywell Aerospace", program: "Finance & Supply Chain Internships", majors: ["FIN", "SCM"], url: "https://careers.honeywell.com", contact: PORTAL },

  // Philadelphia
  { city: "Philadelphia, PA", company: "Comcast", program: "Summer Internship Program", majors: ["FIN", "MKT", "BAIS", "HR"], url: "https://jobs.comcast.com", contact: PORTAL },
  { city: "Philadelphia, PA", company: "Vanguard (Malvern)", program: "College Internship Program", majors: ["FIN", "BAIS", "HR"], url: "https://www.vanguardjobs.com", contact: PORTAL },
  { city: "Philadelphia, PA", company: "Aramark", program: "Corporate & Operations Internships", majors: ["SCM", "FIN", "HR", "MGT"], url: "https://careers.aramark.com", contact: PORTAL },

  // San Antonio
  { city: "San Antonio, TX", company: "USAA", program: "Summer Internship Program", majors: ["FIN", "BAIS", "ACC"], url: "", contact: PORTAL },
  { city: "San Antonio, TX", company: "Valero Energy", program: "Business Internships", majors: ["FIN", "ACC", "SCM"], url: "https://www.valero.com/careers", contact: PORTAL },
  { city: "San Antonio, TX", company: "H-E-B", program: "Corporate Internships", majors: ["MKT", "SCM", "FIN", "HR"], url: "https://careers.heb.com", contact: PORTAL },

  // San Diego
  { city: "San Diego, CA", company: "Qualcomm", program: "Finance & Business Internships", majors: ["FIN", "ACC", "BAIS"], url: "https://www.qualcomm.com/company/careers", contact: PORTAL },
  { city: "San Diego, CA", company: "Intuit", program: "Business, Marketing & Finance Internships", majors: ["MKT", "FIN", "BAIS"], url: "https://jobs.intuit.com", contact: PORTAL },
  { city: "San Diego, CA", company: "Petco", program: "Corporate Internships", majors: ["MKT", "SCM", "FIN"], url: "https://careers.petco.com", contact: PORTAL },

  // Dallas
  { city: "Dallas, TX", company: "Toyota North America (Plano)", program: "Corporate Internships", majors: ["FIN", "MKT", "SCM", "BAIS"], url: "https://careers.toyota.com", contact: PORTAL },
  { city: "Dallas, TX", company: "AT&T", program: "Summer Internships (Finance, Sales, Marketing)", majors: ["FIN", "SALES", "MKT", "BAIS"], url: "https://www.att.jobs", contact: PORTAL },
  { city: "Dallas, TX", company: "Southwest Airlines", program: "Internship Program", majors: ["MKT", "FIN", "HR", "SCM"], url: "https://careers.southwestair.com", contact: PORTAL },
  { city: "Dallas, TX", company: "Texas Instruments", program: "Finance & Supply Chain Internships", majors: ["FIN", "SCM", "SALES"], url: "https://careers.ti.com", contact: PORTAL },

  // San Francisco / Bay Area
  { city: "San Francisco, CA", company: "Salesforce", program: "Futureforce Internships", majors: ["SALES", "MKT", "BAIS", "FIN"], url: "https://careers.salesforce.com", contact: PORTAL },
  { city: "San Francisco, CA", company: "Wells Fargo", program: "Summer Internship / Analyst Programs", majors: ["FIN", "BAIS"], url: "https://www.wellsfargojobs.com", contact: PORTAL },
  { city: "San Francisco, CA", company: "Gap Inc.", program: "Corporate Internship Program", majors: ["MKT", "SCM", "FIN"], url: "https://www.gapinc.com/en-us/careers", contact: PORTAL },
  { city: "San Francisco, CA", company: "Visa", program: "University Internships", majors: ["FIN", "MKT", "BAIS"], url: "https://usa.visa.com/careers.html", contact: PORTAL },

  // Austin
  { city: "Austin, TX", company: "Dell Technologies", program: "Undergraduate Internships (Sales, Finance, Operations)", majors: ["SALES", "FIN", "SCM", "MKT"], url: "https://jobs.dell.com", contact: PORTAL },
  { city: "Austin, TX", company: "Whole Foods Market", program: "Corporate Internships", majors: ["MKT", "SCM", "FIN"], url: "https://careers.wholefoodsmarket.com", contact: PORTAL },
  { city: "Austin, TX", company: "Tesla (Gigafactory Texas)", program: "Business & Supply Chain Internships", majors: ["SCM", "FIN", "BAIS"], url: "https://www.tesla.com/careers", contact: PORTAL },

  // Seattle
  { city: "Seattle, WA", company: "Amazon", program: "Business, Finance & Operations Internships", majors: ["FIN", "SCM", "BAIS", "MKT"], url: "https://www.amazon.jobs", contact: PORTAL },
  { city: "Seattle, WA", company: "Microsoft (Redmond)", program: "Business, Finance & Marketing Internships", majors: ["FIN", "MKT", "SALES", "BAIS"], url: "https://careers.microsoft.com", contact: PORTAL },
  { city: "Seattle, WA", company: "Starbucks", program: "Corporate Internships", majors: ["MKT", "FIN", "SCM", "HR"], url: "https://careers.starbucks.com", contact: PORTAL },
  { city: "Seattle, WA", company: "Nordstrom", program: "Corporate Internships", majors: ["MKT", "FIN", "SCM"], url: "https://careers.nordstrom.com", contact: PORTAL },
  { city: "Seattle, WA", company: "Alaska Airlines", program: "Internship Program", majors: ["FIN", "MKT", "HR", "SCM"], url: "https://careers.alaskaair.com", contact: PORTAL },

  // Denver
  { city: "Denver, CO", company: "Western Union", program: "Internship Program", majors: ["FIN", "MKT", "BAIS"], url: "https://careers.westernunion.com", contact: PORTAL },
  { city: "Denver, CO", company: "DaVita", program: "Business Internships", majors: ["FIN", "MGT", "HR"], url: "https://careers.davita.com", contact: PORTAL },
  { city: "Denver, CO", company: "Newmont", program: "Corporate Internships", majors: ["FIN", "ACC", "SCM"], url: "https://www.newmont.com/careers", contact: PORTAL },

  // Boston
  { city: "Boston, MA", company: "Fidelity Investments", program: "Summer Internship Program", majors: ["FIN", "BAIS", "SALES"], url: "https://jobs.fidelity.com", contact: PORTAL },
  { city: "Boston, MA", company: "State Street", program: "Summer Internship Program", majors: ["FIN", "ACC", "BAIS"], url: "https://careers.statestreet.com", contact: PORTAL },
  { city: "Boston, MA", company: "Bain & Company", program: "Associate Consultant Internship", majors: ["MGT", "FIN"], url: "https://www.bain.com/careers", contact: PORTAL },
  { city: "Boston, MA", company: "Liberty Mutual", program: "Summer Internships", majors: ["FIN", "BAIS", "HR", "SALES"], url: "https://jobs.libertymutualgroup.com", contact: PORTAL },
  { city: "Boston, MA", company: "Wayfair", program: "Business Internships", majors: ["MKT", "SCM", "BAIS"], url: "https://www.wayfair.com/careers", contact: PORTAL },

  // Atlanta
  { city: "Atlanta, GA", company: "The Coca-Cola Company", program: "University Internships", majors: ["MKT", "FIN", "SCM"], url: "https://www.coca-colacompany.com/careers", contact: PORTAL },
  { city: "Atlanta, GA", company: "The Home Depot", program: "Corporate Internships", majors: ["FIN", "MKT", "SCM", "BAIS"], url: "https://careers.homedepot.com", contact: PORTAL },
  { city: "Atlanta, GA", company: "UPS", program: "Internship Program", majors: ["SCM", "FIN", "SALES"], url: "https://www.jobs-ups.com", contact: PORTAL },
  { city: "Atlanta, GA", company: "Delta Air Lines", program: "Corporate Internships", majors: ["FIN", "MKT", "SCM", "HR"], url: "", contact: PORTAL },

  // Minneapolis
  { city: "Minneapolis, MN", company: "Target", program: "HQ Internships (Merchandising, Finance, Marketing)", majors: ["MKT", "FIN", "SCM", "BAIS"], url: "https://corporate.target.com/careers", contact: PORTAL },
  { city: "Minneapolis, MN", company: "General Mills", program: "Summer Internships (Marketing, Finance, Sales)", majors: ["MKT", "FIN", "SALES", "SCM"], url: "https://careers.generalmills.com", contact: PORTAL },
  { city: "Minneapolis, MN", company: "U.S. Bank", program: "Summer Internship Program", majors: ["FIN", "BAIS", "HR"], url: "https://careers.usbank.com", contact: PORTAL },
  { city: "Minneapolis, MN", company: "Best Buy (Richfield)", program: "Corporate Internships", majors: ["MKT", "FIN", "SCM", "BAIS"], url: "https://jobs.bestbuy.com", contact: PORTAL },

  // Charlotte
  { city: "Charlotte, NC", company: "Bank of America", program: "Summer Analyst Programs", majors: ["FIN", "BAIS", "HR"], url: "https://campus.bankofamerica.com", contact: PORTAL },
  { city: "Charlotte, NC", company: "Truist", program: "Summer Internship Program", majors: ["FIN", "BAIS"], url: "https://careers.truist.com", contact: PORTAL },
  { city: "Charlotte, NC", company: "Lowe's (Mooresville)", program: "Corporate Internships", majors: ["MKT", "SCM", "FIN", "BAIS"], url: "https://talent.lowes.com", contact: PORTAL },
  { city: "Charlotte, NC", company: "Honeywell", program: "Finance & Supply Chain Internships", majors: ["FIN", "SCM", "HR"], url: "https://careers.honeywell.com", contact: PORTAL },

  // Washington, DC area
  { city: "Washington, DC", company: "Capital One (McLean)", program: "Business Analyst Internship", majors: ["BAIS", "FIN", "MGT"], url: "https://www.capitalonecareers.com", contact: PORTAL },
  { city: "Washington, DC", company: "Booz Allen Hamilton", program: "Summer Games / Consulting Internships", majors: ["MGT", "BAIS"], url: "https://careers.boozallen.com", contact: PORTAL },
  { city: "Washington, DC", company: "Marriott International (Bethesda)", program: "Corporate Internships", majors: ["FIN", "MKT", "HR"], url: "https://careers.marriott.com", contact: PORTAL },
  { city: "Washington, DC", company: "Freddie Mac (McLean)", program: "Summer Internship Program", majors: ["FIN", "ACC", "BAIS"], url: "https://careers.freddiemac.com", contact: PORTAL },

  // Detroit
  { city: "Detroit, MI", company: "Ford Motor Company (Dearborn)", program: "Finance, Marketing & Purchasing Internships", majors: ["FIN", "MKT", "SCM"], url: "https://careers.ford.com", contact: PORTAL },
  { city: "Detroit, MI", company: "General Motors", program: "Business Internships", majors: ["FIN", "SCM", "MKT", "HR"], url: "https://search-careers.gm.com", contact: PORTAL },
  { city: "Detroit, MI", company: "Rocket Companies", program: "Summer Internship Program", majors: ["FIN", "MKT", "SALES", "BAIS"], url: "", contact: PORTAL },

  // Nashville
  { city: "Nashville, TN", company: "HCA Healthcare", program: "Corporate Internships (Finance, HR, Analytics)", majors: ["FIN", "HR", "BAIS", "ACC"], url: "https://careers.hcahealthcare.com", contact: PORTAL },
  { city: "Nashville, TN", company: "Dollar General (Goodlettsville)", program: "Corporate Internships", majors: ["SCM", "FIN", "MKT"], url: "https://careers.dollargeneral.com", contact: PORTAL },
  { city: "Nashville, TN", company: "Asurion", program: "Summer Internships", majors: ["FIN", "MKT", "BAIS"], url: "", contact: PORTAL },

  // Portland
  { city: "Portland, OR", company: "Nike (Beaverton)", program: "Corporate Internships", majors: ["MKT", "FIN", "SCM", "BAIS"], url: "https://careers.nike.com", contact: PORTAL },
  { city: "Portland, OR", company: "Columbia Sportswear", program: "Corporate Internships", majors: ["MKT", "SCM", "FIN"], url: "", contact: PORTAL },
  { city: "Portland, OR", company: "Intel (Hillsboro)", program: "Finance & Supply Chain Internships", majors: ["FIN", "SCM"], url: "https://jobs.intel.com", contact: PORTAL },

  // Spokane (postings confirmed in 2026 searches; check for the next season)
  { city: "Spokane, WA", company: "Avista", program: "Accounting, Project Management & Enterprise Technology Internships", majors: ["ACC", "MGT", "BAIS"], url: "", contact: "Avista recruiting, through Avista's careers site; also posted on Handshake" },
  { city: "Spokane, WA", company: "STCU (Liberty Lake)", program: "Community Impact Intern; Software Developer Intern", majors: ["MKT", "BAIS"], url: "https://jobs.smartrecruiters.com/STCU1", contact: "STCU recruiting, through its SmartRecruiters job board" },
  { city: "Spokane, WA", company: "Numerica Credit Union (Spokane Valley)", program: "Community Impact & Communications, Accounting and HR Internships", majors: ["MKT", "ACC", "HR"], url: "", contact: "Numerica recruiting, through the careers page on numericacu.com" },
  { city: "Spokane, WA", company: "Eide Bailly", program: "Accounting Intern (Assurance or Tax)", majors: ["ACC"], url: "https://careers.eidebailly.com", contact: "Campus recruiting: campus@eidebailly.com" },
  { city: "Spokane, WA", company: "Baker Tilly", program: "Tax or Audit Internship", majors: ["ACC"], url: "", contact: PORTAL },
  { city: "Spokane, WA", company: "Wipfli", program: "Accounting Internship (Healthcare Audit)", majors: ["ACC"], url: "", contact: PORTAL },
  { city: "Spokane, WA", company: "Spokane Indians Baseball", program: "Seasonal Team Internships (Marketing, Promotions, Operations)", majors: ["MKT", "SALES", "SCM"], url: "", contact: "Spokane Indians front office, through the team's site on milb.com" },
];

// ---------------------------------------------------------------------------
// Pay estimates (added after user testing: a tester asked for pay so he could
// compare similar internships). Hourly, in US dollars.
//
// Spokane figures come from the employers' own 2026 postings. Other employers
// use a range for their type of firm, from the sources below. Actual pay
// varies by office, role and class year, so these are estimates only.
// ---------------------------------------------------------------------------
const PAY_TYPES = {
  bank:    { low: 50, high: 55, note: "Investment bank summer analysts: about $2,115/week reported (Superday 2026 guide), roughly $50–55/hr" },
  big4:    { low: 24, high: 35, note: "Big 4 audit/tax interns: about $24–35/hr (PayScale 2026; Unanswered.io)" },
  consult: { low: 30, high: 48, note: "Consulting interns: about $30–48/hr (Unanswered.io Big 4 comparison)" },
  corp:    { low: 15, high: 32, note: "Corporate business interns: about $15–32/hr; national average $23.35/hr (PayScale 2026; NACE 2026)" },
};

const PAY_BY_COMPANY = {
  "Goldman Sachs": "bank",
  "JPMorgan Chase": "bank",
  "Morgan Stanley": "bank",
  "PwC": "big4",
  "EY": "big4",
  "Accenture": "consult",
  "Bain & Company": "consult",
  "Booz Allen Hamilton": "consult",
  // Spokane: posted pay
  "Avista": { low: 19.51, high: null, note: "From $19.51/hr for first-year students (2026 posting)" },
  "Numerica Credit Union (Spokane Valley)": { low: 16.27, high: 24.40, note: "$16.27–24.40/hr (2026 posting)" },
  "Eide Bailly": { low: 21, high: 31, note: "$21–31/hr (Spokane posting)" },
  "Baker Tilly": { low: 25, high: null, note: "From $25/hr (Spokane posting)" },
  "Spokane Indians Baseball": { low: 18, high: 18, note: "$18/hr (2026 posting)" },
};

for (const item of INTERNSHIPS) {
  const p = PAY_BY_COMPANY[item.company] || "corp";
  const pay = typeof p === "string" ? PAY_TYPES[p] : p;
  item.pay = { ...pay, estimate: typeof p === "string" };
}

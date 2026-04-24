// data.js — CDFI Database
// Add new CDFIs to this array or use the in-app "Add CDFI" button

const CDFI_DATA = [
  {
    id: 1,
    name: "Accion Opportunity Fund",
    city: "San Jose", state: "CA",
    aum: 350000000,
    focus: ["Small Business", "BIPOC", "Women"],
    mission: "Provides loans and financial services to underserved entrepreneurs, with a focus on women and entrepreneurs of color across the United States.",
    lending: true, servicing: true, inHouse: true,
    website: "accionopportunityfund.org",
    contacts: [
      { name: "Luz Urrutia", title: "CEO", email: "lurrutia@accionopportunityfund.org", avatar: "LU", color: "#d6eaf8", textColor: "#1a5276" },
      { name: "Kyle Penland", title: "Chief Lending Officer", email: "kpenland@accionopportunityfund.org", avatar: "KP", color: "#d5f5e3", textColor: "#1e8449" }
    ]
  },
  {
    id: 2,
    name: "Opportunity Finance Network",
    city: "Philadelphia", state: "PA",
    aum: 280000000,
    focus: ["Small Business", "Housing", "BIPOC"],
    mission: "Leads the CDFI industry by harnessing the power of private capital for public good across the United States.",
    lending: false, servicing: true, inHouse: false,
    website: "ofn.org",
    contacts: [
      { name: "Harold Pettigrew", title: "President & CEO", email: "hpettigrew@ofn.org", avatar: "HP", color: "#fde8d8", textColor: "#935116" },
      { name: "Cynthia Levy", title: "Chief Operating Officer", email: "clevy@ofn.org", avatar: "CL", color: "#e8daef", textColor: "#76448a" }
    ]
  },
  {
    id: 3,
    name: "Local Initiatives Support Corp (LISC)",
    city: "New York", state: "NY",
    aum: 2500000000,
    focus: ["Housing", "Small Business", "Rural", "BIPOC"],
    mission: "Works with local leaders to forge resilient and inclusive communities — great places to live and work — across America.",
    lending: true, servicing: true, inHouse: true,
    website: "lisc.org",
    contacts: [
      { name: "Lisa Glover", title: "EVP Capital Strategies", email: "lglover@lisc.org", avatar: "LG", color: "#d5f5e3", textColor: "#1e8449" },
      { name: "Mark Barbour", title: "Chief Investment Officer", email: "mbarbour@lisc.org", avatar: "MB", color: "#d6eaf8", textColor: "#1a5276" }
    ]
  },
  {
    id: 4,
    name: "Enterprise Community Loan Fund",
    city: "Columbia", state: "MD",
    aum: 1200000000,
    focus: ["Housing", "BIPOC", "Rural"],
    mission: "Provides financing for affordable housing and economic development in underserved communities across the country.",
    lending: true, servicing: true, inHouse: true,
    website: "enterprisecommunity.org",
    contacts: [
      { name: "Lori Chatman", title: "President", email: "lchatman@enterprisecommunity.org", avatar: "LC", color: "#fdebd0", textColor: "#935116" }
    ]
  },
  {
    id: 5,
    name: "Nonprofit Finance Fund",
    city: "New York", state: "NY",
    aum: 450000000,
    focus: ["Education", "Small Business", "BIPOC"],
    mission: "Unlocks the potential of mission-driven organizations through financing, consulting, and advocacy.",
    lending: true, servicing: false, inHouse: true,
    website: "nff.org",
    contacts: [
      { name: "Antony Bugg-Levine", title: "CEO", email: "abugg@nff.org", avatar: "AB", color: "#e8daef", textColor: "#76448a" },
      { name: "Diana Pimentel", title: "Chief Lending Officer", email: "dpimentel@nff.org", avatar: "DP", color: "#d6eaf8", textColor: "#1a5276" }
    ]
  },
  {
    id: 6,
    name: "Self-Help Credit Union",
    city: "Durham", state: "NC",
    aum: 1800000000,
    focus: ["Small Business", "Women", "BIPOC", "Rural"],
    mission: "Creates and protects ownership and economic opportunity for underserved communities across the Southeast.",
    lending: true, servicing: true, inHouse: true,
    website: "self-help.org",
    contacts: [
      { name: "Martin Eakes", title: "CEO", email: "meakes@self-help.org", avatar: "ME", color: "#d5f5e3", textColor: "#196f3d" },
      { name: "Joanna Ain", title: "SVP Development", email: "jain@self-help.org", avatar: "JA", color: "#fdebd0", textColor: "#935116" }
    ]
  },
  {
    id: 7,
    name: "Clearinghouse CDFI",
    city: "Lake Forest", state: "CA",
    aum: 1600000000,
    focus: ["Housing", "Small Business", "BIPOC"],
    mission: "Provides loans to underserved communities in rural and urban areas throughout the Western United States.",
    lending: true, servicing: true, inHouse: true,
    website: "clearinghousecdfi.com",
    contacts: [
      { name: "Douglas Bystry", title: "President & CEO", email: "dbystry@clearinghousecdfi.com", avatar: "DB", color: "#d6eaf8", textColor: "#1a5276" }
    ]
  },
  {
    id: 8,
    name: "Low Income Investment Fund",
    city: "San Francisco", state: "CA",
    aum: 1900000000,
    focus: ["Housing", "Education", "BIPOC"],
    mission: "Provides capital and technical assistance for affordable housing, education, and economic development.",
    lending: true, servicing: true, inHouse: false,
    website: "liifund.org",
    contacts: [
      { name: "Nancy Andrews", title: "President & CEO", email: "nandrews@liifund.org", avatar: "NA", color: "#fde8d8", textColor: "#935116" },
      { name: "Dave Wood", title: "Chief Lending Officer", email: "dwood@liifund.org", avatar: "DW", color: "#d5f5e3", textColor: "#196f3d" }
    ]
  },
  {
    id: 9,
    name: "Lakota Funds",
    city: "Kyle", state: "SD",
    aum: 5200000,
    focus: ["Small Business", "BIPOC", "Rural", "Agriculture"],
    mission: "Empowers Native American communities on the Pine Ridge Reservation through economic development and financial services.",
    lending: true, servicing: false, inHouse: true,
    website: "lakotafunds.org",
    contacts: [
      { name: "Tawney Brunsch", title: "Executive Director", email: "tawney@lakotafunds.org", avatar: "TB", color: "#d5f5e3", textColor: "#196f3d" }
    ]
  },
  {
    id: 10,
    name: "Hope Credit Union",
    city: "Jackson", state: "MS",
    aum: 300000000,
    focus: ["Small Business", "Housing", "BIPOC", "Rural"],
    mission: "Strengthens communities, builds assets and improves lives in economically distressed areas of the Deep South.",
    lending: true, servicing: true, inHouse: true,
    website: "hopecu.org",
    contacts: [
      { name: "Bill Bynum", title: "CEO", email: "bbynum@hopecu.org", avatar: "BB", color: "#d6eaf8", textColor: "#1a5276" },
      { name: "Dominique Derbigny", title: "Chief Operating Officer", email: "dderbigny@hopecu.org", avatar: "DD", color: "#e8daef", textColor: "#76448a" }
    ]
  },
  {
    id: 11,
    name: "IFF (Illinois Facilities Fund)",
    city: "Chicago", state: "IL",
    aum: 280000000,
    focus: ["Education", "Housing", "BIPOC", "Small Business"],
    mission: "A nonprofit lender, real estate consultant, and developer that helps communities thrive by providing capital and services to nonprofits.",
    lending: true, servicing: true, inHouse: true,
    website: "iff.org",
    contacts: [
      { name: "Joe Neri", title: "CEO", email: "jneri@iff.org", avatar: "JN", color: "#d5f5e3", textColor: "#196f3d" },
      { name: "Paul Ostrowski", title: "Chief Lending Officer", email: "postrowski@iff.org", avatar: "PO", color: "#fdebd0", textColor: "#935116" }
    ]
  },
  {
    id: 12,
    name: "New Markets Support Company",
    city: "Chicago", state: "IL",
    aum: 95000000,
    focus: ["Small Business", "BIPOC", "Housing"],
    mission: "Provides financing and technical assistance to support economic development in underserved urban markets.",
    lending: true, servicing: false, inHouse: true,
    website: "nmsc.com",
    contacts: [
      { name: "Eric Price", title: "Executive Director", email: "eprice@nmsc.com", avatar: "EP", color: "#e8daef", textColor: "#76448a" }
    ]
  },
  {
    id: 13,
    name: "Rural Community Assistance Corp",
    city: "West Sacramento", state: "CA",
    aum: 180000000,
    focus: ["Rural", "Housing", "Agriculture", "BIPOC"],
    mission: "Provides financing and technical assistance to rural communities in the western United States.",
    lending: true, servicing: true, inHouse: false,
    website: "rcac.org",
    contacts: [
      { name: "Dave Benson", title: "CEO", email: "dbenson@rcac.org", avatar: "DB", color: "#d6eaf8", textColor: "#1a5276" },
      { name: "Maria Guerrero", title: "VP Lending", email: "mguerrero@rcac.org", avatar: "MG", color: "#fde8d8", textColor: "#935116" }
    ]
  },
  {
    id: 14,
    name: "Reinvestment Fund",
    city: "Philadelphia", state: "PA",
    aum: 2200000000,
    focus: ["Housing", "Small Business", "Education", "BIPOC"],
    mission: "Uses data and investment capital to improve the quality of life for people in low-income communities.",
    lending: true, servicing: true, inHouse: true,
    website: "reinvestment.com",
    contacts: [
      { name: "Donald Hinkle-Brown", title: "President & CEO", email: "dhinkle-brown@reinvestment.com", avatar: "DH", color: "#d5f5e3", textColor: "#196f3d" },
      { name: "Jill Hano", title: "Chief Lending Officer", email: "jhano@reinvestment.com", avatar: "JH", color: "#d6eaf8", textColor: "#1a5276" }
    ]
  },
  {
    id: 15,
    name: "Craft3",
    city: "Astoria", state: "OR",
    aum: 220000000,
    focus: ["Small Business", "Rural", "BIPOC"],
    mission: "A Pacific Northwest CDFI with a mission to strengthen economic and ecological vitality in Oregon and Washington.",
    lending: true, servicing: true, inHouse: true,
    website: "craft3.org",
    contacts: [
      { name: "Adam Zimmerman", title: "CEO", email: "azimmerman@craft3.org", avatar: "AZ", color: "#e8daef", textColor: "#76448a" }
    ]
  },
  {
    id: 16,
    name: "Grameen America",
    city: "New York", state: "NY",
    aum: 375000000,
    focus: ["Women", "BIPOC", "Small Business"],
    mission: "Dedicated to helping women living in poverty build small businesses to enable financial mobility and community investment.",
    lending: true, servicing: false, inHouse: true,
    website: "grameenamerica.org",
    contacts: [
      { name: "Andrea Jung", title: "President & CEO", email: "ajung@grameenamerica.org", avatar: "AJ", color: "#e8daef", textColor: "#76448a" },
      { name: "Mary McGuire", title: "Chief Lending Officer", email: "mmcguire@grameenamerica.org", avatar: "MM", color: "#d6eaf8", textColor: "#1a5276" }
    ]
  },
  {
    id: 17,
    name: "Mountainside Financial",
    city: "Billings", state: "MT",
    aum: 28000000,
    focus: ["Rural", "Small Business", "Agriculture", "Veterans"],
    mission: "Serving rural Montana businesses and farmers with flexible, patient financing solutions.",
    lending: true, servicing: true, inHouse: true,
    website: "mountainsidefinancial.org",
    contacts: [
      { name: "Sandra Koch", title: "Executive Director", email: "skoch@mountainsidefinancial.org", avatar: "SK", color: "#fde8d8", textColor: "#935116" }
    ]
  },
  {
    id: 18,
    name: "Leviticus 25:23 Alternative Fund",
    city: "Bronx", state: "NY",
    aum: 48000000,
    focus: ["Housing", "BIPOC", "Women"],
    mission: "A faith-based CDFI providing affordable housing financing and community development in the South Bronx.",
    lending: true, servicing: true, inHouse: false,
    website: "lev2523.org",
    contacts: [
      { name: "James Murphy", title: "Executive Director", email: "jmurphy@lev2523.org", avatar: "JM", color: "#d5f5e3", textColor: "#196f3d" }
    ]
  },
  {
    id: 19,
    name: "Gulf Coast Community Capital",
    city: "New Orleans", state: "LA",
    aum: 35000000,
    focus: ["Small Business", "BIPOC", "Women", "Housing"],
    mission: "Provides capital and resources for underserved entrepreneurs and communities across the Gulf Coast region.",
    lending: true, servicing: false, inHouse: true,
    website: "gulfcoastcapital.org",
    contacts: [
      { name: "Michael Hecht", title: "CEO", email: "mhecht@gulfcoastcapital.org", avatar: "MH", color: "#d6eaf8", textColor: "#1a5276" }
    ]
  },
  {
    id: 20,
    name: "Colorado Enterprise Fund",
    city: "Denver", state: "CO",
    aum: 75000000,
    focus: ["Small Business", "BIPOC", "Women"],
    mission: "Colorado's oldest and most experienced small business lender, providing loans and support when banks say no.",
    lending: true, servicing: true, inHouse: true,
    website: "coloradoenterprisefund.org",
    contacts: [
      { name: "Ceyl Prinster", title: "President & CEO", email: "cprinster@coloradoenterprisefund.org", avatar: "CP", color: "#e8daef", textColor: "#76448a" },
      { name: "Karen Lee", title: "VP Business Development", email: "klee@coloradoenterprisefund.org", avatar: "KL", color: "#fdebd0", textColor: "#935116" }
    ]
  },
  {
    id: 21,
    name: "Natural Capital Investment Fund",
    city: "Shepherdstown", state: "WV",
    aum: 42000000,
    focus: ["Rural", "Agriculture", "Small Business"],
    mission: "Invests in rural entrepreneurs and natural resource-based businesses in Appalachian communities.",
    lending: true, servicing: false, inHouse: true,
    website: "ncifund.org",
    contacts: [
      { name: "Marten Jenkins", title: "CEO", email: "mjenkins@ncifund.org", avatar: "MJ", color: "#d5f5e3", textColor: "#196f3d" }
    ]
  },
  {
    id: 22,
    name: "First Nations Oweesta Corp",
    city: "Rapid City", state: "SD",
    aum: 22000000,
    focus: ["BIPOC", "Rural", "Small Business", "Agriculture"],
    mission: "The only national CDFI intermediary dedicated exclusively to providing capital and services to Native CDFIs.",
    lending: false, servicing: true, inHouse: false,
    website: "oweesta.org",
    contacts: [
      { name: "Chrystel Cornelius", title: "Executive Director", email: "ccornelius@oweesta.org", avatar: "CC", color: "#fdebd0", textColor: "#935116" }
    ]
  },
  {
    id: 23,
    name: "Capital Impact Partners",
    city: "Arlington", state: "VA",
    aum: 1000000000,
    focus: ["Housing", "Education", "BIPOC"],
    mission: "Driving systemic change through mission-driven financing, collaborative impact, and knowledge sharing across the US.",
    lending: true, servicing: true, inHouse: true,
    website: "capitalimpact.org",
    contacts: [
      { name: "Ellis Carr", title: "President & CEO", email: "ecarr@capitalimpact.org", avatar: "EC", color: "#d6eaf8", textColor: "#1a5276" },
      { name: "Greg Dobbins", title: "Chief Lending Officer", email: "gdobbins@capitalimpact.org", avatar: "GD", color: "#d5f5e3", textColor: "#196f3d" }
    ]
  },
  {
    id: 24,
    name: "Southern Bancorp",
    city: "Arkadelphia", state: "AR",
    aum: 2200000000,
    focus: ["Rural", "Small Business", "Housing", "BIPOC"],
    mission: "Making all of rural Arkansas and the Mid-South financially stronger and more resilient communities.",
    lending: true, servicing: true, inHouse: true,
    website: "banksouthern.com",
    contacts: [
      { name: "Darrin Williams", title: "CEO", email: "dwilliams@banksouthern.com", avatar: "DW", color: "#d6eaf8", textColor: "#1a5276" }
    ]
  },
  {
    id: 25,
    name: "Community Reinvestment Fund USA",
    city: "Minneapolis", state: "MN",
    aum: 850000000,
    focus: ["Small Business", "Housing", "BIPOC", "Rural"],
    mission: "Empowering and connecting communities through the innovative financing and purchase of community development loans.",
    lending: false, servicing: true, inHouse: false,
    website: "crfusa.com",
    contacts: [
      { name: "Frank Altman", title: "President & CEO", email: "faltman@crfusa.com", avatar: "FA", color: "#fde8d8", textColor: "#935116" },
      { name: "Pete Olson", title: "Chief Capital Officer", email: "polson@crfusa.com", avatar: "PO", color: "#d5f5e3", textColor: "#196f3d" }
    ]
  }
];

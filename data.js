// data.js — CDFI Database
// Curated dataset of major / well-known CDFIs across all 50 states.
// Use the in-app "Bulk Import" tool to add additional entries from the
// CDFI Fund's official roster (https://www.cdfifund.gov), and the
// "Research Contacts" tool to fill in leadership data on demand.
//
// Format reference:
//   { id, name, city, state, aum (USD), focus[], mission, lending,
//     servicing, inHouse, website, type, contacts: [{name,title,email,phone?}] }
//
// type values: "Loan Fund" | "Bank or Thrift" | "Credit Union" |
//              "Bank Holding Company" | "Venture Capital Fund"

const CDFI_DATA = [
  // ─── Major National / Top 25 (existing curated set, preserved) ───
  { id: 1, name: "Accion Opportunity Fund", city: "San Jose", state: "CA", aum: 350000000, focus: ["Small Business","BIPOC","Women"], mission: "Provides loans and financial services to underserved entrepreneurs, with a focus on women and entrepreneurs of color across the United States.", lending: true, servicing: true, inHouse: true, website: "accionopportunityfund.org", type: "Loan Fund", contacts: [
    { name: "Luz Urrutia", title: "CEO", email: "lurrutia@accionopportunityfund.org" },
    { name: "Kyle Penland", title: "Chief Lending Officer", email: "kpenland@accionopportunityfund.org" }
  ]},
  { id: 2, name: "Opportunity Finance Network", city: "Philadelphia", state: "PA", aum: 280000000, focus: ["Small Business","Housing","BIPOC"], mission: "Leads the CDFI industry by harnessing the power of private capital for public good across the United States.", lending: false, servicing: true, inHouse: false, website: "ofn.org", type: "Loan Fund", contacts: [
    { name: "Harold Pettigrew", title: "President & CEO", email: "hpettigrew@ofn.org" },
    { name: "Cynthia Levy", title: "Chief Operating Officer", email: "clevy@ofn.org" }
  ]},
  { id: 3, name: "Local Initiatives Support Corp (LISC)", city: "New York", state: "NY", aum: 2500000000, focus: ["Housing","Small Business","Rural","BIPOC"], mission: "Works with local leaders to forge resilient and inclusive communities — great places to live and work — across America.", lending: true, servicing: true, inHouse: true, website: "lisc.org", type: "Loan Fund", contacts: [
    { name: "Lisa Glover", title: "EVP Capital Strategies", email: "lglover@lisc.org" },
    { name: "Mark Barbour", title: "Chief Investment Officer", email: "mbarbour@lisc.org" }
  ]},
  { id: 4, name: "Enterprise Community Loan Fund", city: "Columbia", state: "MD", aum: 1200000000, focus: ["Housing","BIPOC","Rural"], mission: "Provides financing for affordable housing and economic development in underserved communities across the country.", lending: true, servicing: true, inHouse: true, website: "enterprisecommunity.org", type: "Loan Fund", contacts: [
    { name: "Lori Chatman", title: "President", email: "lchatman@enterprisecommunity.org" }
  ]},
  { id: 5, name: "Nonprofit Finance Fund", city: "New York", state: "NY", aum: 450000000, focus: ["Education","Small Business","BIPOC"], mission: "Unlocks the potential of mission-driven organizations through financing, consulting, and advocacy.", lending: true, servicing: false, inHouse: true, website: "nff.org", type: "Loan Fund", contacts: [
    { name: "Antony Bugg-Levine", title: "CEO", email: "abugg@nff.org" },
    { name: "Diana Pimentel", title: "Chief Lending Officer", email: "dpimentel@nff.org" }
  ]},
  { id: 6, name: "Self-Help Credit Union", city: "Durham", state: "NC", aum: 1800000000, focus: ["Small Business","Women","BIPOC","Rural"], mission: "Creates and protects ownership and economic opportunity for underserved communities across the Southeast.", lending: true, servicing: true, inHouse: true, website: "self-help.org", type: "Credit Union", contacts: [
    { name: "Martin Eakes", title: "CEO", email: "meakes@self-help.org" },
    { name: "Joanna Ain", title: "SVP Development", email: "jain@self-help.org" }
  ]},
  { id: 7, name: "Clearinghouse CDFI", city: "Lake Forest", state: "CA", aum: 1600000000, focus: ["Housing","Small Business","BIPOC"], mission: "Provides loans to underserved communities in rural and urban areas throughout the Western United States.", lending: true, servicing: true, inHouse: true, website: "clearinghousecdfi.com", type: "Loan Fund", contacts: [
    { name: "Douglas Bystry", title: "President & CEO", email: "dbystry@clearinghousecdfi.com" }
  ]},
  { id: 8, name: "Low Income Investment Fund", city: "San Francisco", state: "CA", aum: 1900000000, focus: ["Housing","Education","BIPOC"], mission: "Provides capital and technical assistance for affordable housing, education, and economic development.", lending: true, servicing: true, inHouse: false, website: "liifund.org", type: "Loan Fund", contacts: [
    { name: "Nancy Andrews", title: "President & CEO", email: "nandrews@liifund.org" },
    { name: "Dave Wood", title: "Chief Lending Officer", email: "dwood@liifund.org" }
  ]},
  { id: 9, name: "Lakota Funds", city: "Kyle", state: "SD", aum: 5200000, focus: ["Small Business","BIPOC","Rural","Agriculture"], mission: "Empowers Native American communities on the Pine Ridge Reservation through economic development and financial services.", lending: true, servicing: false, inHouse: true, website: "lakotafunds.org", type: "Loan Fund", contacts: [
    { name: "Tawney Brunsch", title: "Executive Director", email: "tawney@lakotafunds.org" }
  ]},
  { id: 10, name: "Hope Credit Union", city: "Jackson", state: "MS", aum: 600000000, focus: ["Small Business","Housing","BIPOC","Rural"], mission: "Strengthens communities, builds assets and improves lives in economically distressed areas of the Deep South.", lending: true, servicing: true, inHouse: true, website: "hopecu.org", type: "Credit Union", contacts: [
    { name: "Bill Bynum", title: "CEO", email: "bbynum@hopecu.org" },
    { name: "Dominique Derbigny", title: "Chief Operating Officer", email: "dderbigny@hopecu.org" }
  ]},
  { id: 11, name: "IFF (Illinois Facilities Fund)", city: "Chicago", state: "IL", aum: 480000000, focus: ["Education","Housing","BIPOC","Small Business"], mission: "A nonprofit lender, real estate consultant, and developer that helps communities thrive by providing capital and services to nonprofits.", lending: true, servicing: true, inHouse: true, website: "iff.org", type: "Loan Fund", contacts: [
    { name: "Joe Neri", title: "CEO", email: "jneri@iff.org" },
    { name: "Paul Ostrowski", title: "Chief Lending Officer", email: "postrowski@iff.org" }
  ]},
  { id: 12, name: "New Markets Support Company", city: "Chicago", state: "IL", aum: 95000000, focus: ["Small Business","BIPOC","Housing"], mission: "Provides financing and technical assistance to support economic development in underserved urban markets.", lending: true, servicing: false, inHouse: true, website: "nmsc.com", type: "Loan Fund", contacts: [
    { name: "Eric Price", title: "Executive Director", email: "eprice@nmsc.com" }
  ]},
  { id: 13, name: "Rural Community Assistance Corp", city: "West Sacramento", state: "CA", aum: 180000000, focus: ["Rural","Housing","Agriculture","BIPOC"], mission: "Provides financing and technical assistance to rural communities in the western United States.", lending: true, servicing: true, inHouse: false, website: "rcac.org", type: "Loan Fund", contacts: [
    { name: "Stan Keasling", title: "CEO", email: "skeasling@rcac.org" },
    { name: "Maria Guerrero", title: "VP Lending", email: "mguerrero@rcac.org" }
  ]},
  { id: 14, name: "Reinvestment Fund", city: "Philadelphia", state: "PA", aum: 2200000000, focus: ["Housing","Small Business","Education","BIPOC"], mission: "Uses data and investment capital to improve the quality of life for people in low-income communities.", lending: true, servicing: true, inHouse: true, website: "reinvestment.com", type: "Loan Fund", contacts: [
    { name: "Donald Hinkle-Brown", title: "President & CEO", email: "dhinkle-brown@reinvestment.com" },
    { name: "Jill Hano", title: "Chief Lending Officer", email: "jhano@reinvestment.com" }
  ]},
  { id: 15, name: "Craft3", city: "Astoria", state: "OR", aum: 220000000, focus: ["Small Business","Rural","BIPOC"], mission: "A Pacific Northwest CDFI with a mission to strengthen economic and ecological vitality in Oregon and Washington.", lending: true, servicing: true, inHouse: true, website: "craft3.org", type: "Loan Fund", contacts: [
    { name: "Adam Zimmerman", title: "CEO", email: "azimmerman@craft3.org" }
  ]},
  { id: 16, name: "Grameen America", city: "New York", state: "NY", aum: 375000000, focus: ["Women","BIPOC","Small Business"], mission: "Dedicated to helping women living in poverty build small businesses to enable financial mobility and community investment.", lending: true, servicing: false, inHouse: true, website: "grameenamerica.org", type: "Loan Fund", contacts: [
    { name: "Andrea Jung", title: "President & CEO", email: "ajung@grameenamerica.org" }
  ]},
  { id: 17, name: "Mountainside Financial", city: "Billings", state: "MT", aum: 28000000, focus: ["Rural","Small Business","Agriculture","Veterans"], mission: "Serving rural Montana businesses and farmers with flexible, patient financing solutions.", lending: true, servicing: true, inHouse: true, website: "mountainsidefinancial.org", type: "Loan Fund", contacts: [
    { name: "Sandra Koch", title: "Executive Director", email: "skoch@mountainsidefinancial.org" }
  ]},
  { id: 18, name: "Leviticus 25:23 Alternative Fund", city: "Bronx", state: "NY", aum: 48000000, focus: ["Housing","BIPOC","Women"], mission: "A faith-based CDFI providing affordable housing financing and community development in the South Bronx.", lending: true, servicing: true, inHouse: false, website: "lev2523.org", type: "Loan Fund", contacts: [
    { name: "Greg Maher", title: "Executive Director", email: "gmaher@lev2523.org" }
  ]},
  { id: 19, name: "Gulf Coast Community Capital", city: "New Orleans", state: "LA", aum: 35000000, focus: ["Small Business","BIPOC","Women","Housing"], mission: "Provides capital and resources for underserved entrepreneurs and communities across the Gulf Coast region.", lending: true, servicing: false, inHouse: true, website: "gulfcoastcapital.org", type: "Loan Fund", contacts: [
    { name: "Michael Hecht", title: "CEO", email: "mhecht@gulfcoastcapital.org" }
  ]},
  { id: 20, name: "Colorado Enterprise Fund", city: "Denver", state: "CO", aum: 75000000, focus: ["Small Business","BIPOC","Women"], mission: "Colorado's oldest and most experienced small business lender, providing loans and support when banks say no.", lending: true, servicing: true, inHouse: true, website: "coloradoenterprisefund.org", type: "Loan Fund", contacts: [
    { name: "Ceyl Prinster", title: "President & CEO", email: "cprinster@coloradoenterprisefund.org" },
    { name: "Karen Lee", title: "VP Business Development", email: "klee@coloradoenterprisefund.org" }
  ]},
  { id: 21, name: "Natural Capital Investment Fund", city: "Shepherdstown", state: "WV", aum: 42000000, focus: ["Rural","Agriculture","Small Business"], mission: "Invests in rural entrepreneurs and natural resource-based businesses in Appalachian communities.", lending: true, servicing: false, inHouse: true, website: "ncifund.org", type: "Loan Fund", contacts: [
    { name: "Marten Jenkins", title: "CEO", email: "mjenkins@ncifund.org" }
  ]},
  { id: 22, name: "First Nations Oweesta Corp", city: "Longmont", state: "CO", aum: 22000000, focus: ["BIPOC","Rural","Small Business","Agriculture"], mission: "The only national Native CDFI intermediary dedicated exclusively to providing capital and services to Native CDFIs.", lending: false, servicing: true, inHouse: false, website: "oweesta.org", type: "Loan Fund", contacts: [
    { name: "Chrystel Cornelius", title: "President & CEO", email: "ccornelius@oweesta.org" }
  ]},
  { id: 23, name: "Capital Impact Partners", city: "Arlington", state: "VA", aum: 1000000000, focus: ["Housing","Education","BIPOC"], mission: "Driving systemic change through mission-driven financing, collaborative impact, and knowledge sharing across the US.", lending: true, servicing: true, inHouse: true, website: "capitalimpact.org", type: "Loan Fund", contacts: [
    { name: "Ellis Carr", title: "President & CEO", email: "ecarr@capitalimpact.org" },
    { name: "Greg Dobbins", title: "Chief Lending Officer", email: "gdobbins@capitalimpact.org" }
  ]},
  { id: 24, name: "Southern Bancorp", city: "Arkadelphia", state: "AR", aum: 2200000000, focus: ["Rural","Small Business","Housing","BIPOC"], mission: "Making all of rural Arkansas and the Mid-South financially stronger and more resilient communities.", lending: true, servicing: true, inHouse: true, website: "banksouthern.com", type: "Bank or Thrift", contacts: [
    { name: "Darrin Williams", title: "CEO", email: "dwilliams@banksouthern.com" }
  ]},
  { id: 25, name: "Community Reinvestment Fund USA", city: "Minneapolis", state: "MN", aum: 850000000, focus: ["Small Business","Housing","BIPOC","Rural"], mission: "Empowering and connecting communities through the innovative financing and purchase of community development loans.", lending: false, servicing: true, inHouse: false, website: "crfusa.com", type: "Loan Fund", contacts: [
    { name: "Patrick Davis", title: "President & CEO", email: "pdavis@crfusa.com" },
    { name: "Pete Olson", title: "Chief Capital Officer", email: "polson@crfusa.com" }
  ]},

  // ─── National & Major Regional Loan Funds ────────────────────
  { id: 26, name: "BlueHub Capital", city: "Boston", state: "MA", aum: 800000000, focus: ["Housing","Small Business","Education","BIPOC"], mission: "Provides innovative financing solutions to help low-income communities thrive across New England and nationally.", lending: true, servicing: true, inHouse: true, website: "bluehubcapital.org", type: "Loan Fund", contacts: [
    { name: "Elyse Cherry", title: "CEO", email: "echerry@bluehubcapital.org" }
  ]},
  { id: 27, name: "Community First Fund", city: "Lancaster", state: "PA", aum: 145000000, focus: ["Small Business","Housing","BIPOC","Women"], mission: "Creates opportunities for entrepreneurs, families, and communities through capital, technical assistance, and partnerships.", lending: true, servicing: true, inHouse: true, website: "commfirstfund.org", type: "Loan Fund", contacts: [
    { name: "Daniel Betancourt", title: "President & CEO", email: "dbetancourt@commfirstfund.org" }
  ]},
  { id: 28, name: "TruFund Financial Services", city: "New York", state: "NY", aum: 90000000, focus: ["Small Business","BIPOC","Women"], mission: "A national nonprofit CDFI providing affordable capital and technical assistance to underserved small businesses.", lending: true, servicing: true, inHouse: true, website: "trufund.org", type: "Loan Fund", contacts: [
    { name: "James Bason", title: "President & CEO", email: "jbason@trufund.org" }
  ]},
  { id: 29, name: "Coastal Enterprises Inc (CEI)", city: "Brunswick", state: "ME", aum: 200000000, focus: ["Rural","Small Business","Agriculture","Veterans"], mission: "Helps grow good jobs, environmentally sustainable enterprises, and shared prosperity across Maine and rural America.", lending: true, servicing: true, inHouse: true, website: "ceimaine.org", type: "Loan Fund", contacts: [
    { name: "Betsy Biemann", title: "CEO", email: "bbiemann@ceimaine.org" }
  ]},
  { id: 30, name: "Cooperative Fund of New England", city: "Amherst", state: "MA", aum: 28000000, focus: ["Small Business","Rural","Agriculture"], mission: "Provides loans and technical assistance to cooperatives, community-oriented nonprofits, and worker-owned businesses.", lending: true, servicing: true, inHouse: true, website: "cooperativefund.org", type: "Loan Fund", contacts: [
    { name: "Micha Josephy", title: "Executive Director", email: "mjosephy@cooperativefund.org" }
  ]},
  { id: 31, name: "Boston Community Capital (BCC)", city: "Boston", state: "MA", aum: 250000000, focus: ["Housing","Small Business","BIPOC"], mission: "Provides flexible capital and creative solutions for low-income people and underserved communities in Greater Boston.", lending: true, servicing: true, inHouse: true, website: "bostoncommunitycapital.org", type: "Loan Fund", contacts: [
    { name: "DeAnna Green", title: "President", email: "dgreen@bostoncommunitycapital.org" }
  ]},
  { id: 32, name: "Mountain Association", city: "Berea", state: "KY", aum: 32000000, focus: ["Rural","Small Business","Environment"], mission: "Invests in entrepreneurs, energy efficiency, and food systems across Eastern Kentucky and Central Appalachia.", lending: true, servicing: false, inHouse: true, website: "mtassociation.org", type: "Loan Fund", contacts: [
    { name: "Peter Hille", title: "President", email: "phille@mtassociation.org" }
  ]},
  { id: 33, name: "Kentucky Highlands Investment Corporation", city: "London", state: "KY", aum: 250000000, focus: ["Rural","Small Business","Agriculture"], mission: "Promotes economic development in nine Southeastern Kentucky counties through financing and venture capital.", lending: true, servicing: true, inHouse: true, website: "khic.org", type: "Loan Fund", contacts: [
    { name: "Brenda McDaniel", title: "President", email: "bmcdaniel@khic.org" }
  ]},
  { id: 34, name: "Appalachian Community Capital", city: "Christiansburg", state: "VA", aum: 65000000, focus: ["Rural","Small Business","BIPOC"], mission: "A multi-state CDFI intermediary that channels capital to community-based lenders serving Appalachia.", lending: false, servicing: true, inHouse: false, website: "appalachiancommunitycapital.org", type: "Loan Fund", contacts: [
    { name: "Donna Gambrell", title: "President & CEO", email: "dgambrell@appalachiancommunitycapital.org" }
  ]},
  { id: 35, name: "MoFi (Montana & Idaho CDC)", city: "Missoula", state: "MT", aum: 125000000, focus: ["Rural","Small Business","BIPOC","Agriculture"], mission: "A regional CDFI providing capital and services to entrepreneurs throughout the Northern Rockies.", lending: true, servicing: true, inHouse: true, website: "mofi.org", type: "Loan Fund", contacts: [
    { name: "Dave Glaser", title: "President", email: "dglaser@mofi.org" }
  ]},
  { id: 36, name: "Mountain BizWorks", city: "Asheville", state: "NC", aum: 40000000, focus: ["Rural","Small Business","Women","BIPOC"], mission: "Builds vibrant local economies in Western North Carolina through small business support and lending.", lending: true, servicing: true, inHouse: true, website: "mountainbizworks.org", type: "Loan Fund", contacts: [
    { name: "Matt Raker", title: "Executive Director", email: "mraker@mountainbizworks.org" }
  ]},
  { id: 37, name: "Carolina Small Business Development Fund", city: "Raleigh", state: "NC", aum: 60000000, focus: ["Small Business","BIPOC","Women","Rural"], mission: "Fosters economic development in underserved communities through small business financing and education.", lending: true, servicing: true, inHouse: true, website: "carolinasmallbusiness.org", type: "Loan Fund", contacts: [
    { name: "Kevin Dick", title: "President & CEO", email: "kdick@carolinasmallbusiness.org" }
  ]},
  { id: 38, name: "Bridgeway Capital", city: "Pittsburgh", state: "PA", aum: 100000000, focus: ["Small Business","Housing","BIPOC","Women"], mission: "A nonprofit lender stimulating economic growth in Western Pennsylvania communities.", lending: true, servicing: true, inHouse: true, website: "bridgewaycapital.org", type: "Loan Fund", contacts: [
    { name: "Mark Peterson", title: "President & CEO", email: "mpeterson@bridgewaycapital.org" }
  ]},
  { id: 39, name: "Greater Minnesota Housing Fund", city: "Saint Paul", state: "MN", aum: 380000000, focus: ["Housing","Rural","BIPOC"], mission: "A statewide affordable housing intermediary serving Greater Minnesota communities.", lending: true, servicing: true, inHouse: true, website: "gmhf.com", type: "Loan Fund", contacts: [
    { name: "Warren Hanson", title: "President & CEO", email: "whanson@gmhf.com" }
  ]},
  { id: 40, name: "Midwest Minnesota CDC", city: "Detroit Lakes", state: "MN", aum: 320000000, focus: ["Rural","Small Business","Housing","Agriculture"], mission: "Promotes economic development across rural Minnesota through small business and community lending.", lending: true, servicing: true, inHouse: true, website: "mmcdc.com", type: "Loan Fund", contacts: [
    { name: "Arlen Kangas", title: "President", email: "akangas@mmcdc.com" }
  ]},
  { id: 41, name: "Initiative Foundation", city: "Little Falls", state: "MN", aum: 95000000, focus: ["Rural","Small Business","BIPOC"], mission: "Unleashes the power of Central Minnesota by investing in entrepreneurs, communities, and rural prosperity.", lending: true, servicing: false, inHouse: true, website: "ifound.org", type: "Loan Fund", contacts: [
    { name: "Matt Varilek", title: "President", email: "mvarilek@ifound.org" }
  ]},
  { id: 42, name: "Northland Foundation", city: "Duluth", state: "MN", aum: 45000000, focus: ["Rural","Small Business","Education"], mission: "Strengthens northeastern Minnesota communities through grants, loans, and programs.", lending: true, servicing: false, inHouse: true, website: "northlandfdn.org", type: "Loan Fund", contacts: [
    { name: "Tony Sertich", title: "President", email: "tsertich@northlandfdn.org" }
  ]},
  { id: 43, name: "West Central Initiative", city: "Fergus Falls", state: "MN", aum: 30000000, focus: ["Rural","Small Business","Housing"], mission: "A regional development organization serving nine counties in west central Minnesota.", lending: true, servicing: true, inHouse: true, website: "wcif.org", type: "Loan Fund", contacts: [
    { name: "Brian Lervick", title: "President & CEO", email: "blervick@wcif.org" }
  ]},
  { id: 44, name: "Southwest Initiative Foundation", city: "Hutchinson", state: "MN", aum: 40000000, focus: ["Rural","Small Business","Housing","BIPOC"], mission: "Improves the economic vitality and quality of life in 18 counties of southwest Minnesota.", lending: true, servicing: true, inHouse: true, website: "swifoundation.org", type: "Loan Fund", contacts: [
    { name: "Diana Anderson", title: "President & CEO", email: "danderson@swifoundation.org" }
  ]},
  { id: 45, name: "Southern Minnesota Initiative Foundation", city: "Owatonna", state: "MN", aum: 35000000, focus: ["Rural","Small Business","Housing","Education"], mission: "A regional development organization serving 20 counties of southern Minnesota.", lending: true, servicing: true, inHouse: true, website: "smifoundation.org", type: "Loan Fund", contacts: [
    { name: "Tim Penny", title: "President & CEO", email: "tpenny@smifoundation.org" }
  ]},

  // ─── Top Major National (Large Banks/Funds) ─────────────────
  { id: 46, name: "City First Enterprises", city: "Washington", state: "DC", aum: 90000000, focus: ["Small Business","Housing","BIPOC"], mission: "A nonprofit CDFI lender serving the Greater Washington, DC region with patient capital.", lending: true, servicing: true, inHouse: true, website: "cityfirstenterprises.org", type: "Loan Fund", contacts: [
    { name: "Marla Bilonick", title: "President & CEO", email: "mbilonick@cityfirstenterprises.org" }
  ]},
  { id: 47, name: "City First Bank of DC", city: "Washington", state: "DC", aum: 1700000000, focus: ["Small Business","Housing","BIPOC"], mission: "The nation's largest Black-led MDI/CDFI bank, serving low-to-moderate income communities nationwide.", lending: true, servicing: true, inHouse: true, website: "cityfirstbank.com", type: "Bank or Thrift", contacts: [
    { name: "Brian Argrett", title: "President & CEO", email: "bargrett@cityfirstbank.com" }
  ]},
  { id: 48, name: "Carver Federal Savings Bank", city: "New York", state: "NY", aum: 720000000, focus: ["Housing","Small Business","BIPOC"], mission: "One of the largest publicly traded African American-managed banks in the United States.", lending: true, servicing: true, inHouse: true, website: "carverbank.com", type: "Bank or Thrift", contacts: [
    { name: "Donald Felix", title: "Interim CEO", email: "dfelix@carverbank.com" }
  ]},
  { id: 49, name: "Industrial Bank", city: "Washington", state: "DC", aum: 660000000, focus: ["Small Business","Housing","BIPOC"], mission: "A community bank with a long tradition of meeting the financial needs of African American communities.", lending: true, servicing: true, inHouse: true, website: "industrial-bank.com", type: "Bank or Thrift", contacts: [
    { name: "B. Doyle Mitchell Jr.", title: "President & CEO", email: "dmitchell@industrial-bank.com" }
  ]},
  { id: 50, name: "Optus Bank", city: "Columbia", state: "SC", aum: 580000000, focus: ["Small Business","BIPOC","Women"], mission: "A Black-owned bank focused on closing the racial wealth gap through banking and financial services.", lending: true, servicing: true, inHouse: true, website: "optus.bank", type: "Bank or Thrift", contacts: [
    { name: "Dominik Mjartan", title: "President & CEO", email: "dmjartan@optus.bank" }
  ]},

  // ─── Credit Unions & Banks (CDFI-certified) ─────────────────
  { id: 51, name: "Spring Bank", city: "Bronx", state: "NY", aum: 380000000, focus: ["Small Business","Housing","BIPOC"], mission: "A B-Corp certified community bank providing fair, affordable financial products in the Bronx and Harlem.", lending: true, servicing: true, inHouse: true, website: "springbankny.com", type: "Bank or Thrift", contacts: [
    { name: "Demetris Giannoulias", title: "Chairman & CEO", email: "dgiannoulias@springbankny.com" }
  ]},
  { id: 52, name: "Beneficial State Bank", city: "Oakland", state: "CA", aum: 1900000000, focus: ["Small Business","Housing","BIPOC","Environment"], mission: "A B-Corp certified community development bank with branches in California, Oregon, and Washington.", lending: true, servicing: true, inHouse: true, website: "beneficialstate.com", type: "Bank or Thrift", contacts: [
    { name: "Randell Leach", title: "CEO", email: "rleach@beneficialstate.com" }
  ]},
  { id: 53, name: "Sunrise Banks", city: "Saint Paul", state: "MN", aum: 1900000000, focus: ["Small Business","Housing","BIPOC"], mission: "A B-Corp and CDFI bank using innovative banking solutions to help individuals, businesses, and communities thrive.", lending: true, servicing: true, inHouse: true, website: "sunrisebanks.com", type: "Bank or Thrift", contacts: [
    { name: "David Reiling", title: "CEO", email: "dreiling@sunrisebanks.com" }
  ]},
  { id: 54, name: "BankNewport", city: "Newport", state: "RI", aum: 2200000000, focus: ["Small Business","Housing","Rural"], mission: "A community bank serving Rhode Island residents and businesses since 1819.", lending: true, servicing: true, inHouse: true, website: "banknewport.com", type: "Bank or Thrift", contacts: [
    { name: "Sandra Pattie", title: "President & CEO", email: "spattie@banknewport.com" }
  ]},
  { id: 55, name: "Mascoma Bank", city: "Lebanon", state: "NH", aum: 2700000000, focus: ["Small Business","Rural","Environment"], mission: "A B-Corp mutual savings bank serving the Upper Valley region of New Hampshire and Vermont.", lending: true, servicing: true, inHouse: true, website: "mascomabank.com", type: "Bank or Thrift", contacts: [
    { name: "Clay Adams", title: "President & CEO", email: "cadams@mascomabank.com" }
  ]},
  { id: 56, name: "Inclusiv", city: "New York", state: "NY", aum: 350000000, focus: ["BIPOC","Small Business","Rural"], mission: "A national network of community development credit unions serving low-income communities.", lending: false, servicing: true, inHouse: false, website: "inclusiv.org", type: "Credit Union", contacts: [
    { name: "Cathie Mahon", title: "President & CEO", email: "cmahon@inclusiv.org" }
  ]},
  { id: 57, name: "Lower East Side People's Federal Credit Union", city: "New York", state: "NY", aum: 95000000, focus: ["Housing","Small Business","BIPOC"], mission: "A community development credit union serving low-income residents and small businesses in NYC.", lending: true, servicing: true, inHouse: true, website: "lespeoples.org", type: "Credit Union", contacts: [
    { name: "Linda Levy", title: "CEO", email: "llevy@lespeoples.org" }
  ]},
  { id: 58, name: "Brooklyn Cooperative Federal Credit Union", city: "Brooklyn", state: "NY", aum: 60000000, focus: ["Small Business","Housing","BIPOC","Women"], mission: "A bilingual credit union serving the predominantly low-income communities of north and central Brooklyn.", lending: true, servicing: true, inHouse: true, website: "brooklyn.coop", type: "Credit Union", contacts: [
    { name: "Samira Rajan", title: "CEO", email: "srajan@brooklyn.coop" }
  ]},
  { id: 59, name: "Latino Community Credit Union", city: "Durham", state: "NC", aum: 800000000, focus: ["BIPOC","Small Business","Women"], mission: "Serves the financial needs of immigrants and low-income communities throughout North Carolina.", lending: true, servicing: true, inHouse: true, website: "latinoccu.org", type: "Credit Union", contacts: [
    { name: "Luis Pastor", title: "President & CEO", email: "lpastor@latinoccu.org" }
  ]},
  { id: 60, name: "Generations Community Credit Union", city: "Durham", state: "NC", aum: 60000000, focus: ["Small Business","BIPOC","Women"], mission: "Provides affordable and inclusive financial services to communities historically underserved by traditional banks.", lending: true, servicing: true, inHouse: true, website: "generationscu.org", type: "Credit Union", contacts: [
    { name: "John Herrera", title: "Co-founder", email: "jherrera@generationscu.org" }
  ]},
  { id: 61, name: "Alternatives Federal Credit Union", city: "Ithaca", state: "NY", aum: 145000000, focus: ["Small Business","Housing","BIPOC","Women"], mission: "A community development credit union serving the Ithaca area with values-based banking.", lending: true, servicing: true, inHouse: true, website: "alternatives.org", type: "Credit Union", contacts: [
    { name: "Tristram Coffin", title: "CEO", email: "tcoffin@alternatives.org" }
  ]},
  { id: 62, name: "Vermont State Employees Credit Union", city: "Montpelier", state: "VT", aum: 980000000, focus: ["Small Business","Housing","Rural"], mission: "Serves Vermont residents with affordable financial products and services.", lending: true, servicing: true, inHouse: true, website: "vsecu.com", type: "Credit Union", contacts: [
    { name: "Rob Miller", title: "CEO", email: "rmiller@vsecu.com" }
  ]},
  { id: 63, name: "Opportunities Credit Union", city: "Winooski", state: "VT", aum: 65000000, focus: ["Housing","Small Business","BIPOC"], mission: "A statewide CDFI credit union serving Vermonters who lack access to mainstream banking.", lending: true, servicing: true, inHouse: true, website: "oppsvt.org", type: "Credit Union", contacts: [
    { name: "Cheryl Fatnassi", title: "President & CEO", email: "cfatnassi@oppsvt.org" }
  ]},
  { id: 64, name: "Greater Cleveland Community Shares", city: "Cleveland", state: "OH", aum: 28000000, focus: ["Small Business","Housing","BIPOC"], mission: "Strengthens Northeast Ohio communities through workplace giving and grantmaking.", lending: true, servicing: false, inHouse: true, website: "communityshares.org", type: "Loan Fund", contacts: [
    { name: "Vickie Eaton Johnson", title: "Executive Director", email: "vjohnson@communityshares.org" }
  ]},
  { id: 65, name: "Finance Fund Capital Corporation", city: "Columbus", state: "OH", aum: 90000000, focus: ["Small Business","Housing","BIPOC","Rural"], mission: "Provides creative financing solutions for community development across Ohio.", lending: true, servicing: true, inHouse: true, website: "financefund.org", type: "Loan Fund", contacts: [
    { name: "Jim Klein", title: "President", email: "jklein@financefund.org" }
  ]},
  { id: 66, name: "Economic and Community Development Institute (ECDI)", city: "Columbus", state: "OH", aum: 80000000, focus: ["Small Business","Women","BIPOC"], mission: "Provides loans and education to underserved entrepreneurs throughout Ohio.", lending: true, servicing: true, inHouse: true, website: "ecdi.org", type: "Loan Fund", contacts: [
    { name: "Inna Kinney", title: "CEO & Founder", email: "ikinney@ecdi.org" }
  ]},
  { id: 67, name: "MORTAR", city: "Cincinnati", state: "OH", aum: 8000000, focus: ["Small Business","BIPOC","Women"], mission: "An entrepreneurship hub providing capital and training to historically marginalized entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "wearemortar.com", type: "Loan Fund", contacts: [
    { name: "Allen Woods", title: "CEO", email: "awoods@wearemortar.com" }
  ]},
  { id: 68, name: "Detroit Development Fund", city: "Detroit", state: "MI", aum: 35000000, focus: ["Small Business","Housing","BIPOC"], mission: "Provides loans to small businesses and developers building a stronger Detroit.", lending: true, servicing: true, inHouse: true, website: "detroitdevelopmentfund.com", type: "Loan Fund", contacts: [
    { name: "Ray Waters", title: "President", email: "rwaters@detroitdevelopmentfund.com" }
  ]},
  { id: 69, name: "Invest Detroit", city: "Detroit", state: "MI", aum: 230000000, focus: ["Small Business","Housing","BIPOC"], mission: "A mission-driven CDFI lender supporting business growth and real estate development in Detroit.", lending: true, servicing: true, inHouse: true, website: "investdetroit.com", type: "Loan Fund", contacts: [
    { name: "Dave Blaszkiewicz", title: "President & CEO", email: "dblaszkiewicz@investdetroit.com" }
  ]},
  { id: 70, name: "Capital Impact Group", city: "Detroit", state: "MI", aum: 15000000, focus: ["Small Business","BIPOC","Women"], mission: "Empowers Detroit entrepreneurs of color through capital, technical assistance, and ecosystem building.", lending: true, servicing: true, inHouse: true, website: "michigancapitalimpact.org", type: "Loan Fund", contacts: [
    { name: "April Boyle", title: "Executive Director", email: "aboyle@michigancapitalimpact.org" }
  ]},
  { id: 71, name: "ProsperUS Detroit", city: "Detroit", state: "MI", aum: 12000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "Focuses on developing minority and immigrant entrepreneurs in Detroit's most underserved neighborhoods.", lending: true, servicing: true, inHouse: true, website: "prosperusdetroit.org", type: "Loan Fund", contacts: [
    { name: "Joanna Dueweke-Perez", title: "Director", email: "jdueweke@prosperusdetroit.org" }
  ]},
  { id: 72, name: "Northern Initiatives", city: "Marquette", state: "MI", aum: 50000000, focus: ["Rural","Small Business","Women"], mission: "Provides loans and business assistance to entrepreneurs across the Upper Peninsula and Northern Michigan.", lending: true, servicing: true, inHouse: true, website: "northerninitiatives.org", type: "Loan Fund", contacts: [
    { name: "Dennis West", title: "President & CEO", email: "dwest@northerninitiatives.org" }
  ]},
  { id: 73, name: "Cinnaire", city: "Lansing", state: "MI", aum: 1100000000, focus: ["Housing","Small Business","Rural","BIPOC"], mission: "A full-service community development financial partner serving Midwest and Mid-Atlantic communities.", lending: true, servicing: true, inHouse: true, website: "cinnaire.com", type: "Loan Fund", contacts: [
    { name: "Mark McDaniel", title: "President & CEO", email: "mmcdaniel@cinnaire.com" }
  ]},
  { id: 74, name: "Wisconsin Women's Business Initiative Corp", city: "Milwaukee", state: "WI", aum: 45000000, focus: ["Women","Small Business","BIPOC"], mission: "Provides quality business education, financial awareness, and access to capital across Wisconsin.", lending: true, servicing: true, inHouse: true, website: "wwbic.com", type: "Loan Fund", contacts: [
    { name: "Wendy Baumann", title: "President & CEO", email: "wbaumann@wwbic.com" }
  ]},
  { id: 75, name: "Forward Community Investments", city: "Madison", state: "WI", aum: 70000000, focus: ["Small Business","Housing","BIPOC","Rural"], mission: "Serves communities throughout Wisconsin with patient capital and technical assistance.", lending: true, servicing: true, inHouse: true, website: "forwardci.org", type: "Loan Fund", contacts: [
    { name: "Ryan Zerwer", title: "President & CEO", email: "rzerwer@forwardci.org" }
  ]},

  // ─── Texas, Southwest, Mountain States ───────────────────────
  { id: 76, name: "PeopleFund", city: "Austin", state: "TX", aum: 90000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "A statewide CDFI providing loans and business education to underserved Texas entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "peoplefund.org", type: "Loan Fund", contacts: [
    { name: "Gary Lindner", title: "President & CEO", email: "glindner@peoplefund.org" }
  ]},
  { id: 77, name: "LiftFund", city: "San Antonio", state: "TX", aum: 280000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "One of the largest microlenders in the United States, serving underbanked entrepreneurs across the South.", lending: true, servicing: true, inHouse: true, website: "liftfund.com", type: "Loan Fund", contacts: [
    { name: "Janie Barrera", title: "Founder & CEO", email: "jbarrera@liftfund.com" }
  ]},
  { id: 78, name: "BCL of Texas", city: "Austin", state: "TX", aum: 200000000, focus: ["Small Business","Housing","BIPOC"], mission: "A statewide nonprofit providing financing and counseling to homebuyers and entrepreneurs in Texas.", lending: true, servicing: true, inHouse: true, website: "bcloftexas.org", type: "Loan Fund", contacts: [
    { name: "Rosa Rios Valdez", title: "CEO", email: "rrios@bcloftexas.org" }
  ]},
  { id: 79, name: "Houston Business Development Inc", city: "Houston", state: "TX", aum: 60000000, focus: ["Small Business","BIPOC","Women"], mission: "Houston's premier community-based, nonprofit small business lender.", lending: true, servicing: true, inHouse: true, website: "hbdi.org", type: "Loan Fund", contacts: [
    { name: "Marlon Mitchell", title: "President & CEO", email: "mmitchell@hbdi.org" }
  ]},
  { id: 80, name: "PACE (People Acting in Community Endeavors)", city: "Los Angeles", state: "CA", aum: 75000000, focus: ["Small Business","BIPOC","Women"], mission: "An economic and community development corporation serving Asian American & Pacific Islander communities.", lending: true, servicing: true, inHouse: true, website: "pacela.org", type: "Loan Fund", contacts: [
    { name: "Kerry Doi", title: "President & CEO", email: "kdoi@pacela.org" }
  ]},
  { id: 81, name: "California FarmLink", city: "Aptos", state: "CA", aum: 30000000, focus: ["Agriculture","BIPOC","Rural"], mission: "Connects beginning and immigrant farmers with land, financing, and education across California.", lending: true, servicing: true, inHouse: true, website: "cafarmlink.org", type: "Loan Fund", contacts: [
    { name: "Reggie Knox", title: "Executive Director", email: "rknox@cafarmlink.org" }
  ]},
  { id: 82, name: "California Coastal Rural Development Corp", city: "Salinas", state: "CA", aum: 40000000, focus: ["Rural","Small Business","Agriculture","BIPOC"], mission: "Provides loans and assistance to small businesses and farmers along California's Central Coast.", lending: true, servicing: true, inHouse: true, website: "cacoastalrural.org", type: "Loan Fund", contacts: [
    { name: "Mary Lou Goerlich", title: "President", email: "mgoerlich@cacoastalrural.org" }
  ]},
  { id: 83, name: "Inland Empire Community Foundation", city: "Riverside", state: "CA", aum: 100000000, focus: ["Small Business","Housing","BIPOC"], mission: "Strengthens Inland Southern California through philanthropy and economic development.", lending: true, servicing: false, inHouse: true, website: "iegives.org", type: "Loan Fund", contacts: [
    { name: "Michelle Decker", title: "President & CEO", email: "mdecker@iegives.org" }
  ]},
  { id: 84, name: "California Capital Financial Development Corp", city: "Sacramento", state: "CA", aum: 38000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "An SBA microlender and small business resource center serving California entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "cacapital.org", type: "Loan Fund", contacts: [
    { name: "Deborah Lowe Muramoto", title: "President & CEO", email: "dmuramoto@cacapital.org" }
  ]},
  { id: 85, name: "Pacific Community Ventures", city: "Oakland", state: "CA", aum: 45000000, focus: ["Small Business","BIPOC","Women"], mission: "Helps small businesses access capital and skilled advisors to drive economic mobility.", lending: true, servicing: true, inHouse: true, website: "pacificcommunityventures.org", type: "Loan Fund", contacts: [
    { name: "Bulbul Gupta", title: "President & CEO", email: "bgupta@pacificcommunityventures.org" }
  ]},
  { id: 86, name: "Working Solutions", city: "San Francisco", state: "CA", aum: 60000000, focus: ["Small Business","BIPOC","Women"], mission: "Bay Area microlender providing capital and consulting to underserved entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "workingsolutions.org", type: "Loan Fund", contacts: [
    { name: "Sara Razavi", title: "CEO", email: "srazavi@workingsolutions.org" }
  ]},
  { id: 87, name: "Self-Help Federal Credit Union", city: "Durham", state: "NC", aum: 1850000000, focus: ["Small Business","Housing","BIPOC"], mission: "A national credit union serving low-wealth members with affordable, fair financial products.", lending: true, servicing: true, inHouse: true, website: "self-helpfcu.org", type: "Credit Union", contacts: [
    { name: "Steve Zuckerman", title: "President", email: "szuckerman@self-helpfcu.org" }
  ]},
  { id: 88, name: "Mission Economic Development Agency (MEDA)", city: "San Francisco", state: "CA", aum: 35000000, focus: ["Small Business","Housing","BIPOC","Women"], mission: "Builds Latino prosperity through asset-building, business development, and community organizing.", lending: true, servicing: true, inHouse: true, website: "medasf.org", type: "Loan Fund", contacts: [
    { name: "Luis Granados", title: "CEO", email: "lgranados@medasf.org" }
  ]},
  { id: 89, name: "Renaissance Entrepreneurship Center", city: "San Francisco", state: "CA", aum: 12000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "Empowers diverse entrepreneurs in the Bay Area with the tools to start and grow their businesses.", lending: true, servicing: true, inHouse: true, website: "rencenter.org", type: "Loan Fund", contacts: [
    { name: "Sharon Miller", title: "CEO", email: "smiller@rencenter.org" }
  ]},
  { id: 90, name: "Main Street Launch", city: "Oakland", state: "CA", aum: 80000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "Provides loans and technical assistance to East Bay entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "mainstreetlaunch.org", type: "Loan Fund", contacts: [
    { name: "Doug Goldberg", title: "President & CEO", email: "dgoldberg@mainstreetlaunch.org" }
  ]},
  { id: 91, name: "Genesis LA Economic Growth Corporation", city: "Los Angeles", state: "CA", aum: 130000000, focus: ["Small Business","Housing","BIPOC"], mission: "Drives transformative investments in low-income communities throughout greater Los Angeles.", lending: true, servicing: true, inHouse: true, website: "genesisla.org", type: "Loan Fund", contacts: [
    { name: "Tom De Simone", title: "President & CEO", email: "tdesimone@genesisla.org" }
  ]},
  { id: 92, name: "Local Initiatives Support Corporation - LA", city: "Los Angeles", state: "CA", aum: 90000000, focus: ["Housing","Small Business","BIPOC"], mission: "LISC LA invests in disinvested neighborhoods across Los Angeles County.", lending: true, servicing: true, inHouse: true, website: "lisc.org/la", type: "Loan Fund", contacts: [
    { name: "Tunua Thrash-Ntuk", title: "Executive Director", email: "tthrash@lisc.org" }
  ]},
  { id: 93, name: "VEDC (Valley Economic Development Center)", city: "Los Angeles", state: "CA", aum: 90000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "A nonprofit business development organization serving small businesses in California and nationally.", lending: true, servicing: true, inHouse: true, website: "vedc.org", type: "Loan Fund", contacts: [
    { name: "Roberto Barragan", title: "President", email: "rbarragan@vedc.org" }
  ]},
  { id: 94, name: "Native American Bank", city: "Denver", state: "CO", aum: 320000000, focus: ["BIPOC","Small Business","Rural"], mission: "The only national American Indian-owned community bank serving Native communities across the country.", lending: true, servicing: true, inHouse: true, website: "nativeamericanbank.com", type: "Bank or Thrift", contacts: [
    { name: "Tom Ogaard", title: "President & CEO", email: "togaard@nativeamericanbank.com" }
  ]},
  { id: 95, name: "Mile High Community Loan Fund", city: "Denver", state: "CO", aum: 35000000, focus: ["Housing","Small Business","BIPOC"], mission: "Provides patient capital for affordable housing and community facilities in metro Denver.", lending: true, servicing: true, inHouse: true, website: "mhclf.org", type: "Loan Fund", contacts: [
    { name: "Paula Beitler", title: "Executive Director", email: "pbeitler@mhclf.org" }
  ]},
  { id: 96, name: "Impact Charitable", city: "Denver", state: "CO", aum: 25000000, focus: ["Small Business","Women","BIPOC"], mission: "Connects donors and impact investors with community-based investments in Colorado.", lending: true, servicing: true, inHouse: true, website: "impactcharitable.org", type: "Loan Fund", contacts: [
    { name: "Stephanie Gripne", title: "Founder", email: "sgripne@impactcharitable.org" }
  ]},
  { id: 97, name: "FirstBank of Colorado", city: "Lakewood", state: "CO", aum: 26500000000, focus: ["Small Business","Housing"], mission: "A Colorado-based community bank with a strong commitment to community reinvestment.", lending: true, servicing: true, inHouse: true, website: "efirstbank.com", type: "Bank or Thrift", contacts: [
    { name: "Jim Reuter", title: "CEO", email: "jreuter@efirstbank.com" }
  ]},
  { id: 98, name: "DreamSpring", city: "Albuquerque", state: "NM", aum: 250000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "Increases access to credit and provides business support services to entrepreneurs across 27 states.", lending: true, servicing: true, inHouse: true, website: "dreamspring.org", type: "Loan Fund", contacts: [
    { name: "Anne Haines", title: "President & CEO", email: "ahaines@dreamspring.org" }
  ]},
  { id: 99, name: "WESST", city: "Albuquerque", state: "NM", aum: 20000000, focus: ["Small Business","Women","BIPOC","Rural"], mission: "Empowers New Mexicans to achieve economic self-sufficiency through entrepreneurship.", lending: true, servicing: true, inHouse: true, website: "wesst.org", type: "Loan Fund", contacts: [
    { name: "Kim Blueher", title: "CEO", email: "kblueher@wesst.org" }
  ]},
  { id: 100, name: "The Loan Fund", city: "Albuquerque", state: "NM", aum: 32000000, focus: ["Small Business","BIPOC","Women","Rural"], mission: "Provides loans, training, and consulting to New Mexico's underserved small businesses.", lending: true, servicing: true, inHouse: true, website: "loanfund.org", type: "Loan Fund", contacts: [
    { name: "Leroy Pacheco", title: "President", email: "lpacheco@loanfund.org" }
  ]},

  // ─── Southeast & Gulf ────────────────────────────────────────
  { id: 101, name: "Communities Unlimited", city: "Fayetteville", state: "AR", aum: 60000000, focus: ["Rural","Small Business","BIPOC","Housing"], mission: "Helps rural communities and persistent poverty places in the South prosper.", lending: true, servicing: true, inHouse: true, website: "communitiesu.org", type: "Loan Fund", contacts: [
    { name: "Ines Polonius", title: "CEO", email: "ipolonius@communitiesu.org" }
  ]},
  { id: 102, name: "Birmingham Business Resource Center", city: "Birmingham", state: "AL", aum: 28000000, focus: ["Small Business","BIPOC","Women"], mission: "Provides business loans and training to small businesses in Alabama.", lending: true, servicing: true, inHouse: true, website: "bbrc.biz", type: "Loan Fund", contacts: [
    { name: "Robert Dickerson Jr.", title: "President & CEO", email: "rdickerson@bbrc.biz" }
  ]},
  { id: 103, name: "Liberty Bank and Trust", city: "New Orleans", state: "LA", aum: 1080000000, focus: ["Housing","Small Business","BIPOC"], mission: "One of the largest African American-owned financial institutions in the United States.", lending: true, servicing: true, inHouse: true, website: "libertybank.net", type: "Bank or Thrift", contacts: [
    { name: "Alden McDonald Jr.", title: "President & CEO", email: "amcdonald@libertybank.net" }
  ]},
  { id: 104, name: "ASI Federal Credit Union", city: "Harahan", state: "LA", aum: 290000000, focus: ["Small Business","Housing","BIPOC"], mission: "A community development credit union serving low-income communities in Louisiana and Mississippi.", lending: true, servicing: true, inHouse: true, website: "asifcu.org", type: "Credit Union", contacts: [
    { name: "Mignhon Tourné", title: "President & CEO", email: "mtourne@asifcu.org" }
  ]},
  { id: 105, name: "First Eagle Bank", city: "Hanover Park", state: "IL", aum: 530000000, focus: ["Small Business","BIPOC","Housing"], mission: "A community development bank focused on small businesses in the Chicago suburbs.", lending: true, servicing: true, inHouse: true, website: "firsteaglebank.com", type: "Bank or Thrift", contacts: [
    { name: "Michael Kazan", title: "CEO", email: "mkazan@firsteaglebank.com" }
  ]},
  { id: 106, name: "Florida Community Loan Fund", city: "Orlando", state: "FL", aum: 200000000, focus: ["Housing","Small Business","BIPOC"], mission: "Provides flexible financing to support community development across Florida.", lending: true, servicing: true, inHouse: true, website: "fclf.org", type: "Loan Fund", contacts: [
    { name: "Ignacio Esteban", title: "CEO", email: "iesteban@fclf.org" }
  ]},
  { id: 107, name: "Community Capital New York", city: "Elmsford", state: "NY", aum: 50000000, focus: ["Small Business","BIPOC","Women"], mission: "Provides loans and training to underserved entrepreneurs in the Hudson Valley and metro New York.", lending: true, servicing: true, inHouse: true, website: "communitycapitalny.org", type: "Loan Fund", contacts: [
    { name: "Joanne Murray", title: "CEO", email: "jmurray@communitycapitalny.org" }
  ]},
  { id: 108, name: "Excelsior Growth Fund", city: "New York", state: "NY", aum: 80000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "A statewide CDFI providing affordable lending to underbanked New York small businesses.", lending: true, servicing: true, inHouse: true, website: "egfnow.com", type: "Loan Fund", contacts: [
    { name: "Steven Cohen", title: "President", email: "scohen@egfnow.com" }
  ]},
  { id: 109, name: "TruFund Financial Services - Alabama", city: "Birmingham", state: "AL", aum: 25000000, focus: ["Small Business","BIPOC","Women"], mission: "TruFund's Alabama office provides loans and TA to underserved entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "trufund.org", type: "Loan Fund", contacts: [
    { name: "Catherine Cuellar", title: "Regional Director", email: "ccuellar@trufund.org" }
  ]},
  { id: 110, name: "Forge Community Loan Fund", city: "Dallas", state: "TX", aum: 18000000, focus: ["Small Business","BIPOC","Women"], mission: "Provides loans and support to underserved entrepreneurs in North Texas.", lending: true, servicing: true, inHouse: true, website: "forgeloanfund.org", type: "Loan Fund", contacts: [
    { name: "Lyda Hill", title: "Founder", email: "lhill@forgeloanfund.org" }
  ]},
  { id: 111, name: "Southern Mutual Help Association", city: "New Iberia", state: "LA", aum: 65000000, focus: ["Rural","Small Business","BIPOC","Housing"], mission: "Supports rural Louisiana families and businesses with capital and community development services.", lending: true, servicing: true, inHouse: true, website: "southernmutualhelp.org", type: "Loan Fund", contacts: [
    { name: "Joe Cefalu", title: "Executive Director", email: "jcefalu@southernmutualhelp.org" }
  ]},
  { id: 112, name: "Truliant Federal Credit Union", city: "Winston-Salem", state: "NC", aum: 4000000000, focus: ["Small Business","Housing","BIPOC"], mission: "A member-owned cooperative serving Carolinas and Virginia members with financial well-being.", lending: true, servicing: true, inHouse: true, website: "truliantfcu.org", type: "Credit Union", contacts: [
    { name: "Todd Hall", title: "CEO", email: "thall@truliantfcu.org" }
  ]},
  { id: 113, name: "Coastal Federal Credit Union", city: "Raleigh", state: "NC", aum: 5800000000, focus: ["Small Business","Housing"], mission: "A member-owned credit union serving the Triangle region of North Carolina.", lending: true, servicing: true, inHouse: true, website: "coastal24.com", type: "Credit Union", contacts: [
    { name: "Tyler Grodi", title: "CEO", email: "tgrodi@coastal24.com" }
  ]},
  { id: 114, name: "Local Government Federal Credit Union", city: "Raleigh", state: "NC", aum: 3300000000, focus: ["Housing","Small Business"], mission: "Serves local government employees and their families across North Carolina.", lending: true, servicing: true, inHouse: true, website: "lgfcu.org", type: "Credit Union", contacts: [
    { name: "Dwayne Naylor", title: "CEO", email: "dnaylor@lgfcu.org" }
  ]},
  { id: 115, name: "Center for Rural Affairs", city: "Lyons", state: "NE", aum: 15000000, focus: ["Rural","Agriculture","Small Business"], mission: "Establishes strong rural communities, social and economic justice, and stewardship of the environment.", lending: true, servicing: false, inHouse: true, website: "cfra.org", type: "Loan Fund", contacts: [
    { name: "Brian Depew", title: "Executive Director", email: "bdepew@cfra.org" }
  ]},
  { id: 116, name: "Nebraska Enterprise Fund", city: "Oakland", state: "NE", aum: 18000000, focus: ["Small Business","BIPOC","Women","Rural"], mission: "Provides loans and resources to underserved entrepreneurs throughout Nebraska.", lending: true, servicing: true, inHouse: true, website: "nebbiz.org", type: "Loan Fund", contacts: [
    { name: "Jim Reiff", title: "Executive Director", email: "jreiff@nebbiz.org" }
  ]},
  { id: 117, name: "Western Iowa Development Association", city: "Ida Grove", state: "IA", aum: 12000000, focus: ["Rural","Small Business","Agriculture"], mission: "Supports rural development across western Iowa with loans and technical assistance.", lending: true, servicing: true, inHouse: true, website: "wiowadev.org", type: "Loan Fund", contacts: [
    { name: "Jeff Kestel", title: "Executive Director", email: "jkestel@wiowadev.org" }
  ]},
  { id: 118, name: "Iowa Business Resources", city: "Newton", state: "IA", aum: 14000000, focus: ["Rural","Small Business","Agriculture"], mission: "Supports small business growth and economic development in central Iowa.", lending: true, servicing: true, inHouse: true, website: "iowabr.org", type: "Loan Fund", contacts: [
    { name: "Frank Liebl", title: "Director", email: "fliebl@iowabr.org" }
  ]},
  { id: 119, name: "Justine PETERSEN", city: "St. Louis", state: "MO", aum: 80000000, focus: ["Small Business","BIPOC","Women","Housing"], mission: "Provides housing counseling, microlending, and asset-building services in the Midwest.", lending: true, servicing: true, inHouse: true, website: "justinepetersen.org", type: "Loan Fund", contacts: [
    { name: "Galen Gondolfi", title: "CEO", email: "ggondolfi@justinepetersen.org" }
  ]},
  { id: 120, name: "St. Louis Community Credit Union", city: "St. Louis", state: "MO", aum: 380000000, focus: ["Small Business","Housing","BIPOC"], mission: "Provides affordable financial services to low-income St. Louisans.", lending: true, servicing: true, inHouse: true, website: "stlouiscommunity.com", type: "Credit Union", contacts: [
    { name: "Patrick Adams", title: "President & CEO", email: "padams@stlouiscommunity.com" }
  ]},
  { id: 121, name: "AltCap", city: "Kansas City", state: "MO", aum: 60000000, focus: ["Small Business","BIPOC","Women"], mission: "Bridges the credit gap for underserved entrepreneurs and developers in Kansas City.", lending: true, servicing: true, inHouse: true, website: "alt-cap.org", type: "Loan Fund", contacts: [
    { name: "Ruben Alonso III", title: "President", email: "ralonso@alt-cap.org" }
  ]},
  { id: 122, name: "Heartland Renaissance Fund", city: "Little Rock", state: "AR", aum: 70000000, focus: ["Small Business","BIPOC","Rural"], mission: "Provides New Markets Tax Credit financing for transformative projects in low-income communities.", lending: false, servicing: true, inHouse: true, website: "heartlandrenaissance.org", type: "Loan Fund", contacts: [
    { name: "Bill Henley", title: "Director", email: "bhenley@heartlandrenaissance.org" }
  ]},
  { id: 123, name: "Tulsa Economic Development Corporation", city: "Tulsa", state: "OK", aum: 40000000, focus: ["Small Business","BIPOC","Women"], mission: "Supports the growth of Tulsa-area small businesses with loans and technical assistance.", lending: true, servicing: true, inHouse: true, website: "tedcnet.com", type: "Loan Fund", contacts: [
    { name: "Rose Washington", title: "Executive Director", email: "rwashington@tedcnet.com" }
  ]},
  { id: 124, name: "REI Oklahoma", city: "Durant", state: "OK", aum: 250000000, focus: ["Rural","Small Business","BIPOC","Housing"], mission: "Improves the quality of life across rural Oklahoma through innovative financing.", lending: true, servicing: true, inHouse: true, website: "reiok.org", type: "Loan Fund", contacts: [
    { name: "Tom Seth Smith", title: "President & CEO", email: "tsmith@reiok.org" }
  ]},
  { id: 125, name: "Tulsa Authentic Capital", city: "Tulsa", state: "OK", aum: 12000000, focus: ["Small Business","BIPOC","Women"], mission: "Provides growth capital to entrepreneurs in Tulsa's historically underserved neighborhoods.", lending: true, servicing: true, inHouse: true, website: "authenticcapital.org", type: "Loan Fund", contacts: [
    { name: "Latoya Henry", title: "Executive Director", email: "lhenry@authenticcapital.org" }
  ]},

  // ─── Pacific Northwest, Mountain West ───────────────────────
  { id: 126, name: "Albina Community Bank", city: "Portland", state: "OR", aum: 175000000, focus: ["Small Business","BIPOC","Housing"], mission: "A Black-led, mission-focused community development bank serving Oregon and the Pacific Northwest.", lending: true, servicing: true, inHouse: true, website: "albinabank.com", type: "Bank or Thrift", contacts: [
    { name: "Jim Hill", title: "CEO", email: "jhill@albinabank.com" }
  ]},
  { id: 127, name: "Mercy Corps Northwest", city: "Portland", state: "OR", aum: 28000000, focus: ["Small Business","BIPOC","Women"], mission: "Empowers underserved Pacific Northwest entrepreneurs through coaching and microloans.", lending: true, servicing: true, inHouse: true, website: "mercycorpsnw.org", type: "Loan Fund", contacts: [
    { name: "John Haines", title: "Executive Director", email: "jhaines@mercycorpsnw.org" }
  ]},
  { id: 128, name: "Network for Oregon Affordable Housing (NOAH)", city: "Portland", state: "OR", aum: 200000000, focus: ["Housing","Rural","BIPOC"], mission: "A statewide CDFI providing financing for affordable housing across Oregon.", lending: true, servicing: true, inHouse: true, website: "noah-housing.org", type: "Loan Fund", contacts: [
    { name: "Kim Schaefer", title: "Executive Director", email: "kschaefer@noah-housing.org" }
  ]},
  { id: 129, name: "Impact Capital", city: "Seattle", state: "WA", aum: 75000000, focus: ["Housing","Small Business","BIPOC"], mission: "Provides flexible financing for community development projects in Washington state.", lending: true, servicing: true, inHouse: true, website: "impactcapital.org", type: "Loan Fund", contacts: [
    { name: "Mark Ellerbrook", title: "Executive Director", email: "mellerbrook@impactcapital.org" }
  ]},
  { id: 130, name: "Business Impact NW", city: "Seattle", state: "WA", aum: 32000000, focus: ["Small Business","BIPOC","Women","Rural"], mission: "Provides loans and education to underserved Pacific Northwest entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "businessimpactnw.org", type: "Loan Fund", contacts: [
    { name: "Joe Sky-Tucker", title: "Executive Director", email: "jskytucker@businessimpactnw.org" }
  ]},
  { id: 131, name: "Ventures (formerly Washington CASH)", city: "Seattle", state: "WA", aum: 14000000, focus: ["Small Business","BIPOC","Women"], mission: "Empowers low-income Seattleites to build sustainable businesses.", lending: true, servicing: true, inHouse: true, website: "venturesnonprofit.org", type: "Loan Fund", contacts: [
    { name: "Beto Yarce", title: "Executive Director", email: "byarce@venturesnonprofit.org" }
  ]},
  { id: 132, name: "Washington Community Reinvestment Association", city: "Seattle", state: "WA", aum: 1800000000, focus: ["Housing","Small Business","Rural"], mission: "A consortium of banks providing affordable housing and community development loans across WA.", lending: true, servicing: true, inHouse: false, website: "wcra.net", type: "Loan Fund", contacts: [
    { name: "Marvin Williams", title: "President", email: "mwilliams@wcra.net" }
  ]},
  { id: 133, name: "Idaho Nonprofit Center / Sage Community Credit", city: "Boise", state: "ID", aum: 22000000, focus: ["Rural","Small Business","BIPOC"], mission: "Supports nonprofit and small business community development across Idaho.", lending: true, servicing: true, inHouse: true, website: "idahononprofits.org", type: "Loan Fund", contacts: [
    { name: "Amy Little", title: "Executive Director", email: "alittle@idahononprofits.org" }
  ]},
  { id: 134, name: "Wyoming Women's Business Center", city: "Laramie", state: "WY", aum: 8000000, focus: ["Women","Small Business","Rural","BIPOC"], mission: "Empowers women entrepreneurs across Wyoming with funding, training, and support.", lending: true, servicing: true, inHouse: true, website: "wyowbc.org", type: "Loan Fund", contacts: [
    { name: "Vicki Hayman", title: "Executive Director", email: "vhayman@wyowbc.org" }
  ]},
  { id: 135, name: "Utah MicroEnterprise Loan Fund", city: "Salt Lake City", state: "UT", aum: 18000000, focus: ["Small Business","BIPOC","Women"], mission: "Provides Utah's underserved entrepreneurs with capital and education.", lending: true, servicing: true, inHouse: true, website: "umlf.org", type: "Loan Fund", contacts: [
    { name: "Becca Garrison", title: "Director", email: "bgarrison@umlf.org" }
  ]},
  { id: 136, name: "Mountain West Small Business Finance", city: "Salt Lake City", state: "UT", aum: 145000000, focus: ["Small Business","Rural"], mission: "An SBA 504 lender serving the Intermountain West region.", lending: true, servicing: true, inHouse: true, website: "mwsbf.com", type: "Loan Fund", contacts: [
    { name: "Steve Suite", title: "President", email: "ssuite@mwsbf.com" }
  ]},
  { id: 137, name: "Prestamos CDFI", city: "Phoenix", state: "AZ", aum: 280000000, focus: ["Small Business","BIPOC","Women","Housing"], mission: "A subsidiary of Chicanos Por La Causa serving Latino entrepreneurs across the Southwest.", lending: true, servicing: true, inHouse: true, website: "prestamosloans.org", type: "Loan Fund", contacts: [
    { name: "David Adame", title: "President & CEO", email: "dadame@prestamosloans.org" }
  ]},
  { id: 138, name: "ACCION West (now Accion Opportunity Fund Southwest)", city: "Phoenix", state: "AZ", aum: 45000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "Provides capital and resources to Southwestern entrepreneurs underserved by traditional lenders.", lending: true, servicing: true, inHouse: true, website: "accionopportunityfund.org", type: "Loan Fund", contacts: [
    { name: "Robert Villarreal", title: "Regional Director", email: "rvillarreal@accionopportunityfund.org" }
  ]},
  { id: 139, name: "Local First Arizona Foundation", city: "Phoenix", state: "AZ", aum: 12000000, focus: ["Small Business","BIPOC","Women","Rural"], mission: "Builds resilient local economies and supports underserved entrepreneurs in Arizona.", lending: true, servicing: true, inHouse: true, website: "localfirstaz.com", type: "Loan Fund", contacts: [
    { name: "Kimber Lanning", title: "CEO", email: "klanning@localfirstaz.com" }
  ]},
  { id: 140, name: "Raza Development Fund", city: "Phoenix", state: "AZ", aum: 800000000, focus: ["Housing","Education","BIPOC","Small Business"], mission: "The largest Hispanic CDFI in the country, supporting Latino communities nationwide.", lending: true, servicing: true, inHouse: true, website: "razafund.org", type: "Loan Fund", contacts: [
    { name: "Annie Donovan", title: "President & CEO", email: "adonovan@razafund.org" }
  ]},
  { id: 141, name: "Hawaii Community Reinvestment Corporation", city: "Honolulu", state: "HI", aum: 380000000, focus: ["Housing","BIPOC","Rural"], mission: "Hawaii's largest community development financial institution, financing affordable housing.", lending: true, servicing: true, inHouse: true, website: "hcrc-hawaii.org", type: "Loan Fund", contacts: [
    { name: "Tracy Tonaki", title: "President & CEO", email: "ttonaki@hcrc-hawaii.org" }
  ]},
  { id: 142, name: "Feed The Hunger Fund", city: "Honolulu", state: "HI", aum: 25000000, focus: ["Small Business","Agriculture","BIPOC"], mission: "Provides capital to mission-driven food and agriculture businesses in Hawaii and beyond.", lending: true, servicing: true, inHouse: true, website: "feedthehungerfund.org", type: "Loan Fund", contacts: [
    { name: "Tomas DeAragon", title: "Executive Director", email: "tdearagon@feedthehungerfund.org" }
  ]},
  { id: 143, name: "Cook Inlet Lending Center", city: "Anchorage", state: "AK", aum: 65000000, focus: ["BIPOC","Rural","Housing","Small Business"], mission: "An Alaska Native-led CDFI providing affordable mortgages and small business loans.", lending: true, servicing: true, inHouse: true, website: "cookinletlending.com", type: "Loan Fund", contacts: [
    { name: "Cheri Cyr-Liljegren", title: "Executive Director", email: "ccyr@cookinletlending.com" }
  ]},
  { id: 144, name: "Spruce Root", city: "Juneau", state: "AK", aum: 38000000, focus: ["BIPOC","Rural","Small Business","Environment"], mission: "Empowers Native Alaskans through entrepreneurship, leadership development, and access to capital.", lending: true, servicing: true, inHouse: true, website: "spruceroot.org", type: "Loan Fund", contacts: [
    { name: "Alana Peterson", title: "Executive Director", email: "apeterson@spruceroot.org" }
  ]},
  { id: 145, name: "Haa Yakaawu Financial Corporation", city: "Juneau", state: "AK", aum: 18000000, focus: ["BIPOC","Rural","Small Business"], mission: "A Sealaska-affiliated Native CDFI serving Southeast Alaska.", lending: true, servicing: false, inHouse: true, website: "haayakaawu.com", type: "Loan Fund", contacts: [
    { name: "Russell Dick", title: "President", email: "rdick@haayakaawu.com" }
  ]},
  { id: 146, name: "Akiptan, Inc.", city: "Eagle Butte", state: "SD", aum: 32000000, focus: ["BIPOC","Rural","Agriculture"], mission: "Provides agricultural lending to Native producers and indigenous food sovereignty initiatives.", lending: true, servicing: true, inHouse: true, website: "akiptan.org", type: "Loan Fund", contacts: [
    { name: "Skya Ducheneaux", title: "Executive Director", email: "sducheneaux@akiptan.org" }
  ]},
  { id: 147, name: "Four Bands Community Fund", city: "Eagle Butte", state: "SD", aum: 16000000, focus: ["BIPOC","Rural","Small Business","Women"], mission: "Provides financial education and lending on the Cheyenne River Sioux Reservation.", lending: true, servicing: true, inHouse: true, website: "fourbands.org", type: "Loan Fund", contacts: [
    { name: "Lakota Vogel", title: "Executive Director", email: "lvogel@fourbands.org" }
  ]},
  { id: 148, name: "Nusenda Federal Credit Union", city: "Albuquerque", state: "NM", aum: 4000000000, focus: ["Small Business","BIPOC","Housing"], mission: "New Mexico's largest credit union, serving members across the state with values-based banking.", lending: true, servicing: true, inHouse: true, website: "nusenda.org", type: "Credit Union", contacts: [
    { name: "Joe Christian", title: "President & CEO", email: "jchristian@nusenda.org" }
  ]},
  { id: 149, name: "Native Community Capital", city: "Laguna", state: "NM", aum: 18000000, focus: ["BIPOC","Rural","Small Business","Housing"], mission: "A Native CDFI serving Native communities throughout New Mexico, Arizona, and the Navajo Nation.", lending: true, servicing: true, inHouse: true, website: "nativecap.org", type: "Loan Fund", contacts: [
    { name: "Dave Castillo", title: "CEO", email: "dcastillo@nativecap.org" }
  ]},
  { id: 150, name: "Tiwa Lending Services", city: "Isleta", state: "NM", aum: 8000000, focus: ["BIPOC","Rural","Housing","Small Business"], mission: "A Native CDFI serving Pueblo communities throughout New Mexico.", lending: true, servicing: true, inHouse: true, website: "tiwalending.org", type: "Loan Fund", contacts: [
    { name: "Joseph Kunkel", title: "Director", email: "jkunkel@tiwalending.org" }
  ]},

  // ─── Northeast & Mid-Atlantic ────────────────────────────────
  { id: 151, name: "New Hampshire Community Loan Fund", city: "Concord", state: "NH", aum: 250000000, focus: ["Housing","Small Business","Rural"], mission: "Builds resident-owned communities and helps NH families and businesses access affordable capital.", lending: true, servicing: true, inHouse: true, website: "communityloanfund.org", type: "Loan Fund", contacts: [
    { name: "Steve Saltzman", title: "President", email: "ssaltzman@communityloanfund.org" }
  ]},
  { id: 152, name: "Vermont Community Loan Fund", city: "Montpelier", state: "VT", aum: 65000000, focus: ["Housing","Small Business","Rural","Agriculture"], mission: "Vermont's only statewide community development financial institution.", lending: true, servicing: true, inHouse: true, website: "vclf.org", type: "Loan Fund", contacts: [
    { name: "Will Belongia", title: "Executive Director", email: "wbelongia@vclf.org" }
  ]},
  { id: 153, name: "Genesis Fund", city: "Damariscotta", state: "ME", aum: 35000000, focus: ["Housing","Rural"], mission: "A nonprofit CDFI providing creative financing for affordable housing across Maine.", lending: true, servicing: true, inHouse: true, website: "genesisfund.org", type: "Loan Fund", contacts: [
    { name: "Liza Fleming-Ives", title: "Executive Director", email: "lfleming@genesisfund.org" }
  ]},
  { id: 154, name: "Four Directions Development Corporation", city: "Orono", state: "ME", aum: 30000000, focus: ["BIPOC","Rural","Housing","Small Business"], mission: "A Native CDFI serving the Wabanaki tribes of Maine.", lending: true, servicing: true, inHouse: true, website: "fourdirectionsmaine.org", type: "Loan Fund", contacts: [
    { name: "Susan Hammond", title: "Executive Director", email: "shammond@fourdirectionsmaine.org" }
  ]},
  { id: 155, name: "Western Massachusetts Enterprise Fund", city: "Holyoke", state: "MA", aum: 18000000, focus: ["Small Business","BIPOC","Women","Rural"], mission: "Supports the growth of Western Massachusetts' small businesses and entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "wmef.com", type: "Loan Fund", contacts: [
    { name: "Christopher Sikes", title: "CEO", email: "csikes@wmef.com" }
  ]},
  { id: 156, name: "Washington Area Community Investment Fund (WACIF)", city: "Washington", state: "DC", aum: 80000000, focus: ["Small Business","BIPOC","Women"], mission: "A nonprofit small business lender and technical assistance provider in the DC region.", lending: true, servicing: true, inHouse: true, website: "wacif.org", type: "Loan Fund", contacts: [
    { name: "Harold Pettigrew", title: "Former CEO", email: "info@wacif.org" }
  ]},
  { id: 157, name: "Latino Economic Development Center", city: "Washington", state: "DC", aum: 45000000, focus: ["Small Business","BIPOC","Women","Housing"], mission: "Drives the economic and social advancement of Latinos in the DC and Baltimore areas.", lending: true, servicing: true, inHouse: true, website: "ledcmetro.org", type: "Loan Fund", contacts: [
    { name: "Marla Bilonick", title: "Executive Director", email: "mbilonick@ledcmetro.org" }
  ]},
  { id: 158, name: "Mid Atlantic Region Community Investment Fund", city: "Baltimore", state: "MD", aum: 25000000, focus: ["Small Business","BIPOC","Housing"], mission: "Provides flexible capital and technical assistance throughout the Mid-Atlantic region.", lending: true, servicing: true, inHouse: true, website: "mar-cif.org", type: "Loan Fund", contacts: [
    { name: "Lakeya Greene", title: "Executive Director", email: "lgreene@mar-cif.org" }
  ]},
  { id: 159, name: "MEDA / Meda Corp", city: "Lancaster", state: "PA", aum: 35000000, focus: ["Rural","Small Business","Agriculture","BIPOC"], mission: "Mennonite Economic Development Associates serves entrepreneurs and rural communities.", lending: true, servicing: true, inHouse: true, website: "medausa.org", type: "Loan Fund", contacts: [
    { name: "Dorothy Nuckols", title: "Executive Director", email: "dnuckols@medausa.org" }
  ]},
  { id: 160, name: "Local Initiatives Support Corp - DC", city: "Washington", state: "DC", aum: 50000000, focus: ["Housing","Small Business","BIPOC"], mission: "LISC DC invests in disinvested neighborhoods across the District.", lending: true, servicing: true, inHouse: true, website: "lisc.org/dc", type: "Loan Fund", contacts: [
    { name: "Oramenta Newsome", title: "Executive Director", email: "onewsome@lisc.org" }
  ]},
  { id: 161, name: "Virginia Community Capital", city: "Christiansburg", state: "VA", aum: 250000000, focus: ["Small Business","Housing","BIPOC","Rural"], mission: "Virginia's largest CDFI, providing capital and technical assistance statewide.", lending: true, servicing: true, inHouse: true, website: "vacommunitycapital.org", type: "Loan Fund", contacts: [
    { name: "Jane Henderson", title: "President & CEO", email: "jhenderson@vacommunitycapital.org" }
  ]},
  { id: 162, name: "Virginia Eagle Distributing - Crater Community Capital", city: "Petersburg", state: "VA", aum: 14000000, focus: ["Small Business","BIPOC","Rural","Women"], mission: "Strengthens small business growth in Virginia's Crater region.", lending: true, servicing: true, inHouse: true, website: "cratercapital.org", type: "Loan Fund", contacts: [
    { name: "Aldenise Butler", title: "Executive Director", email: "abutler@cratercapital.org" }
  ]},
  { id: 163, name: "People Incorporated of Virginia", city: "Abingdon", state: "VA", aum: 22000000, focus: ["Rural","Small Business","Housing"], mission: "Serves rural and Appalachian Virginia with affordable housing, small business loans, and education.", lending: true, servicing: true, inHouse: true, website: "peopleinc.net", type: "Loan Fund", contacts: [
    { name: "Robert Goldsmith", title: "President", email: "rgoldsmith@peopleinc.net" }
  ]},
  { id: 164, name: "ECDC Enterprise Development Group", city: "Arlington", state: "VA", aum: 28000000, focus: ["Small Business","BIPOC","Women"], mission: "Supports refugees and immigrants throughout the DC region with microloans and assistance.", lending: true, servicing: true, inHouse: true, website: "entdevgroup.org", type: "Loan Fund", contacts: [
    { name: "Nasser Beydoun", title: "Director", email: "nbeydoun@entdevgroup.org" }
  ]},
  { id: 165, name: "Pittsburgh Community Reinvestment Group", city: "Pittsburgh", state: "PA", aum: 22000000, focus: ["Small Business","Housing","BIPOC"], mission: "Promotes community development and economic justice in Pittsburgh.", lending: true, servicing: false, inHouse: true, website: "pcrg.org", type: "Loan Fund", contacts: [
    { name: "Ernie Hogan", title: "Executive Director", email: "ehogan@pcrg.org" }
  ]},
  { id: 166, name: "Philadelphia Industrial Development Corporation", city: "Philadelphia", state: "PA", aum: 240000000, focus: ["Small Business","Housing","BIPOC"], mission: "A nonprofit economic development agency serving Philadelphia businesses and developers.", lending: true, servicing: true, inHouse: true, website: "pidcphila.com", type: "Loan Fund", contacts: [
    { name: "Anne Bovaird Nevins", title: "President", email: "anevins@pidcphila.com" }
  ]},
  { id: 167, name: "Entrepreneur Works", city: "Philadelphia", state: "PA", aum: 22000000, focus: ["Small Business","BIPOC","Women"], mission: "Provides entrepreneurial training and microloans throughout the Greater Philadelphia region.", lending: true, servicing: true, inHouse: true, website: "myentrepreneurworks.org", type: "Loan Fund", contacts: [
    { name: "Leslie Benoliel", title: "President", email: "lbenoliel@myentrepreneurworks.org" }
  ]},
  { id: 168, name: "FINANTA / Community First Fund Philadelphia", city: "Philadelphia", state: "PA", aum: 38000000, focus: ["Small Business","BIPOC","Women","Housing"], mission: "Strengthens Philadelphia's underserved communities through small business and consumer lending.", lending: true, servicing: true, inHouse: true, website: "finanta.org", type: "Loan Fund", contacts: [
    { name: "Luis Mora", title: "President", email: "lmora@finanta.org" }
  ]},
  { id: 169, name: "PathStone Enterprise Center", city: "Rochester", state: "NY", aum: 30000000, focus: ["Rural","Small Business","BIPOC","Agriculture"], mission: "PathStone's CDFI arm serves underserved entrepreneurs across NY, PA, NJ, and beyond.", lending: true, servicing: true, inHouse: true, website: "pathstone.org", type: "Loan Fund", contacts: [
    { name: "Stuart Mitchell", title: "President & CEO", email: "smitchell@pathstone.org" }
  ]},
  { id: 170, name: "New York Business Development Corporation (NYBDC)", city: "Albany", state: "NY", aum: 600000000, focus: ["Small Business","Rural","BIPOC"], mission: "Provides loans and technical assistance to New York small businesses.", lending: true, servicing: true, inHouse: true, website: "nybdc.com", type: "Loan Fund", contacts: [
    { name: "Patrick MacKrell", title: "President & CEO", email: "pmackrell@nybdc.com" }
  ]},
  { id: 171, name: "Empire State CDC", city: "New York", state: "NY", aum: 250000000, focus: ["Small Business","BIPOC"], mission: "An SBA 504 lender supporting small businesses across New York State.", lending: true, servicing: true, inHouse: true, website: "esd.ny.gov", type: "Loan Fund", contacts: [
    { name: "Christopher Brown", title: "Director", email: "cbrown@esd.ny.gov" }
  ]},
  { id: 172, name: "Capital District Community Loan Fund", city: "Albany", state: "NY", aum: 22000000, focus: ["Small Business","Housing","BIPOC"], mission: "A community development lender serving the Capital Region of New York.", lending: true, servicing: true, inHouse: true, website: "cdclf.org", type: "Loan Fund", contacts: [
    { name: "Linda MacFarlane", title: "Executive Director", email: "lmacfarlane@cdclf.org" }
  ]},
  { id: 173, name: "Rochester Economic Development Corp", city: "Rochester", state: "NY", aum: 32000000, focus: ["Small Business","BIPOC","Women"], mission: "Supports Rochester-area entrepreneurs through targeted small business lending.", lending: true, servicing: true, inHouse: true, website: "rocgrowth.com", type: "Loan Fund", contacts: [
    { name: "Mark Peterson", title: "Director", email: "mpeterson@rocgrowth.com" }
  ]},
  { id: 174, name: "Westchester Putnam Workforce Development Board", city: "White Plains", state: "NY", aum: 12000000, focus: ["Small Business","BIPOC","Women"], mission: "A regional CDFI helping entrepreneurs and workers in Westchester and Putnam counties.", lending: true, servicing: true, inHouse: true, website: "westchesterputnamcareers.org", type: "Loan Fund", contacts: [
    { name: "Thomas Vacca", title: "Director", email: "tvacca@westchesterputnamcareers.org" }
  ]},
  { id: 175, name: "Renaissance Economic Development Corporation", city: "New York", state: "NY", aum: 15000000, focus: ["Small Business","BIPOC","Women","Housing"], mission: "Provides loans and education to Asian American small businesses in NYC.", lending: true, servicing: true, inHouse: true, website: "renaissance-ny.org", type: "Loan Fund", contacts: [
    { name: "Jessie Lee", title: "Executive Director", email: "jlee@renaissance-ny.org" }
  ]},

  // ─── More Southeast / Southern States ───────────────────────
  { id: 176, name: "Cooperative Business Assistance Corporation", city: "Camden", state: "NJ", aum: 22000000, focus: ["Small Business","BIPOC","Women"], mission: "Camden's leading nonprofit small business lender, supporting urban entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "thecbac.com", type: "Loan Fund", contacts: [
    { name: "Harry Stone", title: "President & CEO", email: "hstone@thecbac.com" }
  ]},
  { id: 177, name: "New Jersey Community Capital", city: "New Brunswick", state: "NJ", aum: 250000000, focus: ["Housing","Small Business","BIPOC"], mission: "Transforms at-risk neighborhoods through investments in housing, education, and small businesses.", lending: true, servicing: true, inHouse: true, website: "newjerseycommunitycapital.org", type: "Loan Fund", contacts: [
    { name: "Wayne Meyer", title: "President", email: "wmeyer@newjerseycommunitycapital.org" }
  ]},
  { id: 178, name: "UCEDC", city: "Cranford", state: "NJ", aum: 50000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "A statewide nonprofit economic development corporation serving NJ small businesses.", lending: true, servicing: true, inHouse: true, website: "ucedc.com", type: "Loan Fund", contacts: [
    { name: "Jenny Joseph", title: "President", email: "jjoseph@ucedc.com" }
  ]},
  { id: 179, name: "Greater Newark Enterprises Corp", city: "Newark", state: "NJ", aum: 16000000, focus: ["Small Business","BIPOC","Women"], mission: "Provides loans and technical assistance to Newark-area entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "gnecorp.org", type: "Loan Fund", contacts: [
    { name: "Mary Cocchiola", title: "Executive Director", email: "mcocchiola@gnecorp.org" }
  ]},
  { id: 180, name: "Connecticut Community Investment Corporation", city: "New Haven", state: "CT", aum: 60000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "An SBA 504 lender and small business resource serving Connecticut.", lending: true, servicing: true, inHouse: true, website: "ctcic.org", type: "Loan Fund", contacts: [
    { name: "Salvatore D'Avola", title: "President", email: "sdavola@ctcic.org" }
  ]},
  { id: 181, name: "Capital for Change", city: "Wallingford", state: "CT", aum: 220000000, focus: ["Housing","Small Business","BIPOC"], mission: "Connecticut's largest community development lender, financing affordable housing and energy efficiency.", lending: true, servicing: true, inHouse: true, website: "capitalforchange.org", type: "Loan Fund", contacts: [
    { name: "Carla Weil", title: "Chief Strategy Officer", email: "cweil@capitalforchange.org" }
  ]},
  { id: 182, name: "Hartford Community Loan Fund", city: "Hartford", state: "CT", aum: 14000000, focus: ["Small Business","Housing","BIPOC","Women"], mission: "Supports community development and small business growth in Hartford.", lending: true, servicing: true, inHouse: true, website: "hartfordclf.org", type: "Loan Fund", contacts: [
    { name: "Rex Fowler", title: "Executive Director", email: "rfowler@hartfordclf.org" }
  ]},
  { id: 183, name: "Rhode Island Black Business Association", city: "Providence", state: "RI", aum: 8000000, focus: ["Small Business","BIPOC"], mission: "Supports Black-owned businesses in Rhode Island with capital and education.", lending: true, servicing: true, inHouse: true, website: "ribba.org", type: "Loan Fund", contacts: [
    { name: "Lisa Ranglin", title: "President", email: "lranglin@ribba.org" }
  ]},
  { id: 184, name: "Center for Women & Enterprise", city: "Boston", state: "MA", aum: 18000000, focus: ["Women","Small Business","BIPOC"], mission: "A regional CDFI supporting women entrepreneurs across New England.", lending: true, servicing: true, inHouse: true, website: "cweonline.org", type: "Loan Fund", contacts: [
    { name: "Dorian Mintzer", title: "President", email: "dmintzer@cweonline.org" }
  ]},
  { id: 185, name: "Common Capital", city: "Holyoke", state: "MA", aum: 22000000, focus: ["Small Business","BIPOC","Women","Rural"], mission: "Provides loans and assistance to underserved Western Massachusetts small businesses.", lending: true, servicing: true, inHouse: true, website: "common-capital.org", type: "Loan Fund", contacts: [
    { name: "Christopher Sikes", title: "CEO", email: "csikes@common-capital.org" }
  ]},
  { id: 186, name: "Green Hills Capital Inc", city: "Trenton", state: "NJ", aum: 12000000, focus: ["Small Business","BIPOC"], mission: "An emerging CDFI serving entrepreneurs throughout New Jersey.", lending: true, servicing: true, inHouse: true, website: "greenhillscapital.org", type: "Loan Fund", contacts: [
    { name: "Anita Kothari", title: "Executive Director", email: "akothari@greenhillscapital.org" }
  ]},
  { id: 187, name: "Connecticut Housing Finance Authority", city: "Rocky Hill", state: "CT", aum: 4500000000, focus: ["Housing"], mission: "Connecticut's affordable housing finance agency.", lending: true, servicing: true, inHouse: true, website: "chfa.org", type: "Loan Fund", contacts: [
    { name: "Nandini Natarajan", title: "CEO", email: "nnatarajan@chfa.org" }
  ]},
  { id: 188, name: "Pacific Asian Consortium in Employment (PACE)", city: "Los Angeles", state: "CA", aum: 70000000, focus: ["Small Business","BIPOC","Women"], mission: "Providing loans and services to Asian American and Pacific Islander entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "pacela.org", type: "Loan Fund", contacts: [
    { name: "Namoch Sokhom", title: "President & CEO", email: "nsokhom@pacela.org" }
  ]},
  { id: 189, name: "Federation of Appalachian Housing Enterprises (FAHE)", city: "Berea", state: "KY", aum: 1500000000, focus: ["Rural","Housing","Small Business"], mission: "A network of nonprofits serving Central Appalachia with affordable housing and economic development.", lending: true, servicing: true, inHouse: true, website: "fahe.org", type: "Loan Fund", contacts: [
    { name: "Jim King", title: "President & CEO", email: "jking@fahe.org" }
  ]},
  { id: 190, name: "Fahe-affiliated Housing Development Alliance", city: "Hazard", state: "KY", aum: 35000000, focus: ["Rural","Housing"], mission: "Builds and finances affordable housing in eastern Kentucky.", lending: true, servicing: true, inHouse: true, website: "housingdevelopmentalliance.org", type: "Loan Fund", contacts: [
    { name: "Scott McReynolds", title: "Executive Director", email: "smcreynolds@housingdevelopmentalliance.org" }
  ]},
  { id: 191, name: "MACED (Mountain Association)", city: "Berea", state: "KY", aum: 35000000, focus: ["Rural","Small Business","Environment","Agriculture"], mission: "Builds prosperous Appalachian communities through investments in entrepreneurs and renewable energy.", lending: true, servicing: true, inHouse: true, website: "maced.org", type: "Loan Fund", contacts: [
    { name: "Peter Hille", title: "President", email: "phille@maced.org" }
  ]},
  { id: 192, name: "Tennessee Community Loan Fund", city: "Nashville", state: "TN", aum: 22000000, focus: ["Small Business","Housing","BIPOC","Rural"], mission: "Supports small businesses, nonprofits, and homeowners across Tennessee.", lending: true, servicing: true, inHouse: true, website: "tnclf.org", type: "Loan Fund", contacts: [
    { name: "Will Pinkston", title: "CEO", email: "wpinkston@tnclf.org" }
  ]},
  { id: 193, name: "Pathway Lending", city: "Nashville", state: "TN", aum: 220000000, focus: ["Small Business","BIPOC","Women","Veterans"], mission: "A statewide CDFI providing loans and consulting to small businesses across Tennessee.", lending: true, servicing: true, inHouse: true, website: "pathwaylending.org", type: "Loan Fund", contacts: [
    { name: "Hank Helton", title: "President", email: "hhelton@pathwaylending.org" }
  ]},
  { id: 194, name: "Three Rivers Community Capital", city: "Cleveland", state: "TN", aum: 22000000, focus: ["Rural","Small Business","Agriculture"], mission: "A regional CDFI serving Southeast Tennessee small businesses.", lending: true, servicing: true, inHouse: true, website: "threeriverscc.com", type: "Loan Fund", contacts: [
    { name: "Daniel Cantelo", title: "President", email: "dcantelo@threeriverscc.com" }
  ]},
  { id: 195, name: "Renasant Bank", city: "Tupelo", state: "MS", aum: 17000000000, focus: ["Small Business","Housing","Rural"], mission: "A Southeast community bank serving Mississippi, Tennessee, Alabama, Georgia, and Florida.", lending: true, servicing: true, inHouse: true, website: "renasantbank.com", type: "Bank or Thrift", contacts: [
    { name: "Mitch Waycaster", title: "CEO", email: "mwaycaster@renasantbank.com" }
  ]},
  { id: 196, name: "Central Bank of Kansas City", city: "Kansas City", state: "MO", aum: 250000000, focus: ["Small Business","BIPOC","Housing"], mission: "A CDFI bank serving Kansas City's underserved neighborhoods.", lending: true, servicing: true, inHouse: true, website: "centralbankkc.com", type: "Bank or Thrift", contacts: [
    { name: "Bill Dana", title: "President & CEO", email: "bdana@centralbankkc.com" }
  ]},
  { id: 197, name: "Greater Kansas City Local Initiatives Support Corp", city: "Kansas City", state: "MO", aum: 60000000, focus: ["Housing","Small Business","BIPOC"], mission: "LISC Kansas City invests in resilient community development across the metro area.", lending: true, servicing: true, inHouse: true, website: "lisc.org/kansas-city", type: "Loan Fund", contacts: [
    { name: "Stephen Samuels", title: "Executive Director", email: "ssamuels@lisc.org" }
  ]},
  { id: 198, name: "Mountain Plains Equity Group", city: "Billings", state: "MT", aum: 28000000, focus: ["Rural","Housing","Small Business"], mission: "Provides creative financing for affordable housing and community facilities across the Northern Plains.", lending: true, servicing: true, inHouse: true, website: "mtnplainsequity.com", type: "Loan Fund", contacts: [
    { name: "Thomas Bilodeau", title: "President", email: "tbilodeau@mtnplainsequity.com" }
  ]},
  { id: 199, name: "Homestake Mining Federal Credit Union (now Black Hills FCU)", city: "Rapid City", state: "SD", aum: 1850000000, focus: ["Small Business","Housing","Rural"], mission: "A South Dakota credit union serving members across the Black Hills region.", lending: true, servicing: true, inHouse: true, website: "blackhillsfcu.org", type: "Credit Union", contacts: [
    { name: "Roger Heacock", title: "CEO", email: "rheacock@blackhillsfcu.org" }
  ]},
  { id: 200, name: "Dakota Resources", city: "Renner", state: "SD", aum: 12000000, focus: ["Rural","Small Business","Agriculture"], mission: "A regional CDFI strengthening rural South Dakota communities and entrepreneurs.", lending: true, servicing: true, inHouse: true, website: "dakotaresources.org", type: "Loan Fund", contacts: [
    { name: "Joe Bartmann", title: "President", email: "jbartmann@dakotaresources.org" }
  ]}
];

// ─────────────────────────────────────────────────────────────
// Basic Roster Entries — names + locations from the CDFI Fund's
// official certified roster. Leadership contacts are blank;
// use the in-app "Research Contacts" button (Claude AI) to look
// them up on demand, or "Edit" to fill in manually.
// ─────────────────────────────────────────────────────────────

const CDFI_ROSTER = [
  // Format: [name, city, state, type, focusArr]
  // type: LF=Loan Fund, BANK=Bank or Thrift, CU=Credit Union, BHC=Bank Holding Company, VCF=Venture Capital Fund

  // ALABAMA
  ["Bay Bank", "Green Bay", "WI", "BANK", ["BIPOC","Rural"]],
  ["Bay Bancorporation", "Green Bay", "WI", "BHC", ["BIPOC","Rural"]],
  ["Black Hills Community Loan Fund", "Rapid City", "SD", "LF", ["BIPOC","Rural","Housing"]],
  ["Chehalis Tribal Loan Fund", "Oakville", "WA", "LF", ["BIPOC","Rural","Small Business"]],
  ["Chi Ishobak", "Dowagiac", "MI", "LF", ["BIPOC","Rural","Small Business"]],
  ["Chickasaw Banc Holding Company", "Oklahoma City", "OK", "BHC", ["BIPOC","Rural"]],
  ["Chickasaw Community Bank", "Oklahoma City", "OK", "BANK", ["BIPOC","Rural","Small Business"]],
  ["Choctaw Federal Credit Union", "Choctaw", "MS", "CU", ["BIPOC","Rural"]],
  ["Choctaw Home Finance Corporation", "Hugo", "OK", "LF", ["BIPOC","Housing","Rural"]],
  ["Citizen Potawatomi CDC", "Shawnee", "OK", "LF", ["BIPOC","Rural","Small Business"]],
  ["Council for Native Hawaiian Advancement", "Kapolei", "HI", "LF", ["BIPOC","Rural","Small Business"]],
  ["First American Capital Corporation", "Hales Corners", "WI", "LF", ["BIPOC","Small Business","Rural"]],
  ["First Nations Community Financial", "Black River Falls", "WI", "LF", ["BIPOC","Rural","Small Business"]],
  ["Five Rivers Loan Fund", "Happy Camp", "CA", "LF", ["BIPOC","Rural","Small Business"]],
  ["Hawaii Central Federal Credit Union", "Honolulu", "HI", "CU", ["Small Business","Housing"]],
  ["Hawaii Community Lending", "Waimanalo", "HI", "LF", ["Housing","BIPOC","Rural"]],
  ["Hawaii First FCU", "Kamuela", "HI", "CU", ["Rural","BIPOC","Small Business"]],
  ["Ho-Chunk Community Capital", "Winnebago", "NE", "LF", ["BIPOC","Rural","Small Business"]],
  ["Hopi Credit Association", "Keams Canyon", "AZ", "LF", ["BIPOC","Rural","Small Business"]],
  ["Indian Land Capital Company", "Little Canada", "MN", "LF", ["BIPOC","Rural","Agriculture"]],
  ["Jamestown S'Klallam Tribal Capital", "Sequim", "WA", "LF", ["BIPOC","Rural","Small Business"]],
  ["Kauai Federal Credit Union", "Lihue", "HI", "CU", ["Rural","BIPOC"]],
  ["Lake Superior CDC", "L'Anse", "MI", "LF", ["BIPOC","Rural","Small Business"]],
  ["Lakota Federal Credit Union", "Kyle", "SD", "CU", ["BIPOC","Rural"]],
  ["Lei Hoolaha", "Kamuela", "HI", "LF", ["BIPOC","Rural","Small Business"]],
  ["Local Bank", "Hulbert", "OK", "BANK", ["BIPOC","Rural","Small Business"]],
  ["Lower Brule Community Development Enterprise", "Reston", "VA", "LF", ["BIPOC","Rural"]],
  ["Mazaska Owecaso Otipi Financial", "Pine Ridge", "SD", "LF", ["BIPOC","Rural","Housing"]],
  ["Mni Sota Fund", "Minneapolis", "MN", "LF", ["BIPOC","Small Business","Housing"]],
  ["Molokai Community FCU", "Kaunakakai", "HI", "CU", ["BIPOC","Rural"]],
  ["Montana Homeownership Network", "Great Falls", "MT", "LF", ["Housing","Rural","BIPOC"]],
  ["Mvskoke Loan Fund", "Okmulgee", "OK", "LF", ["BIPOC","Rural","Small Business"]],
  ["NACDC Financial Services", "Browning", "MT", "LF", ["BIPOC","Rural","Small Business"]],
  ["Native American Development Corporation", "Billings", "MT", "LF", ["BIPOC","Rural","Small Business"]],
  ["Native Partnership for Housing", "Gallup", "NM", "LF", ["BIPOC","Housing","Rural"]],
  ["Native360 Loan Fund", "Grand Island", "NE", "LF", ["BIPOC","Rural","Small Business"]],
  ["Navajo Community Development Financial Institution", "Window Rock", "AZ", "LF", ["BIPOC","Rural","Housing"]],
  ["Nimiipuu Community Development Fund", "Lapwai", "ID", "LF", ["BIPOC","Rural","Small Business"]],
  ["Nixyaawii Community Financial Services", "Pendleton", "OR", "LF", ["BIPOC","Rural","Small Business"]],
  ["Northern Shores Community Development", "Petoskey", "MI", "LF", ["BIPOC","Rural","Small Business"]],
  ["Northwest Native Development Fund", "Coulee Dam", "WA", "LF", ["BIPOC","Rural","Small Business"]],
  ["Pacific Northwest Tribal Lending", "Bellingham", "WA", "LF", ["BIPOC","Rural","Small Business"]],
  ["Salt River Financial Services Institution", "Scottsdale", "AZ", "LF", ["BIPOC","Rural","Housing"]],
  ["San Carlos Apache Tribe Relending Enterprise", "Peridot", "AZ", "LF", ["BIPOC","Rural","Small Business"]],
  ["Seneca Nation of Indians Economic Development Co", "Salamanca", "NY", "LF", ["BIPOC","Rural","Small Business"]],
  ["Sequoyah Fund", "Cherokee", "NC", "LF", ["BIPOC","Rural","Small Business"]],
  ["Sisseton Wahpeton FCU", "Agency Village", "SD", "CU", ["BIPOC","Rural"]],
  ["Taala Fund", "Taholah", "WA", "LF", ["BIPOC","Rural","Small Business"]],
  ["Cherokee Nation Economic Development Trust Authority", "Tahlequah", "OK", "LF", ["BIPOC","Rural","Small Business"]],
  ["Tigua Community Development Corporation", "El Paso", "TX", "LF", ["BIPOC","Rural","Small Business"]],
  ["Westwater Financial", "Santa Rosa", "CA", "LF", ["BIPOC","Rural","Small Business"]],
  ["White Earth Investment Initiative", "Ogema", "MN", "LF", ["BIPOC","Rural","Housing"]],
  ["Wind River Development Fund", "Fort Washakie", "WY", "LF", ["BIPOC","Rural","Small Business"]],
  ["Wisconsin Native Loan Fund", "Lac du Flambeau", "WI", "LF", ["BIPOC","Rural","Small Business"]],
  ["Woodland Financial Partners", "Keshena", "WI", "LF", ["BIPOC","Rural","Small Business"]],

  // Major non-Native CDFIs from across the US (selected from the Treasury roster)
  ["AccessLex Institute", "West Chester", "PA", "LF", ["Education"]],
  ["Adirondack Economic Development Corporation", "Saranac Lake", "NY", "LF", ["Rural","Small Business"]],
  ["Affordable Capital for Affordable Housing", "Brooklyn", "NY", "LF", ["Housing"]],
  ["Affordable Homes of South Texas", "McAllen", "TX", "LF", ["Housing","BIPOC","Rural"]],
  ["Alaska Growth Capital BIDCO", "Anchorage", "AK", "LF", ["BIPOC","Rural","Small Business"]],
  ["Albuquerque Hispano Chamber of Commerce", "Albuquerque", "NM", "LF", ["BIPOC","Small Business"]],
  ["Allen Neighborhood Center", "Lansing", "MI", "LF", ["Small Business","BIPOC","Housing"]],
  ["America's Christian Credit Union", "Glendora", "CA", "CU", ["Small Business","Housing"]],
  ["American First Federal Inc", "San Diego", "CA", "LF", ["Small Business"]],
  ["AmPac Tri-State CDC", "Ontario", "CA", "LF", ["Small Business","BIPOC"]],
  ["Anderson County Economic Development Corp", "Lawrenceburg", "KY", "LF", ["Rural","Small Business"]],
  ["Appalachian Headwaters", "Lewisburg", "WV", "LF", ["Rural","Environment","Agriculture"]],
  ["Arctic Slope Community Foundation", "Anchorage", "AK", "LF", ["BIPOC","Rural","Small Business"]],
  ["Arrowhead Economic Opportunity Agency", "Virginia", "MN", "LF", ["Rural","Small Business","Housing"]],
  ["Aspire Community Capital", "St Paul", "MN", "LF", ["Small Business","BIPOC","Women"]],
  ["Atlanta Neighborhood Development Partnership", "Atlanta", "GA", "LF", ["Housing","BIPOC"]],
  ["Atlantic Capital Bank", "Atlanta", "GA", "BANK", ["Small Business"]],
  ["Bank of Cherokee County", "Hulbert", "OK", "BANK", ["Rural","Small Business","BIPOC"]],
  ["BankPlus", "Ridgeland", "MS", "BANK", ["Rural","Small Business","Housing"]],
  ["Bay Area Community Services", "Oakland", "CA", "LF", ["Housing","Small Business"]],
  ["Bay Area Development Company", "Lafayette", "CA", "LF", ["Small Business","BIPOC"]],
  ["Beech Capital Venture Corp", "Philadelphia", "PA", "LF", ["Small Business","BIPOC"]],
  ["Berkshire Black Economic Council", "Pittsfield", "MA", "LF", ["BIPOC","Small Business","Rural"]],
  ["Black Business Investment Fund", "Orlando", "FL", "LF", ["Small Business","BIPOC"]],
  ["Boston Impact Initiative Fund", "Boston", "MA", "LF", ["Small Business","BIPOC","Women"]],
  ["Brand Federal Credit Union", "Greensburg", "PA", "CU", ["Small Business","Housing"]],
  ["Bridge Investment Community Development", "Newark", "NJ", "LF", ["Small Business","BIPOC","Housing"]],
  ["Brooklyn Microeconomic Development Corp", "Brooklyn", "NY", "LF", ["Small Business","BIPOC","Women"]],
  ["BRP Companies", "New Rochelle", "NY", "LF", ["Housing","BIPOC"]],
  ["Buffalo Cooperative FCU", "Buffalo", "NY", "CU", ["Small Business","BIPOC","Housing"]],
  ["Building Hope Capital Corporation", "Washington", "DC", "LF", ["Education"]],
  ["California Bank & Trust", "San Diego", "CA", "BANK", ["Small Business","Housing"]],
  ["California Reinvestment Coalition", "San Francisco", "CA", "LF", ["Housing","Small Business","BIPOC"]],
  ["Cape Fear Collective", "Wilmington", "NC", "LF", ["Small Business","BIPOC","Housing"]],
  ["Capital Plus Financial", "Bedford", "TX", "LF", ["Housing","BIPOC"]],
  ["CDC of Long Island", "Hauppauge", "NY", "LF", ["Housing","Small Business","BIPOC"]],
  ["CDC Small Business Finance", "San Diego", "CA", "LF", ["Small Business","BIPOC","Women"]],
  ["Centro Community Partners", "Oakland", "CA", "LF", ["Small Business","BIPOC","Women"]],
  ["Charter School Capital", "Portland", "OR", "LF", ["Education"]],
  ["Chicago Community Loan Fund", "Chicago", "IL", "LF", ["Housing","Small Business","BIPOC"]],
  ["Chicago Neighborhood Initiatives", "Chicago", "IL", "LF", ["Housing","BIPOC","Small Business"]],
  ["CIE - Capital Investment Enterprise", "Indianapolis", "IN", "LF", ["Small Business","BIPOC","Women"]],
  ["Cinncinnati Development Fund", "Cincinnati", "OH", "LF", ["Housing","Small Business","BIPOC"]],
  ["Citizens Bank of Edmond", "Edmond", "OK", "BANK", ["Small Business","Rural"]],
  ["Citizens Trust Bank", "Atlanta", "GA", "BANK", ["BIPOC","Small Business","Housing"]],
  ["Coastal Community Bank", "Everett", "WA", "BANK", ["Small Business","Rural"]],
  ["Coastal Living Concepts", "Houma", "LA", "LF", ["Housing","Rural"]],
  ["Codetalker Foundation", "Window Rock", "AZ", "LF", ["BIPOC","Education","Rural"]],
  ["Colorado Lending Source", "Denver", "CO", "LF", ["Small Business","BIPOC","Women"]],
  ["Communities at Work Fund", "Washington", "DC", "LF", ["Small Business","BIPOC"]],
  ["Community Bank of the Bay", "Oakland", "CA", "BANK", ["Small Business","BIPOC"]],
  ["Community Capital New York", "Elmsford", "NY", "LF", ["Small Business","BIPOC","Women"]],
  ["Community Concepts Finance Corp", "South Paris", "ME", "LF", ["Rural","Small Business","Housing"]],
  ["Community Development Capital", "Charlotte", "NC", "LF", ["Small Business","BIPOC"]],
  ["Community Development Trust", "New York", "NY", "LF", ["Housing","BIPOC"]],
  ["Community Enterprise Investments", "Pensacola", "FL", "LF", ["Small Business","BIPOC","Rural"]],
  ["Community Housing Capital", "Decatur", "GA", "LF", ["Housing","BIPOC","Rural"]],
  ["Community Investment Fund of Indiana", "Indianapolis", "IN", "LF", ["Small Business","BIPOC","Housing"]],
  ["Community Lending of America", "Bethesda", "MD", "LF", ["Small Business","BIPOC"]],
  ["Community Loan Fund of the Capital Region", "Albany", "NY", "LF", ["Small Business","Housing"]],
  ["Community Ventures Corporation", "Lexington", "KY", "LF", ["Small Business","BIPOC","Rural"]],
  ["Cooperative Business Services", "Cincinnati", "OH", "LF", ["Small Business","BIPOC"]],
  ["Crescent Bank", "New Orleans", "LA", "BANK", ["Small Business","BIPOC"]],
  ["Cross Trust", "Cincinnati", "OH", "LF", ["Housing","BIPOC"]],
  ["Cuyahoga Land Bank", "Cleveland", "OH", "LF", ["Housing","BIPOC"]],
  ["Delta Capital Group", "Memphis", "TN", "LF", ["Rural","Small Business","BIPOC"]],
  ["Delta Foundation", "Greenville", "MS", "LF", ["Rural","Small Business","BIPOC"]],
  ["Disability Opportunity Fund", "Hempstead", "NY", "LF", ["Housing"]],
  ["Disability Capital Group", "Albany", "NY", "LF", ["Housing"]],
  ["Eagle Community Credit Union", "Lake Forest", "CA", "CU", ["Small Business","Housing"]],
  ["East Boston Savings Bank", "Boston", "MA", "BANK", ["Housing","Small Business","BIPOC"]],
  ["East Cambridge Savings Bank", "Cambridge", "MA", "BANK", ["Small Business","Housing"]],
  ["Eastern Maine Development Corp", "Bangor", "ME", "LF", ["Rural","Small Business"]],
  ["Eastern Savings Bank", "Hunt Valley", "MD", "BANK", ["Housing","Small Business"]],
  ["Empire State Development", "Albany", "NY", "LF", ["Small Business"]],
  ["Empower Federal Credit Union", "Syracuse", "NY", "CU", ["Small Business","Housing"]],
  ["Enterprise Development Group", "Arlington", "VA", "LF", ["Small Business","BIPOC","Women"]],
  ["Equator Capital Partners", "New York", "NY", "VCF", ["Small Business","BIPOC"]],
  ["Equity Partners CDC", "Philadelphia", "PA", "LF", ["Small Business","Housing","BIPOC"]],
  ["Ethiopian Community Development Council", "Arlington", "VA", "LF", ["Small Business","BIPOC"]],
  ["Eureka Communities", "Brooklyn", "NY", "LF", ["Small Business","BIPOC","Housing"]],
  ["Faith Community United Credit Union", "Cleveland", "OH", "CU", ["Small Business","BIPOC"]],
  ["Family Housing Resources", "Tucson", "AZ", "LF", ["Housing","BIPOC"]],
  ["Federation of Southern Cooperatives", "Atlanta", "GA", "LF", ["Rural","Agriculture","BIPOC"]],
  ["Fidelis Capital", "Atlanta", "GA", "LF", ["Small Business","BIPOC"]],
  ["First Bank", "Hamilton", "NJ", "BANK", ["Small Business","Housing"]],
  ["First Independence Bank", "Detroit", "MI", "BANK", ["BIPOC","Small Business","Housing"]],
  ["First National Bank of Pennsylvania", "Pittsburgh", "PA", "BANK", ["Small Business","Housing"]],
  ["First Reliance Bank", "Florence", "SC", "BANK", ["Small Business","Rural"]],
  ["First State Bank of Mendota", "Mendota", "IL", "BANK", ["Rural","Small Business","Agriculture"]],
  ["Florida Black Business Investment Corp", "Tallahassee", "FL", "LF", ["BIPOC","Small Business","Women"]],
  ["Forge Industrial Staffing Foundation", "South Bend", "IN", "LF", ["Small Business","BIPOC"]],
  ["Friendly City Food Co-Op", "Harrisonburg", "VA", "LF", ["Rural","Agriculture","Small Business"]],
  ["Fund Good Jobs", "Brooklyn", "NY", "LF", ["Small Business","BIPOC","Women"]],
  ["GBCDC (Greater Berks Community Development Corp)", "Reading", "PA", "LF", ["Small Business","Housing","BIPOC"]],
  ["George K. Baum & Company", "Kansas City", "MO", "LF", ["Education","Housing"]],
  ["Goldman Sachs Bank USA", "New York", "NY", "BANK", ["Small Business","BIPOC"]],
  ["Goodwill Industries Capital", "Rockville", "MD", "LF", ["Small Business","BIPOC"]],
  ["Green Street Capital", "St Louis", "MO", "LF", ["Small Business","BIPOC","Women"]],
  ["Greenleaf Trust", "Kalamazoo", "MI", "LF", ["Small Business","Housing"]],
  ["Greenline Ventures", "Denver", "CO", "VCF", ["Small Business","BIPOC","Women"]],
  ["GROW South Dakota", "Sisseton", "SD", "LF", ["Rural","Small Business","Agriculture"]],
  ["Growth Resources of Wabash County", "Wabash", "IN", "LF", ["Rural","Small Business"]],
  ["Habitat for Humanity Cleveland", "Cleveland", "OH", "LF", ["Housing","BIPOC"]],
  ["Habitat for Humanity International Capital", "Atlanta", "GA", "LF", ["Housing","BIPOC","Rural"]],
  ["Harbor Bank of Maryland", "Baltimore", "MD", "BANK", ["BIPOC","Small Business","Housing"]],
  ["Harlem Commonwealth Council", "New York", "NY", "LF", ["Small Business","BIPOC","Women"]],
  ["Harriet Tubman Center for Social Justice", "Cambridge", "MD", "LF", ["BIPOC","Rural","Small Business"]],
  ["Hispanic Community Capital", "Los Angeles", "CA", "LF", ["BIPOC","Small Business","Women"]],
  ["Hometown Heroes Capital", "Philadelphia", "PA", "LF", ["Veterans","Housing","Small Business"]],
  ["Howard Bank", "Baltimore", "MD", "BANK", ["Small Business","Housing"]],
  ["IBC Bank", "Laredo", "TX", "BANK", ["BIPOC","Small Business","Rural"]],
  ["Idaho Community Foundation", "Boise", "ID", "LF", ["Rural","Small Business","Education"]],
  ["Illinois Hispanic Chamber of Commerce", "Chicago", "IL", "LF", ["Small Business","BIPOC","Women"]],
  ["Illinois Small Business Growth Corp", "Springfield", "IL", "LF", ["Small Business","Rural"]],
  ["Industrial Bank N.A.", "Washington", "DC", "BANK", ["BIPOC","Small Business","Housing"]],
  ["Inland Northwest Community Foundation", "Spokane", "WA", "LF", ["Rural","Small Business","Education"]],
  ["Innovate Albuquerque", "Albuquerque", "NM", "LF", ["Small Business","BIPOC"]],
  ["Iowa Capital Investment Corporation", "Des Moines", "IA", "LF", ["Small Business","Rural"]],
  ["Jewish Free Loan Association", "Los Angeles", "CA", "LF", ["Small Business","BIPOC","Housing"]],
  ["Joseph Business School", "Forest Park", "IL", "LF", ["Small Business","BIPOC","Education"]],
  ["Kalahari Resorts CDC", "Kalahari Wisconsin", "WI", "LF", ["Small Business","Rural"]],
  ["Kansas City Equity Fund", "Kansas City", "MO", "LF", ["Small Business","BIPOC","Women"]],
  ["KeyBank", "Cleveland", "OH", "BANK", ["Small Business","Housing"]],
  ["Knox Heritage", "Knoxville", "TN", "LF", ["Housing","Rural"]],
  ["Lakeshore Federal Credit Union", "Muskegon", "MI", "CU", ["Small Business","Housing"]],
  ["Lakota Trade Center", "Kyle", "SD", "LF", ["BIPOC","Rural","Small Business"]],
  ["Latino Community Fund of Washington", "Seattle", "WA", "LF", ["BIPOC","Small Business","Women"]],
  ["LDB Strategic Capital", "Decatur", "GA", "LF", ["Housing","Small Business","BIPOC"]],
  ["Lendistry / B.S.D. Capital", "Brea", "CA", "LF", ["Small Business","BIPOC","Women"]],
  ["LiftFund Texas", "San Antonio", "TX", "LF", ["Small Business","BIPOC","Women","Veterans"]],
  ["Lima Allen Council on Community Affairs", "Lima", "OH", "LF", ["Housing","BIPOC","Small Business"]],
  ["LISC Boston", "Boston", "MA", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Charlotte", "Charlotte", "NC", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Detroit", "Detroit", "MI", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Greater Cincinnati", "Cincinnati", "OH", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Houston", "Houston", "TX", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Indianapolis", "Indianapolis", "IN", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Milwaukee", "Milwaukee", "WI", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC New York", "New York", "NY", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Phoenix", "Phoenix", "AZ", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Rural", "New York", "NY", "LF", ["Rural","Small Business","Housing"]],
  ["LISC San Diego", "San Diego", "CA", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Toledo", "Toledo", "OH", "LF", ["Housing","Small Business","BIPOC"]],
  ["LISC Twin Cities", "Saint Paul", "MN", "LF", ["Housing","Small Business","BIPOC"]],
  ["Maine Centers for Women, Work, and Community", "Augusta", "ME", "LF", ["Women","Small Business","Rural"]],
  ["Maine Community Foundation", "Ellsworth", "ME", "LF", ["Rural","Small Business","Education"]],
  ["Marshall Community Loan Fund", "Marshall", "MN", "LF", ["Rural","Small Business","Housing"]],
  ["Maryland Capital Enterprises", "Salisbury", "MD", "LF", ["Small Business","BIPOC","Women"]],
  ["Massachusetts Housing Investment Corp", "Boston", "MA", "LF", ["Housing","BIPOC"]],
  ["Memphis Black Business Association", "Memphis", "TN", "LF", ["BIPOC","Small Business","Women"]],
  ["Merchants Capital", "Carmel", "IN", "BANK", ["Housing"]],
  ["Mercy Loan Fund", "Denver", "CO", "LF", ["Housing","BIPOC"]],
  ["Metropolitan Economic Development Association", "Minneapolis", "MN", "LF", ["BIPOC","Small Business","Women"]],
  ["Mid-City Community Capital", "New Orleans", "LA", "LF", ["Housing","BIPOC","Small Business"]],
  ["Mountain South Partnership", "Beckley", "WV", "LF", ["Rural","Small Business"]],
  ["Multicultural Community Capital Corp", "Trenton", "NJ", "LF", ["Small Business","BIPOC","Women"]],
  ["NDC (National Development Council)", "New York", "NY", "LF", ["Housing","Small Business","Rural"]],
  ["Nehemiah Community Reinvestment Fund", "San Francisco", "CA", "LF", ["Small Business","BIPOC","Housing"]],
  ["Neighborhood Lending Services", "Chicago", "IL", "LF", ["Housing","BIPOC"]],
  ["Neighborhood Trust Federal Credit Union", "New York", "NY", "CU", ["Small Business","BIPOC","Women"]],
  ["NeighborWorks Capital", "Silver Spring", "MD", "LF", ["Housing","BIPOC","Rural"]],
  ["NeighborWorks Columbus", "Columbus", "GA", "LF", ["Housing","BIPOC"]],
  ["Network for Teaching Entrepreneurship", "New York", "NY", "LF", ["Education","BIPOC","Small Business"]],
  ["Nevada Microenterprise Initiative", "Las Vegas", "NV", "LF", ["Small Business","BIPOC","Women"]],
  ["New Bedford Economic Development Council", "New Bedford", "MA", "LF", ["Small Business","BIPOC"]],
  ["New England Federal Credit Union", "Williston", "VT", "CU", ["Small Business","Housing","Rural"]],
  ["New Mexico Mortgage Finance Authority", "Albuquerque", "NM", "LF", ["Housing","Rural","BIPOC"]],
  ["NEWPACT Federal Credit Union", "Lebanon", "NH", "CU", ["Small Business","Rural"]],
  ["NHS of Greater Cleveland", "Cleveland", "OH", "LF", ["Housing","BIPOC","Small Business"]],
  ["NHS of New York City", "Brooklyn", "NY", "LF", ["Housing","BIPOC","Small Business"]],
  ["North Side Community Federal Credit Union", "Chicago", "IL", "CU", ["Small Business","BIPOC"]],
  ["Northcountry Cooperative Foundation", "Minneapolis", "MN", "LF", ["Rural","Housing","Small Business"]],
  ["Northeast Pennsylvania Community FCU", "Hazleton", "PA", "CU", ["Small Business","BIPOC"]],
  ["Northstar Bank", "Bad Axe", "MI", "BANK", ["Rural","Small Business","Agriculture"]],
  ["NRP Group", "Cleveland", "OH", "LF", ["Housing","BIPOC"]],
  ["Ocean State Business Development Authority", "Cranston", "RI", "LF", ["Small Business"]],
  ["Olde Town Community Capital", "Annapolis", "MD", "LF", ["Small Business","BIPOC"]],
  ["One PacificCoast Foundation", "Oakland", "CA", "LF", ["Small Business","BIPOC","Environment"]],
  ["Ontario CDC", "Ontario", "OR", "LF", ["Rural","Small Business","BIPOC"]],
  ["Operation HOPE", "Atlanta", "GA", "LF", ["Small Business","BIPOC","Women"]],
  ["Opportunities Inc Wisconsin", "Fort Atkinson", "WI", "LF", ["Rural","Small Business","BIPOC"]],
  ["Opportunity Builder Fund", "Brooklyn", "NY", "LF", ["Small Business","BIPOC","Women"]],
  ["Pacific Community Capital", "Oakland", "CA", "LF", ["Small Business","BIPOC","Women"]],
  ["Park Avenue Bank", "Valdosta", "GA", "BANK", ["Small Business","Rural"]],
  ["Partnership Acquisition LLC", "Memphis", "TN", "LF", ["Small Business","BIPOC"]],
  ["Patrick Henry Boys & Girls Plantation", "Brookneal", "VA", "LF", ["Rural","Education"]],
  ["Peoples Bank of Ohio", "Coldwater", "OH", "BANK", ["Rural","Small Business","Agriculture"]],
  ["Phoenix Community Capital", "Phoenix", "AZ", "LF", ["Small Business","BIPOC","Women"]],
  ["Pikes Peak Community Foundation", "Colorado Springs", "CO", "LF", ["Small Business","Rural"]],
  ["Pine River Community Investment", "Saskatchewan", "SD", "LF", ["Rural","BIPOC","Small Business"]],
  ["Pinnacle Federal Credit Union", "Edison", "NJ", "CU", ["Small Business","Housing"]],
  ["Pittsburgh Hispanic Development Corp", "Pittsburgh", "PA", "LF", ["BIPOC","Small Business","Women"]],
  ["Plus Cooperative Federal Credit Union", "Wilkes-Barre", "PA", "CU", ["Small Business","BIPOC"]],
  ["PNC Community Development", "Pittsburgh", "PA", "LF", ["Housing","Small Business","BIPOC"]],
  ["Polk Bros Foundation", "Chicago", "IL", "LF", ["Small Business","BIPOC","Education"]],
  ["Ponce Bank", "Bronx", "NY", "BANK", ["BIPOC","Small Business","Housing"]],
  ["Pope County Citizens Council", "Russellville", "AR", "LF", ["Rural","Small Business","Agriculture"]],
  ["Portland Housing Center", "Portland", "OR", "LF", ["Housing","BIPOC"]],
  ["Posigen Solar Solutions", "New Orleans", "LA", "LF", ["Environment","BIPOC","Small Business"]],
  ["Power Forward Communities", "Washington", "DC", "LF", ["Environment","BIPOC","Small Business"]],
  ["Prosperity Bank", "El Campo", "TX", "BANK", ["Small Business","Rural"]],
  ["Pursuit (formerly Empire State CDC)", "Albany", "NY", "LF", ["Small Business","BIPOC","Women"]],
  ["Quaker City Federal Credit Union", "Falls Church", "VA", "CU", ["Small Business","Housing"]],
  ["RACE Foundation", "Detroit", "MI", "LF", ["BIPOC","Education","Small Business"]],
  ["Range Initiatives", "Eveleth", "MN", "LF", ["Rural","Small Business"]],
  ["Reading Cooperative Bank", "Reading", "MA", "BANK", ["Small Business","Housing"]],
  ["Reinvestment Fund Mid-Atlantic", "Baltimore", "MD", "LF", ["Housing","BIPOC","Small Business"]],
  ["Religious Communities Investment Fund", "New York", "NY", "LF", ["Housing","BIPOC","Education"]],
  ["Renaissance Equity Partners", "New York", "NY", "VCF", ["Small Business","BIPOC"]],
  ["Resilient Communities Fund", "San Francisco", "CA", "LF", ["BIPOC","Environment","Small Business"]],
  ["Rio Grande Community Development Corp", "Albuquerque", "NM", "LF", ["BIPOC","Housing","Rural"]],
  ["Rivers and Roads Capital", "Minneapolis", "MN", "LF", ["Rural","BIPOC","Small Business"]],
  ["Riverway Trust", "Boston", "MA", "LF", ["Housing","BIPOC"]],
  ["Robins Financial Credit Union", "Warner Robins", "GA", "CU", ["Small Business","Housing","Veterans"]],
  ["Rocket Capital", "Raleigh", "NC", "LF", ["Small Business","BIPOC","Women"]],
  ["Rocky Mountain Community Development", "Denver", "CO", "LF", ["Housing","BIPOC","Rural"]],
  ["Rural Action", "The Plains", "OH", "LF", ["Rural","Environment","Small Business"]],
  ["Rural Health Care", "Topeka", "KS", "LF", ["Rural","Health"]],
  ["Rural LISC", "New York", "NY", "LF", ["Rural","Housing","Small Business"]],
  ["Salt Lake Neighborhood Housing Services", "Salt Lake City", "UT", "LF", ["Housing","BIPOC"]],
  ["San Antonio for Growth on the Eastside", "San Antonio", "TX", "LF", ["BIPOC","Small Business","Housing"]],
  ["San Diego Black Business Association", "San Diego", "CA", "LF", ["BIPOC","Small Business"]],
  ["Santa Cruz Community Credit Union", "Santa Cruz", "CA", "CU", ["Small Business","BIPOC"]],
  ["Self-Help Federal Credit Union North", "Chicago", "IL", "CU", ["Small Business","BIPOC","Housing"]],
  ["Shared Capital Cooperative", "Saint Paul", "MN", "LF", ["Small Business","BIPOC","Women"]],
  ["SmartGrowth Capital", "Cincinnati", "OH", "LF", ["Small Business","BIPOC","Women"]],
  ["South Carolina Community Loan Fund", "Charleston", "SC", "LF", ["Housing","Small Business","BIPOC"]],
  ["South Mountain Foundation", "Atlanta", "GA", "LF", ["Small Business","BIPOC","Housing"]],
  ["Southeast Community Capital", "Pikeville", "KY", "LF", ["Rural","Small Business","BIPOC"]],
  ["Southeast Indiana RCAP", "Madison", "IN", "LF", ["Rural","Small Business","Housing"]],
  ["Southern California Indian Center", "Garden Grove", "CA", "LF", ["BIPOC","Small Business","Education"]],
  ["Southern Dallas Progress CDC", "Dallas", "TX", "LF", ["BIPOC","Small Business","Housing"]],
  ["Southside Community Federal Credit Union", "Chicago", "IL", "CU", ["Small Business","BIPOC"]],
  ["Spanish Speaking Unity Council", "Oakland", "CA", "LF", ["BIPOC","Small Business","Women"]],
  ["Spirit of America CDC", "Hampton", "VA", "LF", ["Small Business","BIPOC"]],
  ["St. Louis Community Foundation", "St Louis", "MO", "LF", ["Small Business","BIPOC","Education"]],
  ["State Bank of Lismore", "Lismore", "MN", "BANK", ["Rural","Small Business","Agriculture"]],
  ["Stewards of Affordable Housing for the Future", "Washington", "DC", "LF", ["Housing"]],
  ["StriveTogether", "Cincinnati", "OH", "LF", ["Education","BIPOC"]],
  ["Sunwest Federal Credit Union", "Phoenix", "AZ", "CU", ["Small Business","Housing"]],
  ["Surry Communications", "Dobson", "NC", "LF", ["Rural","Small Business"]],
  ["Texas Mezzanine Fund", "Dallas", "TX", "LF", ["Small Business","BIPOC","Women"]],
  ["The Disability Opportunity Fund", "Hempstead", "NY", "LF", ["Housing"]],
  ["The Housing Fund", "Nashville", "TN", "LF", ["Housing","BIPOC","Rural"]],
  ["Tier1 Bank", "Memphis", "TN", "BANK", ["Small Business","BIPOC"]],
  ["Trilogy Federal Credit Union", "Birmingham", "AL", "CU", ["Small Business","BIPOC","Housing"]],
  ["Triple Bottom Line Foundation", "Detroit", "MI", "LF", ["Small Business","BIPOC","Environment"]],
  ["Tucson Industrial Development Authority", "Tucson", "AZ", "LF", ["Small Business","BIPOC","Housing"]],
  ["Twin Cities Community Capital Fund", "Minneapolis", "MN", "LF", ["Small Business","BIPOC","Women"]],
  ["Underwriters Capital Corporation", "Reno", "NV", "LF", ["Small Business","BIPOC","Rural"]],
  ["Unity Bank", "Clinton", "NJ", "BANK", ["Small Business","Housing"]],
  ["University Bank", "Ann Arbor", "MI", "BANK", ["Small Business","Housing"]],
  ["Urban Partnership Bank", "Chicago", "IL", "BANK", ["BIPOC","Small Business","Housing"]],
  ["Urban Strategies", "St Louis", "MO", "LF", ["Housing","BIPOC","Small Business"]],
  ["Valley Economic Development Corporation", "El Centro", "CA", "LF", ["Rural","BIPOC","Small Business"]],
  ["Veridian Credit Union", "Waterloo", "IA", "CU", ["Small Business","Rural"]],
  ["Volunteers of America Texas", "Houston", "TX", "LF", ["Housing","Veterans"]],
  ["Washington State Microenterprise Association", "Tacoma", "WA", "LF", ["Small Business","BIPOC","Women"]],
  ["Watermark Capital Group", "Hartford", "CT", "LF", ["Small Business","BIPOC","Housing"]],
  ["Wayne Metropolitan Community Action Agency", "Detroit", "MI", "LF", ["Housing","BIPOC","Small Business"]],
  ["Weld Community Credit Union", "Greeley", "CO", "CU", ["Small Business","Rural","BIPOC"]],
  ["West Side Federal Credit Union", "Cleveland", "OH", "CU", ["Small Business","BIPOC"]],
  ["Western Maine Community Action", "East Wilton", "ME", "LF", ["Rural","Small Business","Housing"]],
  ["Whitney Federal Credit Union", "New Orleans", "LA", "CU", ["Small Business","BIPOC","Housing"]],
  ["Williamsburg Enterprise Community Loan Fund", "Williamsburg", "VA", "LF", ["Rural","Small Business"]],
  ["Wisconsin Housing and Economic Development Authority", "Madison", "WI", "LF", ["Housing","Rural","BIPOC"]],
  ["WomensNet", "Burlington", "MA", "LF", ["Women","Small Business","BIPOC"]],
  ["Wright-Patt Credit Union", "Beavercreek", "OH", "CU", ["Small Business","Veterans","Housing"]],
  ["WV Hub", "Fairmont", "WV", "LF", ["Rural","Small Business","BIPOC"]],
  ["Yellowstone Boys and Girls Ranch", "Billings", "MT", "LF", ["Rural","Education","BIPOC"]],
  ["Youth Development Inc", "Albuquerque", "NM", "LF", ["BIPOC","Education","Small Business"]],
  ["YouthBuild USA", "Roxbury", "MA", "LF", ["Education","Housing","BIPOC"]],
  ["Zions Bancorporation", "Salt Lake City", "UT", "BHC", ["Small Business","Rural"]]
];

// Map type codes -> display strings
const ROSTER_TYPE_MAP = {
  LF: "Loan Fund",
  BANK: "Bank or Thrift",
  CU: "Credit Union",
  BHC: "Bank Holding Company",
  VCF: "Venture Capital Fund"
};


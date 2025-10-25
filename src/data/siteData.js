//Subsidiaries imports
import sky from "../../public/img/subsidiaries/sky.jpg";
import aice from "../../public/img/subsidiaries/aice.jpg";
import skyMed from "../../public/img/subsidiaries/sky-med.jpg";
import solutions from "../../public/img/subsidiaries/solutions.jpg";
import gydan from "../../public/img/subsidiaries/gydan.jpg";
import blooming from "../../public/img/subsidiaries/blooming.jpg";
import sance from "../../public/img/subsidiaries/sance.jpg";
import skynity from "../../public/img/subsidiaries/skynity.jpg";

//Blog Imports
import blog1 from "../../public/img/blogs/blog-4.jpg";
import blog2 from "../../public/img/blogs/blog-2.jpg";
import blog3 from "../../public/img/blogs/blog-3.jpg";
import blog4 from "../../public/img/blogs/blog-1.jpg";

//About Page import
import whoweareImg from "../../public/img/img-1.jpg";


//Subsidiaries Data

const subsidiariesData = [
  {
    id: 1,
    name: "Sky Pharma",
    title:
      "Pharmaceutical sales & marketing, logistics, regulatory affairs, licensing.",
    description:
      "Sky Pharma is engaged in pharmaceutical trading and formulation across a wide range of pharmaceutical and consumer healthcare products, with expertise in pharmaceutical sales & marketing, logistics, regulatory affairs, and licensing. We supply to government tenders, hospitals, and the retail pharmacy market, leveraging a strong distribution network and industry know-how. Our approach emphasizes close collaboration with medical specialists and pharmacists to enhance patient care, while maintaining a steadfast commitment to quality, compliance, and innovative solutions.",
    founded: "2019",
    location: "Dubai, UAE",
    contactDetails: {
      address:
        "Premises No. 708S, Floor 7, Dubai Science Park Towers - South, Dubai Science Park, Dubai, United Arab Emirates",
      phone_num1: +97148760540,
      phone_num2: "",
      email: "info@skypharma.com",
      web: "skypharma.com",
    },
    image: sky,
  },
  {
    id: 2,
    name: "AICE Healthcare",
    title:
      "Eye care support services, practice development, behavioural insights for eye care professionals.",
    description:
      "AICE Health Care Pvt. Ltd. is an emerging leader in ophthalmology, dedicated to enhancing patient care and driving the growth of eye-care practices. With a proven track record of collaborating with over 2,200 eye-care professionals and positively impacting millions of lives, the company delivers integrated solutions in eye-care support services, practice development, and behavioral insights. By combining clinical expertise with innovative approaches, AICE Health Care empowers professionals to achieve better patient outcomes and sustainable practice success.",
    founded: "2017",
    location: "Bangalore, India",
    contactDetails: {
      address:
        "#363 19th Main Road, 1st Block, Rajajinagar, Bangalore - 560010",
      phone_num1: 919554977344,
      phone_num2: 916364222629,
      email: "connect@aicehealthcare.com",
      web: "aicehealthcare.com",
    },
    image: aice,
  },
  {
    id: 3,
    name: "Skymed Pharma",
    title: "Regulatory strategy, licensing, CIS and GCC region distribution.",
    description:
      "Sky Med Pharma offers a one-stop solution that combines pharmaceutical business operations with expert consultancy services. Beyond its core pharmaceutical activities, the company provides specialized consultancy in GMP compliance, trademark registration, and pharmacovigilance, helping clients navigate complex regulatory requirements. Its core expertise spans regulatory strategy, licensing, and distribution ensuring comprehensive support for market access and compliance.",
    location: "Dubai, UAE",
    founded: "2022",
    contactDetails: {
      address: `Sky Med Pharma - FZCO
Premises No. DSO-IFZA-18662
IFZA Properties, Dubai, Silicon Oasis, United Arab Emirates`,
      phone_num1: "+971 48760540",
      phone_num2: "",
      email: "info@skymedpharma.com",
      web: "skymedpharma.com",
    },
    image: skyMed,
  },
  {
    id: 4,
    name: "LLC Solutions",
    title:
      "Pharmaceutical support services and operational consulting in Ukraine",
    description:
      "LLC Solutions, established in 2017 in Ukraine, is a dedicated team of professionals specializing in regulatory and compliance services. Over the years, the company has grown into a trusted global hub, effectively managing and addressing a wide range of regulatory matters for clients around the world.",
    location: "Ukraine",
    founded: "",
    location: "Bangalore, India",
    contactDetails: {
      address: "Herzen street 17-25 , Kyiv , 04050, Ukraine",
      phone_num1: "+380 97 151 80 73",
      phone_num2: "",
      email: "",
      web: "solutionsukraine.com",
    },
    image: solutions,
  },
  {
    id: 5,
    name: "Gydan Lifescience Pvt. Ltd.",
    title:
      "Development, manufacturing, and marketing of generic pharmaceuticals",
    description:
      "Gydan Lifescience Pvt. Ltd. is engaged in the development, manufacturing, and marketing of generic pharmaceuticals, along with a strong focus on supplying and trading vitamin tablets, calcium tablets, vitamin syrups, and other healthcare products. The company is recognized as a leading seller in its segment, offering bulk quantities with a commitment to quality, reliability, and customer satisfaction. Through its integrated capabilities and customer-centric approach, Gydan Lifescience continues to deliver trusted healthcare solutions.",
    location: "India",
    founded: "2017",
    contactDetails: {
      address: `Shop No. 6, Sree Balaji Emporium, Commercial Building No.775, 5th Stage, BEML Layout, Rajarajeshwari Nagar, Bangalore, Karnataka, 560098
CIN: U24304KA2017PTC105761`,
      phone_num1: "+91 0474-2767673",
      phone_num2: "",
      email: "info@gayden.com",
      web: "",
    },
    image: gydan,
  },
  {
    id: 6,
    name: "Blooming",
    title:
      "Sales and distribution of medical devices & Nutraceuticals with a strong focus on trademark and IP holding in Ukraine.",
    description:
      "Blooming is a Ukraine-based company specializing in the sales and distribution of medical devices and nutraceuticals, as well as the strategic management of intellectual property. Serving as both a trademark and IP holding entity, we actively secure, maintain, and license a growing portfolio of healthcare brands and technologies.",
    location: "Ukraine",
    founded: "2017",
    contactDetails: {
      address: "Herzen street 17-25 , Kyiv , 04050, Ukraine",
      phone_num1: "+380 97 151 80 73",
      phone_num2: "",
      email: "",
      web: "",
    },
    image: blooming,
  },
  {
    id: 7,
    name: "Sance Steriles Pvt. Ltd",
    title:
      "Sterile medicine manufacturing, import/export of healthcare products",
    description:
      "Sance Sterile Pvt. Ltd. is a strategic investment in cutting-edge in-house manufacturing, specializing in ophthalmic products, oncology medications, and anti-diabetic drugs. Positioned as a trusted third-party manufacturing partner, the company serves both established clients and emerging pharmaceutical ventures, delivering high-quality sterile medicines for global markets. With expertise in sterile medicine manufacturing and the import/export of healthcare products, Sance Sterile is committed to meeting the stringent regulatory standards of highly regulated regions, including the United States and Europe.",
    location: "India",
    founded: "2022",
    contactDetails: {
      address:
        "Door No. II/207 (1), Elappunkal Jn., Kozhuvanal P.O., Pala, Kottayam, Kerala, India, 686573",
      phone_num1: "",
      phone_num2: "",
      email: "",
      web: "",
    },
    image: sance,
  },
  {
    id: 8,
    name: "Skynity Pharma Sdn. Bhd",
    title:
      "Pharmaceutical sales and marketing, logistics, regulatory affairs, and licensing.",
    description:
      "SKY NITI Pharma SDN BHD, the newest member of the INFIKOR group, marks a significant step in the organization’s global expansion, strategically positioned in Kuala Lumpur, Malaysia, as a gateway to the Southeast Asian market. With a core focus on pharmaceutical sales and marketing, logistics, regulatory affairs, and licensing, the company also brings expertise in the sales and marketing of medical devices and nutraceuticals. This strategic presence enables SKY NITI Pharma to drive market growth, foster partnerships, and strengthen access to healthcare solutions across the region.",
    location: "Kuala Lumpur, Malaysia",
    founded: "2025",
    contactDetails: {
      address:
        "Suite 11­08, 11th Floor Menara Sentral Vista Jalan Sultan Abdul Samad, Brickfields 50470 Kuala Lumpur W.P. Kuala Lumpur Malaysia",
      phone_num1: "",
      phone_num2: "",
      email: "info@skynitipharma.com",
      web: "",
    },
    image: skynity,
  },
];

// Blog Page Data

const blogContent = [
  {
    id: 1,
    title: "SkyPharma Ukraine Cycle Meeting: Driving Growth and Global Impact",
    description: `The SkyPharma Ukraine team recently came together for its Cycle Meeting, uniting colleagues from across the country.
During the meeting, we:

Reviewed the results of the first half of 2025, celebrating achievements and identifying areas for growth.

Aligned on strategic priorities and explored new opportunities for development.

Discussed initiatives that will support SkyPharma’s global objectives.

Reinforced our team spirit through team-building activities, leaving us energized for the challenges ahead.

Despite the current challenges, the SkyPharma Ukraine team continues to demonstrate resilience, dedication, and strong commitment to results. We are confident that our collective efforts will further strengthen the company’s global position and lead us toward new successes.

#SkyPharma #GlobalTeam #Commitment #Excellence #Teamwork`,
    image: blog1,
    source: "",
  },
  {
    id: 2,
    title:
      "INFIKOR Group to Launch SKY NITI Pharma in Kuala Lumpur as Regional Hub for Southeast Asia Expansion",
    description: `INFIKOR Group of Companies is proud to announce the upcoming launch of its newest entity — SKY NITI Pharma SDN BHD, officially registered in the dynamic and fast-paced capital of Malaysia, Kuala Lumpur. This marks yet another significant milestone in our ongoing global expansion.

Positioned strategically in one of Southeast Asia’s most promising markets, SKY NITI Pharma will serve as a regional hub as we set our sights on expanding into Vietnam, Cambodia, Indonesia, Laos, the Philippines, and Thailand.

Its core focus areas include pharmaceutical sales and marketing, logistics, regulatory affairs, and licensing. The company also specializes in the sales and marketing of medical devices and nutraceuticals.`,
    image: blog2,
    source: "",
  },
  {
    id: 3,
    title:
      "WHO Endorses FDA Approval of Twice-Yearly HIV Prevention Injection Lenacapavir (Yeztugo)",
    description: `The World Health Organization (WHO) has formally welcomed the U.S. Food and Drug Administration’s (FDA) approval of the twice-yearly injectable lenacapavir (under the brand name Yeztugo®) for HIV pre-exposure prophylaxis (PrEP).

This approval follows the landmark 2024 results from the PURPOSE 1 and PURPOSE 2 trials, which demonstrated extraordinary safety and nearly perfect efficacy. PURPOSE 1 showed 100 % protection in cisgender women in sub-Saharan Africa, while PURPOSE 2 reported that ≥ 99.9 % of participants remained HIV-negative, outperforming traditional daily oral PrEP regimens across diverse global populations.

Administered just twice a year, lenacapavir offers sustained protection and addresses key barriers such as daily pill fatigue, frequent clinic visits, and stigma associated with HIV prevention. WHO issued official PrEP guidelines at the International AIDS Conference in Kigali on July 14, 2025, endorsing lenacapavir as an additional HIV prevention option and emphasizing streamlined HIV testing protocols for long-acting injectable therapies.

Moving forward, this FDA approval paves the way for WHO prequalification, potentially fast-tracking national regulatory authorization and procurement via global health funders like the Global Fund. Gilead Sciences has also committed to voluntary licensing with multiple generic manufacturers to enable broader access in low- and lower-middle-income countries.`,
    image: blog3,
    source: {
      name: "FDA approval of injectable lenacapavir marks progress for HIV prevention",
      link: "https://www.who.int/news/item/19-06-2025-fda-approval-of-injectable-lenacapavir-marks-progress-for-hiv-prevention",
    },
  },
  {
    id: 4,
    title:
      "FDA Approves Qfitlia for Hemophilia A and B Patients Aged 12 and Older",
    description: `On March 28, 2025, the FDA approved Qfitlia (fitusiran) for routine use in preventing or reducing bleeding episodes in individuals aged 12 and up with hemophilia A or B, including those with or without factor VIII or IX inhibitors.

Qfitlia offers a key advancement by allowing subcutaneous administration once every two months, making it a less frequent alternative to current treatments. Instead of replacing clotting factors, it works by reducing antithrombin levels, which helps increase thrombin, a critical enzyme in blood clotting.

The drug’s safety and efficacy were confirmed through clinical trials, with participants showing a 71–73% reduction in annual bleeding rates compared to standard on-demand treatments.

Qfitlia includes safety warnings for blood clots, gallbladder disease, and liver toxicity, with monitoring required during treatment. The therapy was granted Orphan Drug and Fast Track designations and is approved for use by Sanofi.

For more details follow the link`,
    image: blog4,
    source: {
      name: "FDA Approves Novel Treatment for Hemophilia A or B, with or without Factor Inhibitors",
      link: "https://www.fda.gov/news-events/press-announcements/fda-approves-novel-treatment-hemophilia-or-b-or-without-factor-inhibitors",
    },
  },
];

//About Page **Who We Are** Content

const WhoWeAreContent = {
  heading: "Who We Are",
  title: "Your Strategic Partner in Health & Pharma Investments",
  description: `INFIKOR Holdings serves as the parent company to a group of pharmaceutical and healthcare companies operating across India, UAE, Ukraine, Uzbekistan, Malaysia, and the French West Africa region. Our journey began with the need for a central entity to support, invest in, and guide our existing high-performance companies.`,
  subDescription:
    "Today, INFIKOR functions as a strategic growth engine that drives investment, fosters innovation, and enables operational synergy across our subsidiaries. Together, we aim to transform healthcare systems and improve access to world-class medical solutions.",
  sideImg: whoweareImg,
};

export { subsidiariesData, blogContent, WhoWeAreContent };

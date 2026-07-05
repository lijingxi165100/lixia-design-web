import type { Project, ProjectCategoryOption } from "@/types/project";

export const projectCategories = [
  { value: "UXUI", label: "UX/UI" },
  { value: "BRAND_IDENTITY_GRAPHIC", label: "Brand Identity & Graphic" },
  { value: "EXPERIMENTAL", label: "Experimental" },
] satisfies ProjectCategoryOption[];

export const projects = [
  {
    slug: "ai-app",
    title: "AI-powered education tool",
    client: "AI App",
    year: "2025",
    role: "Product design",
    summary:
      "An experimental AI education product exploring personalized study paths for students and career changers.",
    tags: ["AI", "Education", "UX/UI"],
    category: "EXPERIMENTAL",
    coverImage: {
      src: "/cover%20image%20for%20project/AI%20app_cover.png",
      alt: "AI App cover image",
    },
    heroImage: {
      src: "/project/ai-app/hero.png",
      alt: "AI App hero",
    },
    caseStudy: {
      statement: "Customizing study path",
      intro:
        "This project was an experimental exploration aimed at leveraging AI to tackle a real-world challenge: helping graduating students and career changers identify their strengths, set clear learning goals, and build personalized study plans.\n\nUnlike a purely commercial product, the focus was on testing ideas and understanding how AI could enhance the user experience in the education and career development space.",
      productType: ["SaaS", "AI", "Education"],
      capabilities: [
        "UX strategy",
        "UX research",
        "UX/UI Design",
        "Prototyping",
        "Design System",
      ],
      designAwards: ["TBA"],
      background: {
        title: "Background & Business Opportunity",
        body: "Graduating students and career changers often face uncertainty when trying to understand their strengths, choose a direction, and translate ambition into an actionable learning path. This concept explored how AI could support that transition by combining assessment, goal setting, and personalized planning into one guided experience.",
      },
      challenge: {
        title: "Challenge",
        body: "As the solo designer, I led the end-to-end design process, from shaping the product vision to delivering the final UI and brand identity.\n\nKey challenges included clarifying AI concepts through visual storytelling, defining user goals through research-based learning journeys, and building an AI-driven identity that felt modern, trustworthy, and approachable.\n\nThrough this process, I helped the team align their vision and bring an experimental AI product to life.",
      },
      approach: {
        title: "Design Process & Approach",
        body: "The design process focused on turning an abstract AI concept into a clear product structure. I used information architecture, user flows, and prototyping to clarify how users would move from self-understanding to goal setting and then into a practical study plan.\n\nA key part of the approach was understanding the user's current situation through a scientific personal ability assessment. Instead of relying on subjective self-judgment, the assessment was built on established psychological and management models. By answering carefully designed questions based on these theories, users receive a data-driven diagnosis of their skills, strengths, and growth areas, creating a stronger foundation for personalized learning recommendations.",
        images: [
          {
            src: "/project/ai-app/design%20process.png",
            alt: "AI App design process",
          },
        ],
      },
      solution: {
        title: "Solution",
        body: "Building a Personalized Learning Plan\n\nOnce the user's abilities are understood, the product helps them create a clear, actionable learning plan through three steps: goal alignment, skill mapping and breakdown, and a personalized plan. This structured approach turns vague aspirations into a practical roadmap for growth and career transformation.\n\nAI-Powered Learning Assistance\n\nTo help users stay motivated and on track, the product offers AI-driven support throughout their learning journey, including smart recommendations for resources and next steps, real-time feedback, and motivation through reminders, insights, and personalized encouragement.\n\nWith AI as a supportive companion, users can learn more effectively and consistently, making steady progress toward their goals.",
        images: [
          {
            src: "/project/ai-app/solution1.png",
            alt: "AI App solution 1",
          },
          {
            src: "/project/ai-app/solution2.png",
            alt: "AI App solution 2",
          },
          {
            src: "/project/ai-app/solution3.png",
            alt: "AI App solution 3",
          },
        ],
      },
      outcome: {
        title: "Outcome",
        body: "While some core AI features could not fully meet expectations due to technical limitations, the project provided valuable insights and design assets for future iterations. It demonstrated how design thinking can clarify complex AI concepts, align diverse stakeholders, and lay the foundation for innovation, even in experimental or uncertain contexts.",
      },
    },
    assetGroups: [
      {
        title: "Approach",
        images: [
          {
            src: "/project/ai-app/design%20process.png",
            alt: "AI App design process",
          },
        ],
      },
      {
        title: "Solution",
        images: [
          {
            src: "/project/ai-app/solution1.png",
            alt: "AI App solution 1",
          },
          {
            src: "/project/ai-app/solution2.png",
            alt: "AI App solution 2",
          },
          {
            src: "/project/ai-app/solution3.png",
            alt: "AI App solution 3",
          },
        ],
      },
    ],
  },
  {
    slug: "empower",
    title: "End-to-end Blockchain-Powered circular economy platform",
    client: "Empower",
    year: "2022",
    role: "Product design",
    summary:
      "Blockchain-powered product passport enabling transparent supply chains and circular economy initiatives.",
    tags: ["Product design", "Marketplace", "UX"],
    category: "UXUI",
    featured: true,
    folder: "/project/empower",
    coverImage: {
      src: "/cover%20image%20for%20project/cover_empower.png",
      alt: "Empower cover image",
    },
    heroImage: {
      src: "/project/empower/hero.jpg",
      alt: "Empower project hero",
    },
    caseStudy: {
      statement: "Build & operate circular supply chains",
      intro:
        "Empower Tracking is a disruptive solution for solving the issue of plastic waste pollution in developing countries and transparency in the recycling industry.\n\nTransaction data is secured by blockchain technology to achieve traceability and immutability. Therefore, the value of recycled plastics is increased, which benefits all levels in the recycling supply chain, especially increasing the incomes of suppliers and waste pickers.\n\nSuch a digital tracking infrastructure helps shape a truly circular economy. Bringing the entire recycling process to a transparent and traceable level helps combat greenwashing while protecting the environment and reducing poverty.",
      productType: [
        "B2B & B2C",
        "SaaS product",
        "Blockchain",
        "Circular economy",
      ],
      capabilities: [
        "UX research",
        "UX Design",
        "Prototyping",
        "Design System",
        "UI Design",
      ],
      designAwards: [
        "iF DESIGN AWARD 2023",
        "UX Design Awards 2023 nomination",
        "Red Dot Design Concept Awards finalist",
        "A' Design UX Design Runner Up",
      ],
      background: {
        title: "Background & Business Opportunity",
        body: "The EU incentivizes businesses at different levels to be part of the circular economy, which means using recycled materials instead of raw materials to minimize material consumption in production and protect the environment.",
        images: [
          {
            src: "/project/empower/background.png",
            alt: "Empower background",
          },
        ],
      },
      challenge: {
        title: "Challenge",
        body: "Trust issue: Raw materials may be labelled as recycled materials due to high demand in the market.\n\nResource: It can be hard to source suppliers and predict production time and budget.",
        images: [
          {
            src: "/project/empower/challenge1.png",
            alt: "Empower challenge 1",
          },
          {
            src: "/project/empower/challenge2.jpeg",
            alt: "Empower challenge 2",
          },
        ],
      },
      approach: {
        title: "Design Process & Approach",
        body: "Considering the confidential nature of the project, I will not show the full design process in my portfolio. Instead, I will outline the challenges I met during the design process and the approaches I used to tackle them.\n\nChallenge 1: Key user? Decision-maker? Or support team?\n\nIn B2B products, it is common to have multiple personas. Some personas are decision-makers who purchase the product but are not the real users. Some are key users of the product, while others act as support teams who maintain the process and keep it running smoothly. Considering these different roles helped me and the wider team make better prioritization decisions.\n\nChallenge 2: Cross-platform\n\nIn addition to designing the company's core products, I was also involved in the design of the company's internal system. Whenever we wanted to implement a new feature, the design task often crossed platforms and required thorough thinking to avoid missing any part that could cause dysfunction in the overall process.\n\nApproach 1: Information architecture\n\nUsing information architecture made it easier to understand where changes would have an impact and to gain an overview of the areas that needed care and updates.\n\nApproach 2: System map\n\nFor B2B products and services, multiple personas are often involved throughout the process. The system map was a tool I used frequently to quickly capture the overall system.\n\nApproach 3: Task flow\n\nI created task flows for each actor in the system map to make sure no necessary step was missed in the overall process.\n\nUser Interface\n\nDesign system: From Figma to Storybook\n\nIt takes time to find a strong component library to work with. The choice depends on the front-end framework and the scale of the product. We started from Material Design, then moved through Vuetify and Vue Material, and eventually chose MWC, Material Web Components, as the foundation of the Empower design system.\n\nTo improve efficiency across the product team and reduce back and forth between the front-end team and designers, we built the component library with Chromatic and viewed it in Storybook.\n\nResponsive design\n\nDue to limited capacity, we started the UI either mobile-first or desktop-first. Once the first version was released, we incrementally applied responsive design across all products.",
        images: [
          {
            src: "/project/empower/approach1.png",
            alt: "Empower approach 1",
          },
          {
            src: "/project/empower/approach2.png",
            alt: "Empower approach 2",
          },
          {
            src: "/project/empower/approach3.png",
            alt: "Empower approach 3",
          },
          {
            src: "/project/empower/approach4.png",
            alt: "Empower approach 4",
          },
        ],
      },
      solution: {
        title: "Solution",
        body: "Solution: Data encrypted in the thorough tracking process\n\n1. Empower Tracking System\n\nEmpower Tracking System is the core product of the entire Empower digital infrastructure. With blockchain technology, the Tracking System opens up several uses both at the waste management infrastructure level and as part of sustainable and traceable supply chains where lack of transparency is a problem. Such global digital tracking infrastructure helps shape a truly circular economy. Retail companies are thus able to prove their use of responsible recycled plastic and show the story behind the products to customers.\n\n2. Empower Marketplace\n\nEmpower Marketplace is for recycled plastic that is fully certified and documented with verified provenance, social impact data, and environmental impact data. It makes it easy to track the source and origin of recycled plastic, bringing transparency to the market.\n\n3. Product Passport\n\nEmpower Product Passport shows customers the environmentally positive journey of products made from recycled materials. It engages customers with a new narrative journey, taking them from the exact cleanup operation that makes up the plastic content to the final destination in their hands.",
        images: [
          {
            src: "/project/empower/solution_trackingsystem.png",
            alt: "Empower tracking system",
          },
          {
            src: "/project/empower/solution_trackingsystem2.png",
            alt: "Empower tracking system 2",
          },
          {
            src: "/project/empower/solution_trackingsystem3.gif",
            alt: "Empower tracking system animation",
          },
          {
            src: "/project/empower/solution_trackingsystem4.png",
            alt: "Empower tracking system 4",
          },
          {
            src: "/project/empower/solution_trackingsyste5.png",
            alt: "Empower tracking system 5",
          },
          {
            src: "/project/empower/solution_trackingsyste6.jpg",
            alt: "Empower tracking system 6",
          },
          {
            src: "/project/empower/solution_marketplace.png",
            alt: "Empower marketplace interface",
          },
          {
            src: "/project/empower/solution_marketplace2.jpg",
            alt: "Empower marketplace product view",
          },
          {
            src: "/project/empower/solution_productpassport.png",
            alt: "Empower product passport",
          },
          {
            src: "/project/empower/solution_productpassport2.jpeg",
            alt: "Empower product passport detail",
          },
          {
            src: "/project/empower/solution_productpassport3.jpg",
            alt: "Empower product passport interface",
          },
        ],
      },
    },
    assetGroups: [
      {
        title: "Background",
        images: [
          {
            src: "/project/empower/background.png",
            alt: "Empower background",
          },
        ],
      },
      {
        title: "Challenge",
        images: [
          {
            src: "/project/empower/challenge1.png",
            alt: "Empower challenge 1",
          },
          {
            src: "/project/empower/challenge2.jpeg",
            alt: "Empower challenge 2",
          },
        ],
      },
      {
        title: "Approach",
        images: [
          {
            src: "/project/empower/approach1.png",
            alt: "Empower approach 1",
          },
          {
            src: "/project/empower/approach2.png",
            alt: "Empower approach 2",
          },
          {
            src: "/project/empower/approach3.png",
            alt: "Empower approach 3",
          },
          {
            src: "/project/empower/approach4.png",
            alt: "Empower approach 4",
          },
        ],
      },
      {
        title: "Solution",
        images: [
          {
            src: "/project/empower/solution_trackingsystem.png",
            alt: "Empower tracking system",
          },
          {
            src: "/project/empower/solution_trackingsystem2.png",
            alt: "Empower tracking system 2",
          },
          {
            src: "/project/empower/solution_trackingsystem3.gif",
            alt: "Empower tracking system animation",
          },
          {
            src: "/project/empower/solution_trackingsystem4.png",
            alt: "Empower tracking system 4",
          },
          {
            src: "/project/empower/solution_trackingsyste5.png",
            alt: "Empower tracking system 5",
          },
          {
            src: "/project/empower/solution_trackingsyste6.jpg",
            alt: "Empower tracking system 6",
          },
          {
            src: "/project/empower/solution_marketplace.png",
            alt: "Empower marketplace interface",
          },
          {
            src: "/project/empower/solution_marketplace2.jpg",
            alt: "Empower marketplace product view",
          },
          {
            src: "/project/empower/solution_productpassport.png",
            alt: "Empower product passport",
          },
          {
            src: "/project/empower/solution_productpassport2.jpeg",
            alt: "Empower product passport detail",
          },
          {
            src: "/project/empower/solution_productpassport3.jpg",
            alt: "Empower product passport interface",
          },
        ],
      },
    ],
  },
  {
    slug: "oceanx",
    title: "Ocean X",
    client: "Ocean X",
    year: "2024",
    role: "Product design",
    summary:
      "ESG analytics platform for drilling companies to monitor emissions, optimize operations, and automate sustainability reporting.",
    tags: ["Product design", "UX", "Interface design"],
    category: "UXUI",
    featured: true,
    folder: "/project/oceanx",
    coverImage: {
      src: "/cover%20image%20for%20project/cover_oceanX.png",
      alt: "Ocean X cover image",
    },
    heroImage: {
      src: "/project/oceanx/hero.png",
      alt: "Ocean X project hero",
    },
    caseStudy: {
      statement: "Reduce energy and emissions through actionable insights",
      intro:
        "Ocean X is an innovative platform built by Esgian for the Oil & Gas sector. It is designed to help operators and rig companies reduce energy consumption and emissions. The product places a strong emphasis on data visualization, allowing users to monitor, analyze, compare, and simulate data to gain actionable insights.\n\nI was the lead product designer, working closely with the core team to build the product from 0 - 1 through a thorough design process. This is a long-term, ongoing project, with a total design time of approximately 9 months so far.",
      productType: ["B2B", "SaaS product", "Data visualization", "Dashboard"],
      capabilities: [
        "UX strategy",
        "UX research",
        "UX/UI Design",
        "Prototyping",
        "Usability testing",
        "Design System",
      ],
      designAwards: ["iF Design Award 2025"],
      background: {
        title: "Background & Business Opportunity",
        body: "With the EU's latest ESG directives setting stricter requirements for sustainability reporting, companies face growing pressure to measure and reduce their environmental footprint. Ocean X was designed to meet this challenge, providing the oil and gas industry with powerful tools to visualize data, track performance, and make informed decisions that align with ESG goals.",
        images: [
          {
            src: "/project/oceanx/background1.png",
            alt: "Ocean X background 1",
          },
          {
            src: "/project/oceanx/background2.png",
            alt: "Ocean X background 2",
          },
        ],
      },
      challenge: {
        title: "Challenge",
        body: "Working closely with the core team, I led the design process for Ocean X built entirely from scratch. As it was a pioneering solution with few comparable products in the market, this required a deep understanding of a highly complex context in order to deliver a product that feels simple and intuitive to use.\n\nWhile SaaS products are inherently complex, the platform is heavily focused on data visualization. Therefore, providing precise information and ensuring ease of use is key to its success. A big part of my role as a designer for this task was to define user needs, clarify the purpose of the dashboard, extract relevant information, determine the optimal interactions, and design the most effective way to present data. I also collaborated closely with the front-end team to figure out implementable solutions that balance usability and technical feasibility.",
        images: [
          {
            src: "/project/oceanx/challenge.png",
            alt: "Ocean X challenge",
          },
        ],
      },
      approach: {
        title: "Design Process & Approach",
        body: "The design journey involved strategic brainstorming and workshops, translating abstract concepts into tangible solutions, prioritizing core features, and rapidly iterating to deliver a functional and intuitive product.\n\nThe process adopted a user-centered design approach, aiming to gain a holistic understanding of the big picture by mapping out the lifecycle map, stakeholder map, personas, and user journeys. Since this was a brand-new project, I leveraged information architecture and user flows to create clear navigation and ensure the product could scale effectively.\n\nFor a Long-Term Evolving Product\n\nThis project is not a one-off initiative, but rather a multi-phase, evolving product. To deliver the most effective design proposals, different design methods were applied at different stages.\n\nAs the product matured and required more detailed refinement, we conducted in-depth research to better understand the client organizations. This involved mapping the internal hierarchy of the users' companies and gaining insights into their roles, workflows, and responsibilities. These findings enabled us to refine the design to meet real-world operational needs more precisely.",
        images: [
          {
            src: "/project/oceanx/designprocess1.png",
            alt: "Ocean X design process 1",
          },
          {
            src: "/project/oceanx/designprocess2.png",
            alt: "Ocean X design process 2",
          },
        ],
      },
      solution: {
        title: "Solution",
        body: "The final direction brings key product views into a cleaner interface system, balancing high-level orientation with detailed interaction moments.",
        images: [
          {
            src: "/project/oceanx/Solution1.png",
            alt: "Ocean X solution 1",
          },
          {
            src: "/project/oceanx/Solution2.png",
            alt: "Ocean X solution 2",
          },
          {
            src: "/project/oceanx/Solution3.gif",
            alt: "Ocean X solution animation",
          },
          {
            src: "/project/oceanx/Solution4.png",
            alt: "Ocean X solution 4",
          },
        ],
      },
      outcome: {
        title: "Outcome",
        body: "The platform is currently in pilot with multiple drilling companies in Norway and the Middle East and has won the iF Design Award 2025, demonstrating recognition from both users and the industry.",
      },
    },
    assetGroups: [
      {
        title: "Background",
        images: [
          {
            src: "/project/oceanx/background1.png",
            alt: "Ocean X background 1",
          },
          {
            src: "/project/oceanx/background2.png",
            alt: "Ocean X background 2",
          },
        ],
      },
      {
        title: "Challenge",
        images: [
          {
            src: "/project/oceanx/challenge.png",
            alt: "Ocean X challenge",
          },
        ],
      },
      {
        title: "Approach",
        images: [
          {
            src: "/project/oceanx/designprocess1.png",
            alt: "Ocean X design process 1",
          },
          {
            src: "/project/oceanx/designprocess2.png",
            alt: "Ocean X design process 2",
          },
        ],
      },
      {
        title: "Design",
        images: [
          {
            src: "/project/oceanx/Solution1.png",
            alt: "Ocean X solution 1",
          },
          {
            src: "/project/oceanx/Solution2.png",
            alt: "Ocean X solution 2",
          },
          {
            src: "/project/oceanx/Solution3.gif",
            alt: "Ocean X solution animation",
          },
          {
            src: "/project/oceanx/Solution4.png",
            alt: "Ocean X solution 4",
          },
        ],
      },
    ],
  },
  {
    slug: "shipping",
    title: "SaaS-based analytics tool for shipping",
    client: "Shipping",
    year: "2024",
    role: "Product design",
    summary:
      "Fleet intelligence platform helping operators benchmark voyages, analyze performance, and reduce operational costs.",
    tags: ["Product design", "Shipping", "Analytics"],
    category: "UXUI",
    featured: true,
    folder: "/project/shipping",
    coverImage: {
      src: "/cover%20image%20for%20project/shipping_cover.png",
      alt: "Shipping cover image",
    },
    heroImage: {
      src: "/project/shipping/hero.png",
      alt: "Shipping project hero",
    },
    caseStudy: {
      statement:
        "A leading voyage benchmarking tool for comparing voyages across shipping lines",
      intro:
        "Esgian Shipping Analytics offers detailed voyage and emission data, enabling users to quickly understand market trends, calculate emissions and ETS costs for completed voyages, and generate reports.",
      productType: [
        "B2B",
        "SaaS product",
        "Analytical tool",
        "Data visualization",
      ],
      capabilities: [
        "UX strategy",
        "UX research",
        "UX/UI Design",
        "Prototyping",
        "Usability testing",
        "Design System",
      ],
      designAwards: ["iF Design Award 2025"],
      background: {
        title: "Background & Business Opportunity",
        body: "To reduce emissions, the EU has introduced the ETS policy for shipping. Industry stakeholders are now seeking tools and insights to optimize their fleets, cut emissions, and reduce ETS-related costs.\n\nThe Esgian shipping team focuses on a niche market, aiming to build a leading benchmarking tool for shipping clients. The tool provides actionable insights on voyages, emissions, and ETS costs for RoRo and MPP shipping.",
        images: [
          {
            src: "/project/shipping/background.jpeg",
            alt: "Shipping project background",
          },
        ],
      },
      challenge: {
        title: "Challenge",
        body: "The task was to redesign the existing website and introduce new features. The structure of the current website could no longer accommodate the team's expanding features and functionality. The design challenge was to propose a more scalable structure and clear navigation system, along with improved data visualization to effectively present complex information.\n\nThe information encompassed four main information assets: voyage, port, operator, and vessel. The product aimed to provide relevant information to primary users, including operators and cargo owners, helping them access real-time data and generate graphs or reports, stay updated with market trends, compare horizontally and vertically to position themselves on the competitive map, and simulate parameters to explore optimal solutions.",
      },
      approach: {
        title: "Design Process & Approach",
        body: "The design process was intensive and rapid, including research, wireframing, prototyping, testing, and validation, both internally and through client meetings.\n\nA key part of the approach was creating a scalable information structure for voyage, port, operator, and vessel data. The work focused on making complex shipping and emissions data easier to navigate, compare, and turn into actionable insight.",
        images: [
          {
            src: "/project/shipping/process1.png",
            alt: "Shipping project process",
          },
        ],
      },
      solution: {
        title: "Solution",
        body: "The final product direction introduced clearer navigation, improved data visualization, and reporting tools that support voyage benchmarking, emissions calculation, ETS cost analysis, and market comparison.",
        images: [
          {
            src: "/project/shipping/product1.png",
            alt: "Shipping product screen 1",
          },
          {
            src: "/project/shipping/product2.png",
            alt: "Shipping product screen 2",
          },
        ],
      },
      outcome: {
        title: "Outcome",
        body: "The project received strong positive feedback internally. The design also received the prestigious iF Design Award 2025, recognizing its functionality, usability, and impact.",
      },
    },
    assetGroups: [
      {
        title: "Overview",
        images: [
          {
            src: "/project/shipping/background.jpeg",
            alt: "Shipping project background",
          },
          {
            src: "/project/shipping/hero.png",
            alt: "Shipping project hero",
          },
        ],
      },
      {
        title: "Process",
        images: [
          {
            src: "/project/shipping/process1.png",
            alt: "Shipping project process",
          },
        ],
      },
      {
        title: "Product",
        images: [
          {
            src: "/project/shipping/product1.png",
            alt: "Shipping product screen 1",
          },
          {
            src: "/project/shipping/product2.png",
            alt: "Shipping product screen 2",
          },
        ],
      },
    ],
  },
  {
    slug: "solar-panel-app",
    title: "Blockchain crowdfunding APP for clean solar energy",
    client: "Soliga+",
    year: "2022",
    role: "Concept design",
    summary:
      "A Soliga+ concept for addressing climate change through transparent renewable energy participation.",
    tags: ["Concept design", "Solar power", "Blockchain"],
    category: "UXUI",
    folder: "/project/solar-panel-app",
    coverImage: {
      src: "/cover%20image%20for%20project/solar%20panel%20app_cover.png",
      alt: "Solar Panel App cover image",
    },
    heroImage: {
      src: "/project/solar-panel-app/hero.png",
      alt: "Solar Panel App hero",
    },
    caseStudy: {
      statement: "Address climate change in a direct and transparent way",
      intro:
        "Soliga+ lets people address climate change in a direct and transparent way. With the help of blockchain technology, the product explores disruptive transparency and direct CO2 emission reduction tracking.\n\nBy continuously feeding more clean energy into grids around the world, the concept supports the transition away from dirty energy while also encouraging the democratization and decentralization of renewable energy production.",
      productType: [
        "B2C",
        "SaaS product",
        "Solar power",
        "Blockchain crowdsourcing",
      ],
      capabilities: ["Concept Design", "Prototyping", "Wireframing"],
      designAwards: [
        "iF DESIGN AWARD 2023",
        "Red Dot Design Concept Awards 2023 finalist",
      ],
      background: {
        title: "Background & Business Opportunity",
        body: "The transition to renewable energy requires direct participation from more people and communities. Soliga+ explores how a digital product can make renewable energy contribution more transparent, accessible, and traceable by connecting solar power participation with visible environmental impact.",
        images: [
          {
            src: "/project/solar-panel-app/background.png",
            alt: "Solar Panel App background",
          },
        ],
      },
      challenge: {
        title: "Challenge",
        body: "The design challenge was to communicate a complex system involving solar power, blockchain, crowdsourcing, and CO2 reduction in a way that feels simple and trustworthy for everyday users.",
      },
      approach: {
        title: "Design Process & Approach",
        body: "The concept focused on simplifying the product narrative and creating a clear user journey around participation, contribution, and visible environmental impact. Wireframing and prototyping were used to test how users could understand the value of contributing clean energy and tracking its effect over time.",
      },
      solution: {
        title: "Solution",
        body: "The final concept presents Soliga+ as a transparent solar power participation platform. It helps users understand how their contribution supports clean energy production, tracks direct CO2 emission reduction, and connects individual action to a broader decentralized renewable energy system.",
        images: [
          {
            src: "/project/solar-panel-app/product1.png",
            alt: "Solar Panel App product screen 1",
          },
          {
            src: "/project/solar-panel-app/product2.png",
            alt: "Solar Panel App product screen 2",
          },
        ],
      },
      outcome: {
        title: "Outcome",
        body: "The concept received the iF DESIGN AWARD 2023 and was a Red Dot Design Concept Awards 2023 finalist.",
      },
    },
    assetGroups: [
      {
        title: "Overview",
        images: [
          {
            src: "/project/solar-panel-app/background.png",
            alt: "Solar Panel App background",
          },
          {
            src: "/project/solar-panel-app/hero.png",
            alt: "Solar Panel App hero",
          },
        ],
      },
      {
        title: "Product",
        images: [
          {
            src: "/project/solar-panel-app/product1.png",
            alt: "Solar Panel App product screen 1",
          },
          {
            src: "/project/solar-panel-app/product2.png",
            alt: "Solar Panel App product screen 2",
          },
        ],
      },
    ],
  },
  {
    slug: "wind-farm",
    title: "Analytics platform for the offshore wind",
    client: "Wind Analytics",
    year: "2023",
    role: "Product design",
    summary:
      "An analytics platform for offshore wind development, helping teams explore spatial data, monitor project activity, and make informed decisions throughout the planning process.",
    tags: ["Product design", "Energy", "Operations"],
    category: "UXUI",
    folder: "/project/wind-farm",
    coverImage: {
      src: "/cover%20image%20for%20project/windfarm_cover.png",
      alt: "Wind Analytics cover image",
    },
    heroImage: {
      src: "/project/wind-farm/hero.png",
      alt: "Wind Analytics project hero",
    },
    caseStudy: {
      statement:
        "A comprehensive analytics platform that structures the global offshore wind market and provides high-quality data",
      intro:
        "Wind Analytics provides exclusive offshore wind-related news, commentary, and data that benefit stakeholders including wind farm developers, vessel operators, and equipment manufacturers, helping them better optimize their operations.\n\nBy closing the knowledge gap, Wind Analytics encourages businesses at different levels to be part of the offshore wind industry, generate more green energy, boost the renewable energy industry, and act against climate change.",
      productType: [
        "B2B",
        "SaaS product",
        "Analytical tool",
        "Data visualization",
      ],
      capabilities: [
        "UX strategy",
        "UX research",
        "UX/UI Design",
        "Prototyping",
        "Usability testing",
        "Design System",
      ],
      designAwards: ["iF Design Award 2023"],
      background: {
        title: "Background & Business Opportunity",
        body: "This project is driven by a forward-looking vision aligned with Europe's energy and environmental priorities. With the EU's increasingly stringent carbon emission targets and the growing demand for renewable energy sources, wind power is rapidly becoming a cornerstone of the continent's energy transition. Recognizing this market potential, the company is investing in a data-driven solution to support the development of wind energy across Europe and globally.\n\nCurrently, the wind development market faces several inefficiencies. Project-related information is often scattered across multiple sources, requiring developers to spend a significant amount of time searching for relevant data. In addition, there is no centralized platform for connecting with suppliers, which slows down communication and decision-making.\n\nThe Wind Analytics project addresses these challenges by offering an all-in-one consulting and data platform. It provides stage-specific insights and streamlines access to key information and stakeholders, helping wind developers plan more effectively, bid more competitively, and engage with suppliers more efficiently.",
        images: [
          {
            src: "/project/wind-farm/background.webp",
            alt: "Wind Farm background",
          },
          {
            src: "/project/wind-farm/overview.png",
            alt: "Wind Farm overview",
          },
        ],
      },
      challenge: {
        title: "Challenge",
        body: "The platform covers all key stages of the wind farm lifecycle, from tendering and bidding rounds to installation, operation, and decommissioning. This broad scope involves numerous steps, stakeholders, and complex data. The main challenge was to make this large-scale, multi-layered information accessible and actionable for different user types and use cases.",
        images: [
          {
            src: "/project/wind-farm/process1.png",
            alt: "Wind Farm process step 1",
          },
        ],
      },
      approach: {
        title: "Design Process & Approach",
        body: "Through a series of UX workshops with the core team, I mapped out the full lifecycle, identified key personas, and defined their needs. A major part of the work involved organizing scattered information and establishing a clear structure. Our solution centered on an interactive map that visualizes all relevant data layers, enabling users to easily navigate across stages and access the right level of detail.",
        images: [
          {
            src: "/project/wind-farm/process2.png",
            alt: "Wind Farm process step 2",
          },
          {
            src: "/project/wind-farm/process3.png",
            alt: "Wind Farm process step 3",
          },
          {
            src: "/project/wind-farm/process4.png",
            alt: "Wind Farm process step 4",
          },
        ],
      },
      solution: {
        title: "Solution",
        body: "The product brings offshore wind market information into a structured analytics platform, using interactive maps, lifecycle-based views, and data visualization to help users navigate complex market information and make better decisions.",
        images: [
          {
            src: "/project/wind-farm/product%20.png",
            alt: "Wind Farm product view",
          },
        ],
      },
      outcome: {
        title: "Outcome",
        body: "The project received strong positive feedback internally. The design also received the prestigious iF Design Award 2023, recognizing its functionality, usability, and impact.",
      },
    },
    assetGroups: [
      {
        title: "Overview",
        images: [
          {
            src: "/project/wind-farm/background.webp",
            alt: "Wind Farm background",
          },
          {
            src: "/project/wind-farm/hero.png",
            alt: "Wind Farm hero",
          },
          {
            src: "/project/wind-farm/overview.png",
            alt: "Wind Farm overview",
          },
        ],
      },
      {
        title: "Process",
        images: [
          {
            src: "/project/wind-farm/process1.png",
            alt: "Wind Farm process step 1",
          },
          {
            src: "/project/wind-farm/process2.png",
            alt: "Wind Farm process step 2",
          },
          {
            src: "/project/wind-farm/process3.png",
            alt: "Wind Farm process step 3",
          },
          {
            src: "/project/wind-farm/process4.png",
            alt: "Wind Farm process step 4",
          },
        ],
      },
      {
        title: "Product",
        images: [
          {
            src: "/project/wind-farm/product%20.png",
            alt: "Wind Farm product view",
          },
        ],
      },
    ],
  },
] satisfies Project[];

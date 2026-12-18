export const content = {
  name: "Mohamed Ali Atouhami",
  shortName: "Atouhami",
  role: "Full-stack developer",
  location: "Morocco",
  summary: "I build web products from the interface to the database.",
  bio: "I'm a Full Stack Web Developer with a background in Computer Science and hands-on experience building web applications. I enjoy turning ideas into practical digital solutions, from intuitive interfaces to robust backend systems.",
  about: {
    eyebrow: "Introduction",
    title: "About me",
    cards: [
      {
        title: "Languages",
        description: "JavaScript, React, Next.js, Vue, Node.js, Express, PHP, Laravel.",
      },
      {
        title: "Education",
        description: "Génie informatique, ENSA.",
      },
      {
        title: "Projects",
        description: "More than four products.",
      },
    ],
    toolsTitle: "Tools I use",
    tools: ["VS Code", "GitHub", "Postman", "PostgreSQL", "Docker"],
  },
  portrait: {
    src: "/images/portrait.jpg",
    alt: "Mohamed Ali Atouhami",
  },
  aboutImage: {
    src: "/images/about.jpeg",
    alt: "Mohamed Ali Atouhami",
  },
  cv: "/mohamed_ali's_cv.pdf",
  contactLead: {
    eyebrow: "Connect with me",
    title: "Get in touch",
    text: "I would love to hear from you. If you have a question or a project in mind, use the form below.",
  },
  contact: {
    email: "mohamedaliatouhami2002@gmail.com",
    whatsapp: "+212 707 582 164",
    whatsappHref: "https://wa.me/212707582164",
    github: "mohamed-ali-atouhami",
    githubHref: "https://github.com/mohamed-ali-atouhami",
    linkedin: "mohamed-ali-atouhami",
    linkedinHref: "https://linkedin.com/in/mohamed-ali-atouhami",
  },
  nav: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Contact", href: "/#contact" },
  ],
  services: [
    {
      title: "Frontend",
      description: "Interfaces with React, Next.js, and Vue.",
    },
    {
      title: "Backend",
      description: "APIs and application logic with Node, Laravel, and Spring Boot.",
    },
    {
      title: "Data",
      description: "MySQL, PostgreSQL, and MongoDB, from the schema to the queries.",
    },
  ],
  projects: [
    {
      slug: "minimarket",
      title: "MiniMarket",
      description: "Shop stock and sales.",
      details: "A point-of-sale and stock system for a small shop. It covers products, barcode purchases, the cash register, credit sales, stock history, and reports.",
      image: "/images/Login_mini_market.jpg",
      imageAlt: "MiniMarket login screen",
      gallery: [
        {
          src: "/images/minimarket/admin_dashboard_mini_market.jpg",
          alt: "MiniMarket admin dashboard",
          caption:
            "Admin dashboard with sales overview, low-stock alerts, and quick access to the main modules.",
        },
        {
          src: "/images/minimarket/admin_POS_miniMarket.jpg",
          alt: "MiniMarket point of sale",
          caption:
            "Point of sale screen for ringing up products, applying the cart, and completing a sale.",
        },
        {
          src: "/images/minimarket/cashier_dashboard.jpg",
          alt: "MiniMarket cashier dashboard",
          caption:
            "Cashier workspace focused on daily sales tasks without the full admin controls.",
        },
        {
          src: "/images/minimarket/admin_caisse_mini_market.jpg",
          alt: "MiniMarket cash register overview",
          caption:
            "Cash register sessions list so the shop can track opening balances and closed tills.",
        },
        {
          src: "/images/minimarket/admin_opened_caisse_minimarket.jpg",
          alt: "MiniMarket open cash register session",
          caption:
            "An open cash session with the opening amount and live activity for the current till.",
        },
        {
          src: "/images/minimarket/receipt_example.jpg",
          alt: "MiniMarket receipt example",
          caption:
            "Printed receipt example after a sale, with the items and totals the customer receives.",
        },
        {
          src: "/images/minimarket/admin_products.jpg",
          alt: "MiniMarket products page",
          caption:
            "Product catalog where items, prices, and barcode details are managed.",
        },
        {
          src: "/images/minimarket/admin_categories.jpg",
          alt: "MiniMarket categories page",
          caption:
            "Category list used to group products and keep the catalog organized.",
        },
        {
          src: "/images/minimarket/admin_suppliers.jpg",
          alt: "MiniMarket suppliers page",
          caption:
            "Suppliers directory for the vendors that restock the shop.",
        },
        {
          src: "/images/minimarket/admin_purchase_page.jpg",
          alt: "MiniMarket purchase page",
          caption:
            "Purchase page for recording stock bought from suppliers.",
        },
        {
          src: "/images/minimarket/admin_newDelivery.jpg",
          alt: "MiniMarket new delivery page",
          caption:
            "New delivery form to receive goods and update inventory when stock arrives.",
        },
        {
          src: "/images/minimarket/admin_stock.jpg",
          alt: "MiniMarket stock page",
          caption:
            "Current stock levels so the shop can see what is available on the shelves.",
        },
        {
          src: "/images/minimarket/admin_stockHistory_Movements.jpg",
          alt: "MiniMarket stock history and movements",
          caption:
            "Stock history and movements showing what entered or left inventory over time.",
        },
        {
          src: "/images/minimarket/credit_page.jpg",
          alt: "MiniMarket credit sales page",
          caption:
            "Credit sales page for customers who buy now and pay later.",
        },
        {
          src: "/images/minimarket/paid_credit_minimarket.jpg",
          alt: "MiniMarket paid credit page",
          caption:
            "Paid credit records that track which credit balances have been settled.",
        },
        {
          src: "/images/minimarket/returns_refundCash.jpg",
          alt: "MiniMarket returns and cash refund",
          caption:
            "Returns flow with cash refund when a customer brings a product back.",
        },
        {
          src: "/images/minimarket/retun_product_replace.jpg",
          alt: "MiniMarket product return and replace",
          caption:
            "Return and replace flow when the customer swaps a product instead of taking cash.",
        },
        {
          src: "/images/minimarket/admin_reports.jpg",
          alt: "MiniMarket reports page",
          caption:
            "Reports page for sales and stock summaries the owner can review.",
        },
        {
          src: "/images/minimarket/admin_users.jpg",
          alt: "MiniMarket users page",
          caption:
            "Users page for managing admin and cashier accounts.",
        },
        {
          src: "/images/minimarket/admin_settings.jpg",
          alt: "MiniMarket settings page",
          caption:
            "Settings page for shop preferences and system configuration.",
        },
        {
          src: "/images/minimarket/profile_page.jpg",
          alt: "MiniMarket profile page",
          caption:
            "Profile page where the signed-in user can review their account details.",
        },
      ],
    },
    {
      slug: "gestion-de-stock",
      title: "Gestion de Stock",
      description: "Stock and deliveries.",
      details: "A stock management app focused on inventory levels and deliveries. It helps track what is in stock, what moves in and out, and keeps delivery activity visible so the warehouse stays organized.",
      image: "/images/stock.png",
      imageAlt: "Stock management dashboard",
      gallery: [
        {
          src: "/images/stock.png",
          alt: "Stock management dashboard",
          caption: "Stock dashboard for inventory levels and delivery activity.",
        },
      ],
    },
    {
      slug: "transport",
      title: "Transport",
      description: "Trips and tracking.",
      details:
        "Transport Management System (TMS) is a web app for logistics operations. Admins manage users, trips, vehicles, and expenses; drivers update trip status and report issues; clients request and track shipments. It includes role-based access, in-app notifications, image uploads, and an admin dashboard with live stats.",
      image: "/images/admin_dahboard.jpg",
      imageAlt: "Transport admin dashboard",
      href: "https://transport-management-system-tms-phi.vercel.app/",
      demoLogin: {
        username: "owner",
        password: "owner@owner1234",
      },
      gallery: [
        {
          src: "/images/TMS/admin_users.jpg",
          alt: "Transport admin users page",
          caption:
            "Admin users page for managing drivers, clients, and staff accounts.",
        },
        {
          src: "/images/TMS/admin_driver_details.jpg",
          alt: "Transport admin driver details",
          caption:
            "Driver details view with profile data and assignment information.",
        },
        {
          src: "/images/TMS/admin_client_details.jpg",
          alt: "Transport admin client details",
          caption:
            "Client details view for company contacts and shipping accounts.",
        },
        {
          src: "/images/TMS/admin_vehicle_detail.jpg",
          alt: "Transport admin vehicle details",
          caption:
            "Vehicle details page for fleet info, status, and related trips.",
        },
        {
          src: "/images/TMS/admin_trip_detail.jpg",
          alt: "Transport admin trip details",
          caption:
            "Admin trip detail with route, schedule, and assigned resources.",
        },
        {
          src: "/images/TMS/admin_shipment_detail.jpg",
          alt: "Transport admin shipment details",
          caption:
            "Shipment detail for tracking consignments from pickup to delivery.",
        },
        {
          src: "/images/TMS/admin_notification.jpg",
          alt: "Transport admin notifications",
          caption:
            "Admin notifications for trip updates, alerts, and system events.",
        },
        {
          src: "/images/TMS/driver_dashboard.jpg",
          alt: "Transport driver dashboard",
          caption:
            "Driver dashboard with the trips and tasks assigned for the day.",
        },
        {
          src: "/images/TMS/driver_trips.jpg",
          alt: "Transport driver trips",
          caption:
            "Driver trips list so drivers can open and follow their routes.",
        },
        {
          src: "/images/TMS/driver_shipments.jpg",
          alt: "Transport driver shipments",
          caption:
            "Driver shipments view for the packages linked to each trip.",
        },
        {
          src: "/images/TMS/client_dashboard.jpg",
          alt: "Transport client dashboard",
          caption:
            "Client dashboard for an overview of trips and shipment activity.",
        },
        {
          src: "/images/TMS/client_trip_detail.jpg",
          alt: "Transport client trip details",
          caption:
            "Client trip detail so customers can follow a shipment journey.",
        },
        {
          src: "/images/TMS/client_shipment_details.jpg",
          alt: "Transport client shipment details",
          caption:
            "Client shipment details with status and delivery information.",
        },
      ],
    },
    {
      slug: "school",
      title: "School",
      description: "School records.",
      details: "A school records app for keeping student and academic information organized. It focuses on clear record-keeping so staff can find and update school data without digging through scattered files.",
      image: "/images/school.jpg",
      imageAlt: "School management illustration",
      gallery: [
        {
          src: "/images/school.jpg",
          alt: "School management illustration",
          caption: "School records view for student and academic information.",
        },
      ],
    },
  ] satisfies readonly Project[],
} as const

export type ProjectImage = {
  src: string
  alt: string
  caption: string
  eyebrow?: string
  title?: string
}

export type Project = {
  slug: string
  title: string
  description: string
  details: string
  image: string
  imageAlt: string
  gallery: readonly ProjectImage[]
  href?: string
  demoLogin?: {
    username: string
    password: string
  }
}

export function getProjectBySlug(slug: string) {
  return content.projects.find((project) => project.slug === slug)
}

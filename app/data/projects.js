export const projects = [
  {
    id: 1,
    slug: "energy-saving-label-no-5",
    title: "Energy Saving Label No. 5 System",
    description:
      "A digital platform for managing Thailand's Energy Saving Label No. 5 application process.",
    image: "/images/projects/energy-saving-label-no-5/energy-saving-hero.svg",
    role: "UX/UI Designer & Front-end Developer",
    to: "/projects/energy-saving-label-no-5",
    technologies: [
      "Figma",
      "Flowbite",
      "Nuxt.js",
      "Tailwind CSS",
      "JavaScript",
    ],
    featured: true,

    detail: {
      // ======================================
      // 01. PROJECT OVERVIEW
      // ======================================
      date: "June 4 – November 27, 2026",
      subtitle: "Internship at Course Square Co.",
      organization: "Course Square Co.",
      role: "UX/UI Designer & Front-end Developer",
      cover: "/images/projects/energy-saving-label-no-5/energy-saving-hero.svg",

      // ======================================
      // 02. ABOUT PROJECT
      // ======================================
      about: [
        "The Energy Saving Label No. 5 System is a digital platform designed to support the application and management of Thailand's energy efficiency labels.",
        "The project aims to replace a manual, document-heavy application process with a centralized digital workflow, making it easier to organize application information and navigate the required review stages.",
      ],

      // ======================================
      // TARGET USERS / ACTORS
      // ======================================
      actors: [
        "Entrepreneurs",
        "DEDE Officers",
        "Printing Houses",
        "Public Users",
      ],

      // ======================================
      // 03. PROBLEM STATEMENT
      // ======================================
      problems: [
        {
          title: "Manual Documentation",
          description:
            "Entrepreneurs had to gather product details and supporting documents manually.",
        },
        {
          title: "Missing Information",
          description:
            "Manual submissions could result in incomplete information and additional verification work.",
        },
        {
          title: "Multiple Approval Stages",
          description:
            "Applications required review and approval before labels could be printed.",
        },
        {
          title: "Fragmented Records",
          description:
            "Managing application information without a centralized digital system was inconvenient.",
        },
      ],

      // ======================================
      // 04. PROJECT OBJECTIVES
      // ======================================
      objectives: [
        "Move the label application process from manual submissions to a digital system.",
        "Make the application process more convenient for users.",
        "Centralize the collection and management of label application information.",
      ],

      // ======================================
      // 05. MY ROLE & RESPONSIBILITIES
      // ======================================
      responsibilities: [
        {
          title: "UX/UI Design",
          items: [
            "Designed interfaces based on requirements and system workflows.",
            "Created interactive prototypes in Figma.",
            "Used Flowbite as a design system reference.",
            "Maintained visual consistency across different user roles.",
          ],
        },
        {
          title: "Front-end Development",
          items: [
            "Developed assigned front-end features using Nuxt.js and JavaScript.",
            "Implemented interfaces with Tailwind CSS.",
            "Coordinated tasks and communication using ClickUp and Google Chat.",
          ],
        },
      ],

      // ======================================
      // 06. DESIGN CHALLENGES
      // ======================================
      challenges: [
        {
          title: "Complex Application Logic",
          description:
            "Each application contains multiple stages, from establishment verification to label collection.",
        },
        {
          title: "Multiple User Roles",
          description:
            "The system serves entrepreneurs, DEDE officers, printing houses, and public users while requiring consistent interfaces.",
        },
        {
          title: "Additional Label Quotas",
          description:
            "Completed applications must still support requests for additional label quotas within the original application.",
        },
      ],

      // ======================================
      // 07. KEY DESIGN SOLUTIONS
      // ======================================
      solutions: [
        {
          title: "Tab-Based Workflow",
          description:
            "Organized application stages into tabs to make each section easier to understand and manage.",
        },
        {
          title: "Consistent Interface",
          description:
            "Applied shared UI patterns across different actor-specific interfaces.",
        },
        {
          title: "Support for Repeat Requests",
          description:
            "Considered the additional-quota workflow within the existing application structure.",
        },
      ],

      // ======================================
      // 08. USER FLOW
      // ======================================
      userflow: {
        description:
          "An application progresses through establishment verification, product information, artwork review, and label collection. After completing these stages, the same application can support an additional label quota request.",

        steps: [
          "Establishment Verification",
          "Product Information",
          "Artwork Review",
          "Label Collection",
          "Additional Label Quota",
        ],

        // ======================================
        // EXAMPLE: PRODUCT REGISTRATION FLOW
        // ======================================
        example: {
          title: "Product Registration Flow",

          description:
            "The Energy Saving Label No. 5 System consists of multiple interconnected workflows across different user roles. To provide a closer look at the user experience, this section focuses on the Product Registration Flow as a representative example.",

          overview:
            "This flow illustrates how entrepreneurs navigate the product registration process, from entering product information to submitting the required details. The user flow diagram outlines the process, while the interactive prototype demonstrates the intended interface interactions.",

          // BaseImageSlot.vue
          image: {
            src: "/images/projects/energy-saving-label-no-5/user-flow-product-register.svg",
            label: "Product Registration User Flow",
            hint: "Product registration user flow diagram",
          },

          // BaseVideoSlot.vue
          video: {
            type: "youtube",
            id: "DsDjHiGbSsI",
            title: "Product Registration Interactive Prototype Demo",
            hint: "Product registration interactive prototype demonstration",
          },
        },
      },

      // ======================================
      // 09. PROJECT GALLERY
      // ======================================
      // ใช้ร่วมกับ BaseImageSlot.vue
      //
      // หากยังไม่มีรูปภาพ:
      // src: ""
      //
      // เมื่อมีรูปภาพ:
      // src: "/images/projects/..."
      // ======================================
      gallery: {
        // --------------------------------------
        // ABOUT PROJECT
        // --------------------------------------
        overview: {
          src: "/images/projects/energy-saving-label-no-5/use-case-diagram.svg",
          label: "Use Case Diagram",
          hint: "Suggested: a wide screenshot showing the main interface",
        },

        // --------------------------------------
        // PROBLEM STATEMENT
        // --------------------------------------
        painPoints: {
          src: "/images/projects/energy-saving-label-no-5/manual-process.svg",
          label: "Previous process / problem context",
          hint: "Suggested: a before-process diagram or anonymized workflow",
        },

        // --------------------------------------
        // MY ROLE & RESPONSIBILITIES
        // --------------------------------------
        prototype: {
          src: "/images/projects/energy-saving-label-no-5/responsibilities.svg",
          label: "Figma prototype",
          hint: "Suggested: a collage of key prototype screens",
        },

        // --------------------------------------
        // USER FLOW (OPTIONAL)
        // --------------------------------------
        workflow: {
          src: "",
          label: "Application user flow",
          hint: "Suggested: the full user-flow diagram",
        },

        // --------------------------------------
        // KEY DESIGN SOLUTION 01
        // --------------------------------------
        tabs: {
          src: "/images/projects/energy-saving-label-no-5/tab-based-workflow.gif",
          label: "Tab-based application interface",
          hint: "Suggested: screenshot showing the application stages",
        },

        // --------------------------------------
        // KEY DESIGN SOLUTION 02
        // --------------------------------------
        roles: {
          src: "/images/projects/energy-saving-label-no-5/multi-actor-interface.svg",
          label: "Interfaces for different user roles",
          hint: "Suggested: two or three screens side by side",
        },

        // --------------------------------------
        // KEY DESIGN SOLUTION 03
        // --------------------------------------
        quota: {
          src: "",
          label: "Additional label quota flow",
          hint: "Suggested: the additional-quota request screen",
        },
      },

      // ======================================
      // 10. TOOLS & TECHNOLOGIES
      // ======================================
      tools: [
        "Figma",
        "Flowbite",
        "Google Sheets",
        "Nuxt.js",
        "Tailwind CSS",
        "JavaScript",
        "ClickUp",
        "Google Chat",
      ],
    },
  },

  // ======================================
  // PROJECT 02: SADUAKSAK
  // ======================================
  // {
  //   id: 2,
  //   slug: "saduaksak",
  //   title: "SaduakSak Mobile Application",
  //   description:
  //     "A laundry tracking application featuring real-time machine monitoring and a standardized set of rules for handling laundry left in machines.",
  //   image: "/images/projects/saduaksak.svg",
  //   to: "/projects/saduaksak",
  //   featured: true,
  // },

  // ======================================
  // PROJECT 03: TAXMAI
  // ======================================
  // {
  //   id: 3,
  //   slug: "taxmai",
  //   title: "TaxMai Mobile Application",
  //   description:
  //     "A personal tax assistant application that helps users calculate their taxes and manage tax deductions.",
  //   image: "/images/projects/taxmai.svg",
  //   to: "/projects/taxmai",
  //   featured: true,
  // },
];

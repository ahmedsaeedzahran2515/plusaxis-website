import type { Planner } from "./types";
export const plannerEn: Planner = {
  h1: "Plan the first version of your project",
  lead: "Make a few choices and get the screens to start with, what can wait and what to prepare.",
  homeTitle: "Not sure where to start?",
  homeText: "Four choices give you the scope of a first version and what to prepare before you ask for a quote.",
  open: "Plan your project",
  kind: "What type of project is it?",
  users: "Who will use it?",
  usersHint: "Each type of user adds screens and permissions.",
  place: "Where will it run?",
  needs: "Does it need any of these?",
  needsHint: "Choose what you cannot launch without.",
  userNames: {
    customer: "Customers",
    staff: "Staff",
    manager: "Managers"
  },
  places: {
    web: "On the web",
    mobile: "Mobile app",
    both: "Both"
  },
  kinds: {
    store: {
      name: "Online store",
      screens: {
        customer: ["Product list and search", "Product page", "Cart and checkout"],
        staff: ["Orders and their status", "Packing an order"],
        manager: ["Products and prices", "Sales summary"]
      },
      later: ["Discount codes", "Product reviews", "Loyalty points"],
      prepare: ["Product photos and prices", "Delivery and return policy"]
    },
    clinic: {
      name: "Appointments",
      screens: {
        customer: ["Choose a service and time", "Confirm or change a booking"],
        staff: ["Today’s schedule", "Check in"],
        manager: ["Working hours and holidays", "Bookings summary"]
      },
      later: ["Waiting list", "Visit ratings", "Patient files"],
      prepare: ["Working hours for each person", "Length and price of each service"]
    },
    restaurant: {
      name: "Restaurant orders",
      screens: {
        customer: ["Menu", "Order details and payment", "Order tracking"],
        staff: ["Kitchen screen", "Hand over to courier"],
        manager: ["Menu and prices", "Orders summary"]
      },
      later: ["Ordering at the table", "Loyalty programme", "Scheduled orders"],
      prepare: ["Dish photos and ingredients", "Delivery areas and fees"]
    },
    delivery: {
      name: "Delivery",
      screens: {
        customer: ["Create a delivery", "Track it on a map"],
        staff: ["Courier tasks", "Proof of delivery"],
        manager: ["Assign orders to couriers", "Daily summary"]
      },
      later: ["Automatic dispatch", "Courier ratings", "In-app wallet"],
      prepare: ["Service areas and pricing method", "How couriers are paid"]
    },
    property: {
      name: "Property",
      screens: {
        customer: ["Search by map and list", "Property page", "Request a viewing"],
        staff: ["Viewing requests", "Add a property"],
        manager: ["Review and publish listings", "Requests summary"]
      },
      later: ["Saved searches and alerts", "Payment plan calculator", "Compare properties"],
      prepare: ["Property photos and details", "Listing stages from draft to sold"]
    },
    learning: {
      name: "Learning",
      screens: {
        customer: ["Course list", "Lesson page", "Learner progress"],
        staff: ["Add lessons and questions", "Follow learners"],
        manager: ["Courses and teachers", "Registrations summary"]
      },
      later: ["Certificates", "Live sessions", "Learner discussions"],
      prepare: ["Existing lessons and their format", "How courses are sold"]
    },
    warehouse: {
      name: "Stock control",
      screens: {
        customer: ["Available quantity for customers"],
        staff: ["Receive goods", "Pick an order", "Count stock"],
        manager: ["Products and alerts", "Stock movements"]
      },
      later: ["Shelf map", "Automatic purchase orders", "More than one warehouse"],
      prepare: ["Product list and codes", "Opening stock count"]
    },
    finance: {
      name: "Invoices and finance",
      screens: {
        customer: ["View and pay an invoice"],
        staff: ["Issue an invoice", "Record expenses"],
        manager: ["Balance and amounts due", "Overdue invoices"]
      },
      later: ["Automatic reminders", "Reading receipts from a photo", "Cash flow forecast"],
      prepare: ["Your current invoice template", "Tax rules from your accountant"]
    }
  },
  prepare: {
    admin: "Who may edit and delete",
    payments: "A merchant account with a payment provider",
    notifications: "Which messages are sent, and when",
    bilingual: "Texts in Arabic and English",
    reports: "The figures you review every week",
    existing: "Documentation and supplier contact for the current system",
    mobile: "Apple and Google developer accounts in your company’s name"
  },
  doc: "First version plan",
  empty: "Choose a project type to see the plan here.",
  first: "Start with",
  later: "Can wait",
  ready: "Prepare before you start",
  near: "Closest concept",
  note: "This starts a conversation and is not a quote. We review the scope with you before any agreement.",
  send: "Request a quote for this plan",
  copy: "Copy the plan",
  copied: "Plan copied.",
  failed: "Copying failed. Select the text and copy it.",
  intro: "Project type"
};

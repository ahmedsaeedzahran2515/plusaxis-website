import type { Stories } from "./types";
export const storiesEn: Stories = {
  scroll: "Scroll to see more",
  build: { title: "From your notes to working software", lead: "The four stages on one screen from our furniture store concept.", live: "The store is open to customers", notes: ["Customers ask about size before they buy", "Delivery date shown before payment", "Pay by card or on delivery", "The team follows orders on one screen"] },
  problems: { title: "Start from the problem you have", lead: "Choose the situation closest to yours to see what a solution looks like.", see: "See the full concept",
    tabs: [
      { say: "Orders are spread across Excel and WhatsApp", title: "Every order on one screen", text: "An order goes from the website straight to the team’s screen, with its status and the person in charge.", points: ["A clear status for each order", "Search by customer or order number", "A daily report without copying"], project: "store-concept" },
      { say: "Appointments are booked by phone", title: "Self-service booking, one calendar", text: "Customers choose a free time themselves, and reception sees the whole day.", points: ["Only times that are really free", "A reminder before the visit", "Changes made from the phone"], project: "clinic-concept" },
      { say: "We do not know what is in the warehouse", title: "Stock that updates with every movement", text: "Staff scan the barcode at the shelf, and the quantity changes at that moment.", points: ["Receiving and picking by barcode", "A warning before a product runs out", "A map of where everything is"], project: "warehouse-concept" },
      { say: "We find overdue invoices too late", title: "Your money on one screen", text: "See the balance, what you are owed and what you owe. Reminders go out before the due date.", points: ["A status for each invoice", "Automatic reminders", "Connection to accounting software"], project: "finance-concept" },
      { say: "Customers keep asking where their order is", title: "Tracking customers can see", text: "Customers see the arrival time on their phone, and the office sees every courier on a map.", points: ["An arrival time that updates", "Orders go to the nearest courier", "A notification at every step"], project: "delivery-concept" },
    ] },
  flow: { title: "One order updates all your systems", lead: "An example of what happens once systems are connected, with nobody typing the data again.", steps: [{ name: "Store", text: "The customer confirms the order" }, { name: "Stock", text: "The quantity goes down by one" }, { name: "Accounting", text: "The invoice is issued" }, { name: "Shipping", text: "The label is printed" }, { name: "Customer", text: "A delivery time arrives" }] },
  demo: {
    title: "Try a working system now", lead: "Order from the customer’s phone, then run the order from the team’s screen. Every press updates both sides.", note: "An interactive example by PlusAxis. The data is illustrative and no order is sent.",
    customer: "Customer’s phone", team: "Team’s screen", product: "Dining chair", quantity: "Quantity", more: "Increase quantity", less: "Decrease quantity", order: "Confirm order", progress: "Order stages",
    states: ["New", "Packing", "With courier", "Delivered"], phone: ["We have your order", "Packing your order", "On its way", "Delivered"],
    phoneText: ["We will notify you when packing starts.", "The team is checking and wrapping it.", "The courier is on the way to you.", "Thank you. Your invoice is saved in your account."],
    next: ["Start packing", "Give to courier", "Confirm delivery"], again: "Start again", stock: "In stock", invoices: "Invoices today", sales: "Sales today", others: ["Three-seat sofa", "Round table"],
    logTitle: "What happened automatically", logEmpty: "Confirm the order on the phone to see what happens here.", log: ["Stock was reduced", "The invoice was issued", "The order reached the team", "The customer was told packing started", "The shipping label was printed", "The order was closed and delivery recorded"],
  },
  compare: { title: "From wireframe to final screen", text: "Move the divider to compare the first wireframe with the final design. We agree on the wireframe first, because changing it is faster and costs less.", before: "Wireframe", after: "Final design", drag: "Move to compare the wireframe with the final design" },
  phones: { title: "Screens from apps we designed", text: "Concept projects by PlusAxis. Each screen has one main action." },
  pictures: { web: "A laptop showing a property portal, with clinic and store screens around it", mobile: "Four phones showing learning, delivery, finance and restaurant apps", integration: "Five systems connected to one red hub", design: "A wireframe, its colours and the final screen in three layers", about: "White and black layers under a red one" },
};

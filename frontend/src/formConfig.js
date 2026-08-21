export const sections = [
  {
    title: "1. Vendor Details",
    fields: [
      { type: "text", name: "businessName", label: "1. Business / Shop Name", required: true },
      { type: "text", name: "ownerContact", label: "2. Owner / Contact Person", required: true },
      { type: "text", name: "mobileNumber", label: "3. Mobile / WhatsApp Number", required: true },
      { type: "text", name: "location", label: "4. Location / Market" },
      {
        type: "checkbox",
        name: "productsSupplied",
        label: "5. What type of products do you supply to restaurants? (Tick all that apply)",
        options: [
          "Vegetables", "Beverages", "Bakery Items", "Packaging Materials",
          "Fruits", "Meat / Chicken", "Dairy Products", "Cleaning Materials",
          "Fish / Seafood", "Grocery / Dry Items",
        ],
        other: true,
      },
    ],
  },
  {
    title: "2. Restaurant Customers",
    fields: [
      {
        type: "radio",
        name: "restaurantsSupplied",
        label: "6. How many restaurants do you regularly supply?",
        options: ["1-5", "6-10", "11-20", "21-50", "50+"],
      },
      {
        type: "checkbox",
        name: "orderMethods",
        label: "7. How do restaurants usually place orders with you?",
        options: ["WhatsApp", "Phone Call", "Email", "Purchase Order (PO)", "App / Software", "In Person"],
        other: true,
      },
      {
        type: "radio",
        name: "poFrequency",
        label: "8. Do restaurants usually send you a Purchase Order (PO)?",
        options: ["Always", "Sometimes", "Rarely", "Never"],
      },
      {
        type: "checkbox",
        name: "orderRecording",
        label: "9. How do you currently record restaurant orders?",
        options: ["Notebook / Register", "Excel / Google Sheets", "Billing Software", "Inventory Software", "ERP", "WhatsApp Only"],
        other: true,
      },
    ],
  },
  {
    title: "3. Order & Delivery",
    fields: [
      {
        type: "checkbox",
        name: "orderProblems",
        label: "10. What problems do you face while receiving restaurant orders? (Tick all that apply)",
        options: [
          "Wrong Quantity", "Unclear Product Name", "Price Confusion", "Order Changes",
          "Last-Minute Orders", "Missing Items", "Difficult to Track Orders", "No Major Problem",
        ],
        other: true,
      },
      {
        type: "checkbox",
        name: "deliveryConfirmation",
        label: "11. How do you confirm that the restaurant received the correct items?",
        options: ["Signature", "WhatsApp Confirmation", "Phone Call", "Delivery Challan", "Restaurant GRN / Receiving Document", "No Formal Confirmation"],
        other: true,
      },
      {
        type: "radio",
        name: "returnFrequency",
        label: "12. How often do restaurants return/reject products?",
        options: ["Frequently", "Sometimes", "Rarely", "Never"],
      },
      {
        type: "checkbox",
        name: "returnReasons",
        label: "13. What are the common reasons for returns? (Tick all that apply)",
        options: ["Damaged Product", "Wrong Product", "Wrong Quantity", "Poor Quality", "Expired Product", "Restaurant Ordered Incorrectly", "Price Issue"],
        other: true,
      },
    ],
  },
  {
    title: "4. Stock & Billing",
    fields: [
      {
        type: "checkbox",
        name: "stockManagement",
        label: "14. How do you manage your stock?",
        options: ["Notebook", "Excel", "Billing Software", "Inventory Software", "ERP", "Manually"],
        other: true,
      },
      {
        type: "radio",
        name: "stockShortageFrequency",
        label: "15. Do you face stock shortages while fulfilling restaurant orders?",
        options: ["Frequently", "Sometimes", "Rarely", "Never"],
      },
      {
        type: "checkbox",
        name: "invoiceCreation",
        label: "16. How do you create invoices?",
        options: ["Handwritten", "Excel", "Billing Software", "Accounting Software", "ERP"],
        other: true,
      },
    ],
  },
  {
    title: "5. Payment Management",
    fields: [
      {
        type: "checkbox",
        name: "paymentMethods",
        label: "17. How do restaurants usually pay you?",
        options: ["Cash", "UPI", "Bank Transfer", "Cheque", "Credit / Monthly Settlement"],
        other: true,
      },
      {
        type: "radio",
        name: "suppliesOnCredit",
        label: "18. Do you supply products on credit?",
        options: ["Yes", "No", "Depends on Restaurant"],
      },
      {
        type: "checkbox",
        name: "outstandingTracking",
        label: "19. How do you track outstanding payments?",
        options: ["Notebook", "Excel", "Accounting Software", "ERP", "WhatsApp", "Manually"],
        other: true,
      },
      {
        type: "checkbox",
        name: "paymentProblems",
        label: "20. What is your biggest payment problem?",
        options: ["Late Payments", "Credit Tracking", "Tracking Outstanding Amounts", "Invoice/Payment Mismatch", "Payment Reconciliation", "No Major Problem"],
        other: true,
      },
    ],
  },
  {
    title: "6. Software Requirements",
    fields: [
      {
        type: "radio",
        name: "systemUsefulness",
        label: "21. Would a digital system for managing restaurant orders, stock, invoices, payments and returns be useful for you?",
        options: ["Very Useful", "Useful", "Maybe", "Not Useful"],
      },
      {
        type: "checkbox",
        name: "desiredFeatures",
        label: "22. Which features would be most useful? (Tick all that apply)",
        options: [
          "Receive Restaurant Orders", "Outstanding/Due Tracking", "Manage Orders", "Return Management",
          "Order Status Tracking", "Sales Reports", "Inventory Management", "Restaurant-wise Reports",
          "Invoice Generation", "WhatsApp Notifications", "Payment Tracking",
        ],
        other: true,
      },
      {
        type: "textarea",
        name: "biggestProblem",
        label: "23. What is the biggest problem in your business that you want software to solve?",
      },
      {
        type: "radio",
        name: "willingToPay",
        label: "24. Would you pay for a system if it solved your main problems?",
        options: ["Yes", "Maybe", "No"],
      },
      {
        type: "radio",
        name: "reasonablePrice",
        label: "25. What monthly price would you consider reasonable?",
        options: ["Below ₹500", "₹500 - ₹1,000", "₹1,000 - ₹2,000", "₹2,000 - ₹5,000", "Depends on Features"],
      },
      {
        type: "radio",
        name: "interestedInDemo",
        label: "26. Would you be interested in a free demo / trial?",
        options: ["Yes", "Maybe", "No"],
      },
    ],
  },
  {
    title: "7. Final Question",
    fields: [
      {
        type: "textarea",
        name: "oneChangeWanted",
        label: "27. If you could change ONE thing about the way you currently work with restaurants, what would it be?",
      },
    ],
  },
  {
    title: "8. Surveyor Notes (To be filled by Surveyor)",
    fields: [
      { type: "radio", name: "vendorInterest", label: "Vendor Interest", options: ["High", "Medium", "Low"] },
      { type: "text", name: "currentSoftwareUsed", label: "Current Software Used" },
      { type: "textarea", name: "importantProblemIdentified", label: "Important Problem Identified" },
      { type: "radio", name: "followUpRequired", label: "Follow-up Required", options: ["Yes", "No"] },
      { type: "textarea", name: "additionalNotes", label: "Additional Notes" },
    ],
  },
];

export const initialFormState = sections.reduce((acc, section) => {
  section.fields.forEach((field) => {
    if (field.type === "checkbox") {
      acc[field.name] = [];
      if (field.other) acc[`${field.name}Other`] = "";
    } else {
      acc[field.name] = "";
    }
  });
  return acc;
}, {});

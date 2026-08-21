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
        subInput: true,
      },
      {
        type: "checkbox",
        name: "purchaseSource",
        label: "6. Where do you purchase your goods/items from? (Tick all that apply)",
        options: [
          "Wholesale Market / Mandi", "Local Farmers", "Wholesalers / Distributors",
          "Manufacturers / Companies", "Import",
        ],
        other: true,
      },
      {
        type: "checkbox",
        name: "businessType",
        label: "7. What type of business model do you follow? (Tick all that apply)",
        options: ["B2B (Business to Business)", "B2C (Business to Consumer)", "D2C (Direct to Consumer)"],
        other: true,
      },
    ],
  },
  {
    title: "2. Wastage",
    fields: [
      {
        type: "radio",
        name: "wastagePercentage",
        label: "8. On average, what percentage of your goods/stock goes to waste?",
        options: ["Less than 5%", "5% - 10%", "10% - 20%", "20% - 30%", "More than 30%"],
      },
      {
        type: "radio",
        name: "wastageFrequency",
        label: "9. How often do you experience wastage?",
        options: ["Daily", "Weekly", "Monthly", "Rarely"],
      },
      {
        type: "checkbox",
        name: "wastageReasons",
        label: "10. Why does wastage happen? (Tick all that apply)",
        options: [
          "Expiry / Spoilage", "Damaged in Transport", "Overstocking", "Poor Storage Conditions",
          "Wrong Quantity Ordered", "Seasonal Demand Fluctuation", "Improper Handling", "Pest / Rodent Damage",
        ],
        other: true,
      },
      {
        type: "checkbox",
        name: "wastageAffectedProducts",
        label: "11. Which products are most affected by wastage?",
        options: ["Vegetables", "Fruits", "Dairy Products", "Meat / Chicken", "Fish / Seafood", "Bakery Items", "Beverages"],
        other: true,
      },
      {
        type: "checkbox",
        name: "wastageDisposal",
        label: "12. What happens to the wasted/expired goods?",
        options: ["Discard / Throw Away", "Sell at Discounted Price", "Donate", "Use for Compost / Animal Feed", "Return to Supplier"],
        other: true,
      },
      {
        type: "radio",
        name: "wastageSystemInterest",
        label: "13. Would a system to track and reduce wastage be useful for you?",
        options: ["Yes", "Maybe", "No"],
      },
    ],
  },
  {
    title: "3. Restaurant Customers",
    fields: [
      {
        type: "radio",
        name: "restaurantsSupplied",
        label: "14. How many restaurants do you regularly supply?",
        options: ["1-5", "6-10", "11-20", "21-50", "50+"],
      },
      {
        type: "checkbox",
        name: "orderMethods",
        label: "15. How do restaurants usually place orders with you?",
        options: ["WhatsApp", "Phone Call", "Email", "Purchase Order (PO)", "App / Software", "In Person"],
        other: true,
      },
      {
        type: "radio",
        name: "poFrequency",
        label: "16. Do restaurants usually send you a Purchase Order (PO)?",
        options: ["Always", "Sometimes", "Rarely", "Never"],
      },
      {
        type: "checkbox",
        name: "orderRecording",
        label: "17. How do you currently record restaurant orders?",
        options: ["Notebook / Register", "Excel / Google Sheets", "Billing Software", "Inventory Software", "ERP", "WhatsApp Only"],
        other: true,
      },
    ],
  },
  {
    title: "4. Order & Delivery",
    fields: [
      {
        type: "radio",
        name: "orderLeadTime",
        label: "18. How much advance notice (lead time) do restaurants usually give before they need delivery?",
        options: ["Same Day", "1 Day Advance", "2-3 Days Advance", "1 Week Advance", "More than 1 Week Advance"],
      },
      {
        type: "checkbox",
        name: "orderProblems",
        label: "19. What problems do you face while receiving restaurant orders? (Tick all that apply)",
        options: [
          "Wrong Quantity", "Unclear Product Name", "Price Confusion", "Order Changes",
          "Last-Minute Orders", "Missing Items", "Difficult to Track Orders", "No Major Problem",
        ],
        other: true,
      },
      {
        type: "checkbox",
        name: "deliveryConfirmation",
        label: "20. How do you confirm that the restaurant received the correct items?",
        options: ["Signature", "WhatsApp Confirmation", "Phone Call", "Delivery Challan", "Restaurant GRN / Receiving Document", "No Formal Confirmation"],
        other: true,
      },
      {
        type: "radio",
        name: "returnFrequency",
        label: "21. How often do restaurants return/reject products?",
        options: ["Frequently", "Sometimes", "Rarely", "Never"],
      },
      {
        type: "checkbox",
        name: "returnReasons",
        label: "22. What are the common reasons for returns? (Tick all that apply)",
        options: ["Damaged Product", "Wrong Product", "Wrong Quantity", "Poor Quality", "Expired Product", "Restaurant Ordered Incorrectly", "Price Issue"],
        other: true,
      },
    ],
  },
  {
    title: "5. Stock & Billing",
    fields: [
      {
        type: "checkbox",
        name: "stockManagement",
        label: "23. How do you manage your stock?",
        options: ["Notebook", "Excel", "Billing Software", "Inventory Software", "ERP", "Manually"],
        other: true,
      },
      {
        type: "radio",
        name: "stockShortageFrequency",
        label: "24. Do you face stock shortages while fulfilling restaurant orders?",
        options: ["Frequently", "Sometimes", "Rarely", "Never"],
      },
      {
        type: "checkbox",
        name: "invoiceCreation",
        label: "25. How do you create invoices?",
        options: ["Handwritten", "Excel", "Billing Software", "Accounting Software", "ERP"],
        other: true,
      },
    ],
  },
  {
    title: "6. Payment Management",
    fields: [
      {
        type: "checkbox",
        name: "paymentMethods",
        label: "26. How do restaurants usually pay you?",
        options: ["Cash", "UPI", "Bank Transfer", "Cheque", "Credit / Monthly Settlement"],
        other: true,
      },
      {
        type: "radio",
        name: "suppliesOnCredit",
        label: "27. Do you supply products on credit?",
        options: ["Yes", "No", "Depends on Restaurant"],
      },
      {
        type: "checkbox",
        name: "outstandingTracking",
        label: "28. How do you track outstanding payments?",
        options: ["Notebook", "Excel", "Accounting Software", "ERP", "WhatsApp", "Manually"],
        other: true,
      },
      {
        type: "checkbox",
        name: "paymentProblems",
        label: "29. What is your biggest payment problem?",
        options: ["Late Payments", "Credit Tracking", "Tracking Outstanding Amounts", "Invoice/Payment Mismatch", "Payment Reconciliation", "No Major Problem"],
        other: true,
      },
    ],
  },
  {
    title: "7. Software Requirements",
    fields: [
      {
        type: "radio",
        name: "systemUsefulness",
        label: "30. Would a digital system for managing restaurant orders, stock, invoices, payments and returns be useful for you?",
        options: ["Very Useful", "Useful", "Maybe", "Not Useful"],
      },
      {
        type: "checkbox",
        name: "desiredFeatures",
        label: "31. Which features would be most useful? (Tick all that apply)",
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
        label: "32. What is the biggest problem in your business that you want software to solve?",
      },
      {
        type: "radio",
        name: "willingToPay",
        label: "33. Would you pay for a system if it solved your main problems?",
        options: ["Yes", "Maybe", "No"],
      },
      {
        type: "radio",
        name: "reasonablePrice",
        label: "34. What monthly price would you consider reasonable?",
        options: ["Below ₹500", "₹500 - ₹1,000", "₹1,000 - ₹2,000", "₹2,000 - ₹5,000", "Depends on Features"],
      },
      {
        type: "radio",
        name: "interestedInDemo",
        label: "35. Would you be interested in a free demo / trial?",
        options: ["Yes", "Maybe", "No"],
      },
    ],
  },
  {
    title: "8. Final Question",
    fields: [
      {
        type: "textarea",
        name: "oneChangeWanted",
        label: "36. If you could change ONE thing about the way you currently work with restaurants, what would it be?",
      },
    ],
  },
  {
    title: "9. Surveyor Notes (To be filled by Surveyor)",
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
      if (field.subInput) acc[`${field.name}Details`] = {};
    } else {
      acc[field.name] = "";
    }
  });
  return acc;
}, {});

const mongoose = require("mongoose");

const SurveyResponseSchema = new mongoose.Schema(
  {
    // 1. Vendor Details
    businessName: { type: String, required: true, trim: true },
    ownerContact: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    location: { type: String, trim: true },
    productsSupplied: { type: [String], default: [] },
    productsSuppliedOther: { type: String, trim: true },

    // 2. Restaurant Customers
    restaurantsSupplied: { type: String },
    orderMethods: { type: [String], default: [] },
    orderMethodsOther: { type: String, trim: true },
    poFrequency: { type: String },
    orderRecording: { type: [String], default: [] },
    orderRecordingOther: { type: String, trim: true },

    // 3. Order & Delivery
    orderProblems: { type: [String], default: [] },
    orderProblemsOther: { type: String, trim: true },
    deliveryConfirmation: { type: [String], default: [] },
    deliveryConfirmationOther: { type: String, trim: true },
    returnFrequency: { type: String },
    returnReasons: { type: [String], default: [] },
    returnReasonsOther: { type: String, trim: true },

    // 4. Stock & Billing
    stockManagement: { type: [String], default: [] },
    stockManagementOther: { type: String, trim: true },
    stockShortageFrequency: { type: String },
    invoiceCreation: { type: [String], default: [] },
    invoiceCreationOther: { type: String, trim: true },

    // 5. Payment Management
    paymentMethods: { type: [String], default: [] },
    paymentMethodsOther: { type: String, trim: true },
    suppliesOnCredit: { type: String },
    outstandingTracking: { type: [String], default: [] },
    outstandingTrackingOther: { type: String, trim: true },
    paymentProblems: { type: [String], default: [] },
    paymentProblemsOther: { type: String, trim: true },

    // 6. Software Requirements
    systemUsefulness: { type: String },
    desiredFeatures: { type: [String], default: [] },
    desiredFeaturesOther: { type: String, trim: true },
    biggestProblem: { type: String, trim: true },
    willingToPay: { type: String },
    reasonablePrice: { type: String },
    interestedInDemo: { type: String },

    // 7. Final Question
    oneChangeWanted: { type: String, trim: true },

    // 8. Surveyor Notes
    vendorInterest: { type: String },
    currentSoftwareUsed: { type: String, trim: true },
    importantProblemIdentified: { type: String, trim: true },
    followUpRequired: { type: String },
    additionalNotes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SurveyResponse", SurveyResponseSchema);

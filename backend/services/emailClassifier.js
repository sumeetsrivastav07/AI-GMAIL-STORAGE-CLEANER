import EMAIL_CATEGORIES from "../constants/emailCategories.js";

const classifyEmail = ({ sender = "", subject = "", labels = [] } = {}) => {
    const normalizedSender = sender.toLowerCase();
    const normalizedSubject = subject.toLowerCase();
    const normalizedLabels = labels.map(label => label.toUpperCase());

    // 1. Important emails
    if (normalizedLabels.includes("IMPORTANT")) {
        return EMAIL_CATEGORIES.IMPORTANT;
    }

    // 2. Social notifications
    if (
        normalizedLabels.includes("CATEGORY_SOCIAL") ||
        /reddit|facebook|instagram|twitter|linkedin.*notification/i.test(normalizedSender)
    ) {
        return EMAIL_CATEGORIES.SOCIAL;
    }

    // 3. Newsletter emails
    if (
        normalizedSender.includes("newsletter") ||
        normalizedSubject.includes("newsletter") ||
        normalizedSubject.includes("weekly digest")
    ) {
        return EMAIL_CATEGORIES.NEWSLETTER;
    }

    // 4. Promotional emails
    if (
        normalizedLabels.includes("CATEGORY_PROMOTIONS") ||
        /offer|sale|discount|coupon|deal|limited time/i.test(normalizedSubject)
    ) {
        return EMAIL_CATEGORIES.PROMOTIONAL;
    }

    // 5. Default category
    return EMAIL_CATEGORIES.OTHER;
};

export default classifyEmail;
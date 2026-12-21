import type { Template } from "./demo-types";

let nextId = 1;
const id = () => String(nextId++);

export const templates: Template[] = [
  {
    name: "Return eligibility",
    description: "Decide whether a product return is eligible and what action to take.",
    state:
      "Order 1182: customer asks to return a blender bought 45 days ago. " +
      "The box is opened and the product shows signs of use. " +
      "Store policy: returns accepted within 30 days; items must be unused and in original packaging.",
    questions: [
      {
        id: id(),
        key: "eligible",
        type: "boolean",
        instructions: "Is the return eligible under the store policy?",
        options: [],
        levels: [],
      },
      {
        id: id(),
        key: "action",
        type: "choice",
        instructions: "What should the support agent do?",
        options: [
          { key: "refund", description: "Issue a full refund" },
          { key: "decline", description: "Politely decline the return" },
          { key: "escalate", description: "Escalate to a supervisor" },
          { key: "partial", description: "Offer store credit as a goodwill gesture" },
        ],
        levels: [],
      },
    ],
  },
  {
    name: "Support ticket triage",
    description: "Classify a support ticket by urgency and department.",
    state:
      "Ticket #4891: 'Our production database has been returning timeout errors for the last 20 minutes. " +
      "Multiple customers are reporting failed checkouts. We need immediate help.' " +
      "— submitted by ops@acme.com, Enterprise plan.",
    questions: [
      {
        id: id(),
        key: "urgency",
        type: "score",
        instructions: "How urgent is this ticket?",
        options: [],
        levels: ["Low", "Medium", "High", "Critical"],
      },
      {
        id: id(),
        key: "department",
        type: "choice",
        instructions: "Which department should handle this ticket?",
        options: [
          { key: "engineering", description: "Engineering / infrastructure team" },
          { key: "support", description: "General customer support" },
          { key: "billing", description: "Billing department" },
          { key: "security", description: "Security team" },
        ],
        levels: [],
      },
    ],
  },
  {
    name: "Content moderation",
    description: "Decide whether user-generated content should be published.",
    state:
      'Product review for "Wireless Headphones Pro": ' +
      '"These headphones are absolutely terrible. The sound quality is worse than my $5 earbuds. ' +
      "I think anyone who gives this 5 stars is either paid or delusional. " +
      'Save your money and buy literally anything else."',
    questions: [
      {
        id: id(),
        key: "violates_policy",
        type: "boolean",
        instructions:
          "Does this review violate the content policy? (Policy: no hate speech, threats, spam, or personally identifiable information. Negative opinions are allowed.)",
        options: [],
        levels: [],
      },
      {
        id: id(),
        key: "action",
        type: "choice",
        instructions: "What action should the moderation system take?",
        options: [
          { key: "approve", description: "Publish the review as-is" },
          { key: "flag", description: "Flag for human review" },
          { key: "reject", description: "Reject the review" },
        ],
        levels: [],
      },
    ],
  },
  {
    name: "Lead scoring",
    description: "Score a sales lead based on engagement signals.",
    state:
      "Lead: Jane Smith, VP of Engineering at a 200-person SaaS company. " +
      "Visited the pricing page 3 times this week, downloaded the technical whitepaper, " +
      "attended a webinar on API integrations, and requested a demo through the contact form. " +
      "Company currently uses a competitor product whose contract expires in 2 months.",
    questions: [
      {
        id: id(),
        key: "quality",
        type: "score",
        instructions: "Rate the overall lead quality.",
        options: [],
        levels: ["Cold", "Warm", "Hot", "Very hot"],
      },
      {
        id: id(),
        key: "next_step",
        type: "choice",
        instructions: "What should the sales team do next?",
        options: [
          { key: "nurture", description: "Add to email nurture sequence" },
          { key: "call", description: "Schedule a discovery call within 24 hours" },
          { key: "demo", description: "Fast-track to personalized demo" },
          { key: "wait", description: "Wait for more engagement signals" },
        ],
        levels: [],
      },
    ],
  },
  {
    name: "Web-agent next step",
    description: "Decide the next action for a web automation agent.",
    state:
      "Task: find the cheapest round-trip flight from SFO to JFK for Dec 28–Jan 2. " +
      "Current state: on a flight search results page showing 12 results. " +
      "The cheapest visible option is $287 (Spirit, 1 stop). " +
      "A filter panel on the left offers 'nonstop only', 'price low to high', and airline checkboxes. " +
      "A 'Show more results' button is visible at the bottom.",
    questions: [
      {
        id: id(),
        key: "action",
        type: "choice",
        instructions: "What should the agent do next?",
        options: [
          { key: "select_cheapest", description: "Click the $287 Spirit flight to see details" },
          { key: "sort_price", description: "Click 'price low to high' to ensure we see the cheapest first" },
          { key: "show_more", description: "Click 'Show more results' to load additional options" },
          { key: "filter_nonstop", description: "Apply 'nonstop only' filter" },
          { key: "done", description: "Report $287 Spirit as the answer" },
        ],
        levels: [],
      },
    ],
  },
];

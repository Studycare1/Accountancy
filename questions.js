// Accountancy PYQ question bank — BSEB Class 12
// Simple structure: { title, questions: [...] }
// AI section will be in ai_questions.js

const pyqData = {
  "ch1": {
    "title": "Ch 1 – Not-for-Profit Organisations",
    "questions": [
      {
        "q": "Which of the following is not a not-for-profit organisation?",
        "o": [
          "School",
          "Hospital",
          "Club",
          "Partnership Firm"
        ],
        "a": "D",
        "e": "Partnership firm is a profit-making business organisation."
      },
      {
        "q": "The main object of non-profit organisation is:",
        "o": [
          "To earn the profit",
          "To serve the society",
          "To prepare Profit & Loss A/c",
          "All the above"
        ],
        "a": "B",
        "e": "Non-profit organisations serve society, not earn profit."
      },
      {
        "q": "Non-profit organisations are established for:",
        "o": [
          "Sole proprietor",
          "Partners",
          "Shareholders",
          "Society"
        ],
        "a": "D",
        "e": "Non-profit organisations are established for society."
      },
      {
        "q": "Non-profit organisations provide their services in the area of:",
        "o": [
          "Education",
          "Religion",
          "Welfare",
          "All of these"
        ],
        "a": "D",
        "e": "They serve education, religion, welfare and more."
      },
      {
        "q": "Which of the following is not a source of income for the non-profit organisations?",
        "o": [
          "Donation",
          "Depreciation",
          "Subscription",
          "Grants"
        ],
        "a": "B",
        "e": "Depreciation is an expense, not income."
      },
      {
        "q": "Which of the following is a non-profitable organization?",
        "o": [
          "Bihar Academic Council",
          "Tata Steel",
          "Air India",
          "Jet Airways"
        ],
        "a": "A",
        "e": "Bihar Academic Council is a not-for-profit organisation."
      },
      {
        "q": "Which of the following is a capital receipt?",
        "o": [
          "Subscription",
          "Donation",
          "Building fund",
          "Interest on fixed"
        ],
        "a": "C",
        "e": "Building fund is a capital receipt."
      },
      {
        "q": "The surplus/deficit of not-for-profit organisation is ascertained by:",
        "o": [
          "Income & Expenditure A/c",
          "Receipts and Payments A/c",
          "Profit & Loss A/c",
          "Income Statement"
        ],
        "a": "A",
        "e": "Income & Expenditure A/c determines surplus/deficit."
      },
      {
        "q": "Which of the following is a revenue expenditure?",
        "o": [
          "Purchase of furniture",
          "Payment of salaries",
          "Construction of building",
          "Purchase of machine"
        ],
        "a": "B",
        "e": "Payment of salaries is a revenue expenditure."
      },
      {
        "q": "Donations received for specific purpose are treated as:",
        "o": [
          "Asset",
          "Liability",
          "Capital receipt",
          "Expense"
        ],
        "a": "B",
        "e": "Specific donations are liabilities (shown on Balance Sheet)."
      },
      {
        "q": "The summary of cash and bank transaction shows:",
        "o": [
          "Cash A/c",
          "Bank A/c",
          "Receipts and Payments A/c",
          "Bank overdraft"
        ],
        "a": "C",
        "e": "Receipts and Payments A/c shows cash and bank transactions."
      },
      {
        "q": "Payment of honorarium to secretary is treated as:",
        "o": [
          "Capital expenditure",
          "Revenue expenditure",
          "An income",
          "All of these"
        ],
        "a": "B",
        "e": "Honorarium is a revenue expenditure."
      },
      {
        "q": "Which of the following shows transactions related to one year?",
        "o": [
          "Receipts and Payments A/c",
          "Income & Expenditure A/c",
          "Balance Sheet",
          "None of these"
        ],
        "a": "A",
        "e": "Receipts and Payments A/c relates to one year."
      },
      {
        "q": "Entrance fee is treated as:",
        "o": [
          "Capital Receipt",
          "Revenue Receipt",
          "Donation",
          "Subscription"
        ],
        "a": "B",
        "e": "Entrance fee is treated as revenue receipt."
      },
      {
        "q": "What is used to prepare the opening Balance Sheet?",
        "o": [
          "Income and Expenditure A/c",
          "Receipts & Payments A/c",
          "Cash A/c",
          "Capital A/c"
        ],
        "a": "B",
        "e": "Opening Balance Sheet is prepared from Receipts & Payments A/c."
      },
      {
        "q": "Outstanding subscription is shown in:",
        "o": [
          "Balance Sheet",
          "Income & Expenditure A/c",
          "Both (a) and (b)",
          "None of these"
        ],
        "a": "A",
        "e": "Outstanding subscription is shown in Balance Sheet."
      },
      {
        "q": "Subscription received by a school for organizing annual function should be treated as:",
        "o": [
          "Capital Receipt",
          "Revenue Receipt",
          "Asset",
          "Earned Income"
        ],
        "a": "B",
        "e": "It is a revenue receipt."
      },
      {
        "q": "Subscription received by a club for cricket match is treated as:",
        "o": [
          "Revenue Receipt",
          "Asset",
          "Earned Income",
          "Capital Receipt"
        ],
        "a": "B",
        "e": "Cricket match subscription is revenue receipt."
      },
      {
        "q": "Excess of income over expenditure is known as:",
        "o": [
          "Surplus",
          "Deficit",
          "Both (a) and (b)",
          "None of these"
        ],
        "a": "A",
        "e": "Excess of income over expenditure = surplus."
      },
      {
        "q": "Out of following items, which one is shown in the receipts and payments account?",
        "o": [
          "Outstanding Salary",
          "Depreciation",
          "Life Membership Fees",
          "Accrued subscription"
        ],
        "a": "C",
        "e": "Life Membership Fees shown in Receipts and Payments A/c."
      },
      {
        "q": "Receipts and Payment Account is:",
        "o": [
          "Statement of affairs",
          "Cash statement",
          "Profit and loss statement",
          "None of these"
        ],
        "a": "B",
        "e": "It is a cash statement."
      },
      {
        "q": "Specific donation is:",
        "o": [
          "Capital Receipt",
          "Revenue Receipt",
          "Asset",
          "None of these"
        ],
        "a": "A",
        "e": "Specific donation is a capital receipt."
      },
      {
        "q": "Income and Expenditure Account generally indicates:",
        "o": [
          "Surplus/Deficit",
          "Cash Balance",
          "Capital Fund",
          "Net Profit/Loss"
        ],
        "a": "A",
        "e": "It shows surplus/deficit."
      },
      {
        "q": "Payment of honorarium to secretary is treated as:",
        "o": [
          "Capital expenditure",
          "Revenue expenditure",
          "An Income",
          "None of these"
        ],
        "a": "B",
        "e": "Honorarium is revenue expenditure."
      },
      {
        "q": "Receipts and Payments Account is a:",
        "o": [
          "Personal Account",
          "Real Account",
          "Nominal Account",
          "None of these"
        ],
        "a": "B",
        "e": "It is a real account."
      },
      {
        "q": "Income and Expenditure Account is:",
        "o": [
          "Personal Account",
          "Real Account",
          "Nominal Account",
          "None of these"
        ],
        "a": "C",
        "e": "It is a nominal account."
      },
      {
        "q": "Legacies should be treated as:",
        "o": [
          "A Liability",
          "A Revenue Receipt",
          "An Income",
          "None of these"
        ],
        "a": "A",
        "e": "Legacies are treated as liability."
      },
      {
        "q": "Lifetime membership fees of non-profit organization is treated as:",
        "o": [
          "Capital Receipts",
          "Revenue Receipts",
          "Both (a) and (b)",
          "None of these"
        ],
        "a": "A",
        "e": "Lifetime membership fees is capital receipt."
      },
      {
        "q": "For a non-trading concern, honorarium paid is:",
        "o": [
          "An Income",
          "An Asset",
          "An Expense",
          "None of these"
        ],
        "a": "C",
        "e": "Honorarium paid is an expense."
      },
      {
        "q": "Entrance fees, unless otherwise stated, is treated as:",
        "o": [
          "A Capital Receipt",
          "A Revenue Income",
          "A Liability",
          "None of these"
        ],
        "a": "B",
        "e": "Entrance fee is revenue income."
      },
      {
        "q": "Not for profit organizations prepare:",
        "o": [
          "Trading Account",
          "Trading and Profit and Loss Account",
          "Income and Expenditure Account",
          "Revenue Account"
        ],
        "a": "C",
        "e": "Not-for-profit prepares Income & Expenditure A/c."
      },
      {
        "q": "All receipts of capital nature are shown in:",
        "o": [
          "Income and Expenditure A/c",
          "Balance Sheet",
          "P. & L. A/c",
          "Cash Flow Statement"
        ],
        "a": "B",
        "e": "Capital receipts shown in Balance Sheet."
      },
      {
        "q": "Income and Expenditure Account records:",
        "o": [
          "All cash receipts and payments",
          "All credit receipts and payments",
          "All cash and credit receipts and payments",
          "None of these"
        ],
        "a": "C",
        "e": "Records both cash and credit items."
      },
      {
        "q": "Which of the following statements is correct?",
        "o": [
          "There is no difference between Cash Book and Receipts and Payments Account",
          "Receipts and Payments Account is prepared after Cash Book",
          "Receipts and Payments Account is maintained by Non-trading concern whereas Cash Book is maintained by Trading concern",
          "Receipts and Payment Account is prepared before Cash Book"
        ],
        "a": "C",
        "e": "Receipts & Payments A/c — non-trading; Cash Book — trading."
      },
      {
        "q": "Which sequence is correct and appropriate?",
        "o": [
          "Cash book, Receipts and Payment Account, Income and Expenditure Account and Balance Sheet",
          "Receipts and Payments, Cash Book, Income and Expenditure Account and Balance Sheet",
          "Income and Expenditure Account, Receipts and Payments account, Cash Book and Balance Sheet",
          "None of these"
        ],
        "a": "A",
        "e": "Correct sequence: Cash book → Receipts & Payments → I&E → Balance Sheet."
      },
      {
        "q": "Donation received for a special purpose:",
        "o": [
          "Should be credited to Income and Expenditure A/c",
          "Should be credited to a separate account and shown in the Balance Sheet",
          "Should be shown on the assets side of the Balance Sheet",
          "None of these"
        ],
        "a": "B",
        "e": "Special donations shown separately on liabilities side."
      },
      {
        "q": "In non-trading concerns, excess of income over expenditure is called:",
        "o": [
          "Profit",
          "Surplus",
          "Both (b) and (d)",
          "Deficit"
        ],
        "a": "B",
        "e": "Excess of income over expenditure is surplus."
      }
    ]
  },
  "ch2": {
    "title": "Ch 2 – Partnership Accounts: Fundamentals",
    "questions": [
      {
        "q": "The registration of partnership firm is:",
        "o": [
          "Compulsory",
          "Unnecessary",
          "Optional",
          "Both (a) and (b)"
        ],
        "a": "C",
        "e": "Partnership firm registration is optional."
      },
      {
        "q": "Merit of an ideal partnership is:",
        "o": [
          "Mutual trust",
          "Honouring partnership deed",
          "True and fair A/c",
          "All of these"
        ],
        "a": "D",
        "e": "All are merits."
      },
      {
        "q": "Which of the following is included in the characteristics of partnership?",
        "o": [
          "Share",
          "Common seal",
          "Two or more partners",
          "Limited liability"
        ],
        "a": "C",
        "e": "Two or more partners → characteristic."
      },
      {
        "q": "The minimum members of partners in a partnership should be:",
        "o": [
          "10",
          "2",
          "50",
          "40"
        ],
        "a": "B",
        "e": "Minimum 2 partners."
      },
      {
        "q": "The partner who participates in the management of partnership firm is called:",
        "o": [
          "Inactive partner",
          "Active partner",
          "New partner",
          "None of these"
        ],
        "a": "B",
        "e": "Active partner."
      },
      {
        "q": "Rights of partner do not include:",
        "o": [
          "Right to retire",
          "Right to profit",
          "Right to participate in the business",
          "Right to dissolution"
        ],
        "a": "D",
        "e": "Right to dissolution not included."
      },
      {
        "q": "Which one of the following is not the feature of partnership?",
        "o": [
          "Agreement",
          "Sharing of Profit",
          "Limited Liability",
          "Two or more than two persons"
        ],
        "a": "C",
        "e": "Limited liability is not a feature."
      },
      {
        "q": "Where a partner is entitled to interest on capital contributed by him, such interest will be payable out of:",
        "o": [
          "Out of Profit",
          "Out of Capital",
          "Both (a) and (b)",
          "None of these"
        ],
        "a": "A",
        "e": "Out of profit."
      },
      {
        "q": "Drawing by partners can be:",
        "o": [
          "in cash",
          "in kind",
          "Both (a) and (b)",
          "None of these"
        ],
        "a": "C",
        "e": "Cash or kind."
      },
      {
        "q": "Generally interest on capital is considered as:",
        "o": [
          "Appropriation of profit",
          "An asset",
          "Expense",
          "Income"
        ],
        "a": "A",
        "e": "Appropriation of profit."
      },
      {
        "q": "Interest on partners' capital is:",
        "o": [
          "An expenditure",
          "An appropriation",
          "A gain",
          "None of these"
        ],
        "a": "B",
        "e": "Appropriation."
      },
      {
        "q": "Which of the following items are recorded in the profit and loss appropriation account of a partnership firm?",
        "o": [
          "Interest on capital",
          "Salary of partner",
          "Transfer to reserve",
          "All of these"
        ],
        "a": "D",
        "e": "All recorded."
      },
      {
        "q": "Profit & Loss Appropriation Account is prepared to:",
        "o": [
          "Create Reserve Fund",
          "Find out Net Profit",
          "Find out Divisible Profit",
          "None of these"
        ],
        "a": "C",
        "e": "Divisible profit."
      },
      {
        "q": "Interest on advance given to the firm by a partner is:",
        "o": [
          "An appropriation",
          "A gain",
          "A charge",
          "None of these"
        ],
        "a": "C",
        "e": "Charge against profit."
      },
      {
        "q": "When drawings are made at the end of every month of a certain amount, then interest will be calculated on total drawings:",
        "o": [
          "for 6½ months",
          "for 6 months",
          "for 5½ months",
          "for 1 month"
        ],
        "a": "C",
        "e": "5½ months."
      },
      {
        "q": "In the absence of partnership deed, partners are entitled to:",
        "o": [
          "Salary",
          "Profit share in capital ratio",
          "Interest on capital",
          "None of these"
        ],
        "a": "D",
        "e": "None of these."
      },
      {
        "q": "Interest on partners' drawing for the firm is:",
        "o": [
          "Loss",
          "Income",
          "Expense",
          "Depreciation"
        ],
        "a": "B",
        "e": "Income for firm."
      }
    ]
  },
  "ch3": {
    "title": "Ch 3 – Retirement/Death of a Partner",
    "questions": []
  },
  "ch4": {
    "title": "Ch 4 – Dissolution of Partnership Firm",
    "questions": []
  },
  "ch5": {
    "title": "Ch 5 – Company Accounts: Share Capital",
    "questions": []
  },
  "ch6": {
    "title": "Ch 6 – Company Accounts: Debentures",
    "questions": []
  },
  "ch7": {
    "title": "Ch 7 – Financial Statements of Companies",
    "questions": []
  },
  "ch8": {
    "title": "Ch 8 – Analysis of Financial Statements",
    "questions": []
  },
  "ch9": {
    "title": "Ch 9 – Accounting Ratios",
    "questions": []
  },
  "ch10": {
    "title": "Ch 10 – Cash Flow Statement",
    "questions": []
  },
  "ch11": {
    "title": "Ch 11 – Not-for-Profit Organisations (Advanced)",
    "questions": []
  },
  "ch12": {
    "title": "Ch 12 – Computerised Accounting System",
    "questions": []
  }
};

// Accountancy AI Question Bank — BSEB Class 12
// Har chapter ke concept-based AI questions (same format as pyqData)

const aiData = {
  ch1: {
    title: "Ch 1 – Accounting for Not-for-Profit Organisations",
    questions: [
      { q: "Receipts and Payments Account is prepared on which basis?", o: ["Accrual basis","Cash basis","Mercantile basis","Hybrid basis"], a: "B", e: "It is prepared on cash basis." },
      { q: "Income and Expenditure Account is prepared on which basis?", o: ["Cash basis","Accrual basis","Single entry","None"], a: "B", e: "It follows accrual basis." },
      { q: "Which item is not shown in Receipts and Payments Account?", o: ["Cash received","Cash paid","Depreciation","Opening cash"], a: "C", e: "Non-cash items like depreciation are excluded." }
    ]
  },
  ch2: {
    title: "Ch 2 – Accounting for Partnership Firms: Fundamentals",
    questions: [
      { q: "In absence of partnership deed, interest on partner's loan is allowed at:", o: ["6% p.a.","8% p.a.","10% p.a.","No interest"], a: "A", e: "6% p.a. as per Partnership Act." },
      { q: "In absence of deed, profit sharing ratio is:", o: ["Capital ratio","Equal","3:2","1:2"], a: "B", e: "Profits are shared equally." },
      { q: "Interest on drawings is credited to:", o: ["Profit & Loss A/c","Partners' Capital A/c","Profit & Loss Appropriation A/c","Balance Sheet"], a: "C", e: "It is credited to P&L Appropriation A/c." }
    ]
  },
  ch3: {
    title: "Ch 3 – Goodwill",
    questions: [
      { q: "Goodwill is valued when:", o: ["Admission","Retirement","Death","All of these"], a: "D", e: "Valued at all reconstitution events." },
      { q: "Super Profit = ?", o: ["Average Profit + Normal Profit","Average Profit − Normal Profit","Total Profit − Loss","None"], a: "B", e: "Super Profit = Average Profit − Normal Profit." },
      { q: "Goodwill under capitalisation method = ?", o: ["Super Profit × Years","Capitalised Value − Actual Capital","Average Profit × 2","None"], a: "B", e: "Capitalised Value − Actual Capital Employed." }
    ]
  },
  ch4: {
    title: "Ch 4 – Reconstitution: Change in Profit-Sharing Ratio",
    questions: [
      { q: "Sacrificing Ratio = ?", o: ["New − Old","Old − New","Old + New","None"], a: "B", e: "Old Ratio − New Ratio." },
      { q: "Gaining Ratio = ?", o: ["Old − New","New − Old","Old + New","None"], a: "B", e: "New Ratio − Old Ratio." },
      { q: "Revaluation Account is prepared on:", o: ["Admission","Retirement","Change in PSR","All of these"], a: "D", e: "Prepared at all reconstitution events." }
    ]
  },
  ch5: {
    title: "Ch 5 – Admission of a Partner",
    questions: [
      { q: "Premium for goodwill brought by new partner is credited to:", o: ["New Partner's Capital","Old Partners' Capital A/c","Revaluation A/c","Goodwill A/c"], a: "B", e: "Credited to old partners in sacrificing ratio." },
      { q: "Revaluation Account is a:", o: ["Real A/c","Nominal A/c","Personal A/c","None"], a: "B", e: "It is a nominal account." },
      { q: "Sacrificing ratio is used to distribute:", o: ["Profit","Reserves","Goodwill premium","Loss"], a: "C", e: "Goodwill premium is distributed in sacrificing ratio." }
    ]
  },
  ch6: {
    title: "Ch 6 – Retirement of a Partner",
    questions: [
      { q: "Gaining ratio is calculated at:", o: ["Admission","Retirement","Dissolution","None"], a: "B", e: "At retirement/death." },
      { q: "Retiring partner's share of goodwill is compensated by:", o: ["New partner","Remaining partners in gaining ratio","All partners equally","None"], a: "B", e: "Remaining partners compensate in gaining ratio." },
      { q: "Balance of retiring partner's capital is transferred to:", o: ["Loan A/c","Capital A/c","Current A/c","None"], a: "A", e: "Transferred to his Loan A/c if not paid immediately." }
    ]
  },
  ch7: {
    title: "Ch 7 – Death of a Partner",
    questions: [
      { q: "Deceased partner's share of profit up to date of death is credited to:", o: ["Profit & Loss Suspense A/c","Capital A/c","Current A/c","None"], a: "A", e: "Profit & Loss Suspense A/c." },
      { q: "Executor's Account is opened on:", o: ["Retirement","Death","Admission","Dissolution"], a: "B", e: "On death of a partner." },
      { q: "Interest on amount due to deceased partner is paid at:", o: ["6% p.a.","8% p.a.","10% p.a.","No interest"], a: "A", e: "6% p.a. as per Partnership Act." }
    ]
  },
  ch8: {
    title: "Ch 8 – Dissolution of a Partnership Firm",
    questions: [
      { q: "Realisation Account is a:", o: ["Personal A/c","Nominal A/c","Real A/c","None"], a: "B", e: "Nominal account." },
      { q: "On dissolution, assets are transferred to Realisation A/c at:", o: ["Market value","Book value","Revalued value","None"], a: "B", e: "Book value." },
      { q: "Realisation expenses paid by a partner are debited to:", o: ["Partner's Capital A/c","Realisation A/c","Cash A/c","None"], a: "B", e: "Debited to Realisation A/c." }
    ]
  },
  ch9: {
    title: "Ch 9 – Accounting for Share Capital",
    questions: [
      { q: "Shares can be issued at discount under Section:", o: ["78","79","53","52"], a: "C", e: "Section 53 of Companies Act, 2013." },
      { q: "Premium on issue of shares is credited to:", o: ["Share Capital A/c","Securities Premium A/c","P&L A/c","None"], a: "B", e: "Securities Premium Reserve A/c." },
      { q: "Forfeiture of shares reduces:", o: ["Authorised Capital","Paid-up Capital","Reserve","None"], a: "B", e: "Paid-up capital reduces." }
    ]
  },
  ch10: {
    title: "Ch 10 – Accounting for Issue of Debentures",
    questions: [
      { q: "Debenture holders are:", o: ["Owners","Creditors","Customers","Directors"], a: "B", e: "Creditors of the company." },
      { q: "Interest on debentures is:", o: ["Appropriation","Charge against profit","Dividend","Reserve"], a: "B", e: "Charge against profit." },
      { q: "Discount on issue of debentures is shown as:", o: ["Asset","Liability","Expense","None"], a: "A", e: "Shown on assets side (fictitious asset)." }
    ]
  },
  ch11: {
    title: "Ch 11 – Accounting for Redemption of Debentures",
    questions: [
      { q: "Debenture Redemption Reserve is created out of:", o: ["Capital","Profits","Reserves","None"], a: "B", e: "Created out of profits." },
      { q: "DRR must be at least ___% of debentures outstanding:", o: ["10%","25%","50%","100%"], a: "B", e: "At least 25% as per guidelines." },
      { q: "Debentures can be redeemed at:", o: ["Par","Premium","Both","Discount"], a: "C", e: "At par or premium, not at discount." }
    ]
  },
  ch12: {
    title: "Ch 12 – Financial Statements of a Company",
    questions: [
      { q: "Balance Sheet is a:", o: ["Account","Statement","Both","None"], a: "B", e: "It is a statement, not an account." },
      { q: "As per Companies Act 2013, Balance Sheet is prepared in:", o: ["Horizontal form","Vertical form","Both","None"], a: "B", e: "Vertical form (Schedule III)." },
      { q: "Preliminary expenses are shown under:", o: ["Current Assets","Non-current Assets","Deducted from Securities Premium","Current Liabilities"], a: "C", e: "Deducted from Securities Premium Reserve." }
    ]
  },
  ch13: {
    title: "Ch 13 – Financial Analysis",
    questions: [
      { q: "Horizontal analysis is also called:", o: ["Static analysis","Dynamic analysis","Vertical analysis","None"], a: "B", e: "Dynamic analysis." },
      { q: "Vertical analysis is also called:", o: ["Dynamic analysis","Static analysis","Trend analysis","None"], a: "B", e: "Static analysis." },
      { q: "Inter-firm analysis compares:", o: ["Two years of same firm","Two different firms","Same firm","None"], a: "B", e: "Two or more different firms." }
    ]
  },
  ch14: {
    title: "Ch 14 – Tools & Techniques of Financial Analysis",
    questions: [
      { q: "Comparative Statement is also known as:", o: ["Vertical Analysis","Horizontal Analysis","Ratio Analysis","None"], a: "B", e: "Horizontal analysis." },
      { q: "Common-size Statement is also known as:", o: ["Horizontal Analysis","Vertical Analysis","Trend Analysis","None"], a: "B", e: "Vertical analysis." },
      { q: "Trend percentage is calculated as:", o: ["(Current Year / Base Year) × 100","(Base Year / Current Year) × 100","Current − Base","None"], a: "A", e: "(Current Year / Base Year) × 100." }
    ]
  },
  ch15: {
    title: "Ch 15 – Accounting Ratios",
    questions: [
      { q: "Ideal Current Ratio is:", o: ["1:1","2:1","3:1","4:1"], a: "B", e: "2:1." },
      { q: "Ideal Liquid Ratio is:", o: ["1:1","2:1","3:1","4:1"], a: "A", e: "1:1." },
      { q: "Debt-Equity Ratio is a:", o: ["Liquidity Ratio","Solvency Ratio","Activity Ratio","Profitability Ratio"], a: "B", e: "Solvency ratio." },
      { q: "Gross Profit Ratio = ?", o: ["(Gross Profit / Net Sales) × 100","(Net Profit / Sales) × 100","(Operating Profit / Sales) × 100","None"], a: "A", e: "(Gross Profit / Net Sales) × 100." }
    ]
  },
  ch16: {
    title: "Ch 16 – Cash Flow Statement",
    questions: [
      { q: "Cash Flow Statement is prepared as per:", o: ["AS-3","AS-6","AS-9","AS-12"], a: "A", e: "AS-3 (Revised)." },
      { q: "Purchase of machinery is a cash flow from:", o: ["Operating","Investing","Financing","None"], a: "B", e: "Investing activity." },
      { q: "Issue of shares is a cash flow from:", o: ["Operating","Investing","Financing","None"], a: "C", e: "Financing activity." },
      { q: "Depreciation is a:", o: ["Cash inflow","Non-cash item","Cash outflow","None"], a: "B", e: "Non-cash item." }
    ]
  }
};

// Export for use in HTML/JS
if (typeof module !== 'undefined') module.exports = aiData;
if (typeof window !== 'undefined') window.aiData = aiData;

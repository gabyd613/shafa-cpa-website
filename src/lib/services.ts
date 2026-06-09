/**
 * Service offerings shown on the Home and Services pages. Edit copy here to keep
 * the two pages in sync.
 */

export type Service = {
  slug: string;
  name: string;
  summary: string;
  details: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "tax-preparation",
    name: "Tax Preparation & Planning",
    summary:
      "Year-round tax strategy and accurate filing for individuals, families, and businesses.",
    details: [
      "Federal and state income tax returns",
      "Quarterly estimated tax planning",
      "Deduction and credit optimization",
      "IRS notice and audit support",
    ],
  },
  {
    slug: "bookkeeping",
    name: "Bookkeeping",
    summary:
      "Clean, reconciled books that give you a clear picture of your finances every month.",
    details: [
      "Monthly account reconciliation",
      "Accounts payable and receivable",
      "Financial statement preparation",
      "Cloud accounting setup and cleanup",
    ],
  },
  {
    slug: "payroll",
    name: "Payroll Services",
    summary:
      "Reliable payroll processing and compliance so your team is paid accurately and on time.",
    details: [
      "Payroll processing and direct deposit",
      "Payroll tax filings and deposits",
      "New-hire and contractor reporting",
      "Year-end W-2 and 1099 preparation",
    ],
  },
  {
    slug: "advisory",
    name: "Business Advisory",
    summary:
      "Practical guidance to help your business grow, from entity selection to cash flow planning.",
    details: [
      "Entity structure and formation guidance",
      "Budgeting and cash flow forecasting",
      "Profitability and KPI reviews",
      "Strategic planning for growth",
    ],
  },
];

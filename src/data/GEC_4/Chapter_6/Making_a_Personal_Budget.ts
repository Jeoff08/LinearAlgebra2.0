// filename: making-a-personal-budget.ts

const topic = {
  id: "making-a-personal-budget",
  title: "Making a Personal Budget",
  summary: "Learn how to track gross and net income, categorize fixed and variable expenses, prorate periodic costs, and build a balanced monthly budget.",
  details: `
A personal budget is a financial plan that compares your income against your expenses over a given period (usually monthly). A well-structured budget ensures you live within your means, cover essential obligations, and consistently save for future goals.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. INCOME: GROSS VS. NET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Gross Income: Total earnings before any deductions (taxes, Social Security, health insurance, retirement contributions).
- Net Income (Take-Home Pay): The actual amount deposited into your bank account after deductions.

Always build your budget using NET income, not gross income!

Converting Pay Periods to Monthly Income:
- Weekly pay: Monthly = Weekly × 52 / 12
- Biweekly pay (every 2 weeks, 26 paychecks/year): Monthly = Biweekly × 26 / 12
- Semimonthly pay (twice a month, 24 paychecks/year): Monthly = Semimonthly × 2

Worked Example:
If your biweekly net paycheck is $1,500:
  Monthly Net Income = ($1,500 × 26) / 12 = $39,000 / 12 = $3,250.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CATEGORIZING EXPENSES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Expenses generally fall into three categories:

1. Fixed Expenses: Stay the same each month (rent/mortgage, car payment, internet, insurance premiums).
2. Variable Expenses: Change from month to month based on usage or choices (groceries, electricity, gas, dining out, entertainment).
3. Periodic (Irregular) Expenses: Occur only a few times a year (annual car registration, holiday gifts, semiannual tuition).
   To budget for periodic expenses, prorate them into a monthly amount:
   Monthly Allocation = Annual Cost / 12.

Worked Example:
You pay $720 every 6 months for car insurance and $360 once a year for car registration.
- Car insurance per month = $720 / 6 = $120/month
- Registration per month = $360 / 12 = $30/month
Total monthly set-aside = $150/month.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. THE 50/30/20 BUDGETING RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
A popular guideline for allocating net (after-tax) income is the 50/30/20 rule:
- 50% Needs: Housing, utilities, groceries, transportation, minimum debt payments, healthcare.
- 30% Wants: Dining out, streaming services, hobbies, travel, upgrades.
- 20% Savings & Extra Debt Repayment: Emergency fund, retirement, investments, paying down high-interest debt.

Worked Example:
With $3,250 monthly net income:
- Needs (50%): $1,625
- Wants (30%): $975
- Savings/Debt (20%): $650

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CASH FLOW: SURPLUS VS. DEFICIT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Net Monthly Cash Flow = Total Monthly Net Income - Total Monthly Expenses

- Surplus (> 0): You have money left over to save, invest, or pay off debt faster.
- Deficit (< 0): You are spending more than you earn and must either cut expenses or increase income.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Base your budget on net (take-home) income, converting weekly or biweekly pay accurately using 52/12 or 26/12.
- Prorate irregular annual or semiannual expenses by dividing by 12 or 6.
- Use frameworks like 50/30/20 to balance needs, wants, and savings.
- Aim for a zero-based budget or positive cash flow where every dollar has a purpose.
`,
  examples: [
    "Biweekly net pay of $1,800 equals ($1,800 × 26) / 12 = $3,900 per month.",
    "An annual $900 insurance bill should be budgeted as $900 / 12 = $75 per month.",
    "Using 50/30/20 on $4,000 net monthly income allocates $2,000 to needs, $1,200 to wants, and $800 to savings.",
    "If monthly net income is $3,100 and total expenses are $2,850, the monthly surplus is $250.",
    "If you spend $150/month on coffee, cutting it by 40% saves $60/month or $720/year."
  ],
};

export default topic;

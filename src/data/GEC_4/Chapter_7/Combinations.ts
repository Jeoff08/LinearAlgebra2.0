// filename: combinations.ts

const topic = {
  id: "combinations",
  title: "Combinations",
  summary:
    "Count unordered selections using the combination formula nCr, distinguish combinations from permutations by asking whether order matters, apply useful properties such as symmetry, combine combinations across multiple groups with the multiplication rule, and solve 'at least' problems efficiently using the complement method.",
  details: `
A combination is a selection of items where ORDER DOES NOT MATTER. Whether you pick Alice then Bob, or Bob then Alice, for a 2-person committee, it is the exact same committee. This single idea  that some selections are identical regardless of the order in which they were chosen  is the foundation of the entire topic, and it is what distinguishes combinations from permutations. Counting the number of possible selections is one of the oldest problems in mathematics, and it is also one of the most practically useful: it answers questions about committees, lottery odds, poker hands, pizza toppings, card games, and any situation in which a group is chosen from a larger pool without regard to sequence.

The counting problem is subtle because the same situation can often be viewed in two different ways, and the two views give very different answers. If a club with 10 members wants to choose a president and a vice president, the choice of Alice as president and Bob as vice president is different from the choice of Bob as president and Alice as vice president  order matters, and the count is 90. But if the same club wants to choose a 2-person committee, the choice of Alice and Bob is the same committee regardless of who was named first  order does not matter, and the count is 45. The mathematical difference between these two questions is the factor of 2! = 2, and understanding where that factor comes from is the key to understanding combinations.

The combination formula nCr counts the number of ways to choose r items from n distinct items without replacement and without regard to order. Its structure is easy to remember once you see where it comes from: start with the permutation count nPr, which counts ordered selections, and divide by r!, which counts the number of orderings of the same r chosen items. The division removes the redundant orderings, leaving only the distinct groups. This derivation is not just a memory aid; it is the reason the formula works, and it explains why nCr is always smaller than or equal to nPr.

The topic also covers two important techniques that extend the basic formula. The first is the multiplication rule for multi-group selections: when a selection must be made from several independent categories, the total number of ways is the product of the combinations from each category. The second is the complement method for "at least" problems: when a question asks for the number of selections with at least one item of a certain type, it is often much easier to count the total selections and subtract the ones that violate the condition. Both techniques turn hard problems into simple ones, and both are used constantly in combinatorics.

This topic covers the combination formula and its relationship to permutations, the order-matters test for deciding between nCr and nPr, useful properties such as symmetry and the boundary cases, the multiplication rule for multi-group selections, the complement method for "at least" problems, a set of common errors that produce wrong counts, and a large collection of applied examples.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE COMBINATION FORMULA (nCr)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The number of ways to choose r items from n distinct items without replacement and without regard to order is:

  C(n, r) = nCr = n! / [ r! × (n - r)! ]

The formula has a clear structure that is worth understanding rather than memorizing. The numerator n! is the number of ways to arrange all n items in a row. The denominator has two factors: r! is the number of ways to arrange the r chosen items among themselves, and (n - r)! is the number of ways to arrange the n - r items that were not chosen. Dividing by both factors removes the redundancies: the r! removes the different orderings of the chosen items, and the (n - r)! removes the different orderings of the unchosen items. What remains is the number of distinct groups of r items.

Notice the relationship to permutations:
  nCr = nPr / r!
We divide by r! to remove the r! duplicate orderings of the same chosen group.

The relationship to permutations is the most important structural fact about combinations. The permutation count nPr = n! / (n - r)! counts ordered selections  the number of ways to choose r items and arrange them in a sequence. Since each unordered group of r items can be arranged in r! different orders, the number of unordered groups is the number of ordered selections divided by r!. This is why nCr ≤ nPr always, with equality only when r = 0 or r = 1 (where r! = 1). The division by r! is not an arbitrary correction; it is exactly the factor needed to collapse the ordered selections into unordered groups.

Useful Properties:
- nC0 = 1 and nCn = 1.
- nC1 = n.
- Symmetry: nCr = nC(n - r)  (choosing r items to include is the same as choosing n - r items to leave out!)

The boundary cases are worth understanding because they make the formula's meaning clearer. Choosing 0 items from n gives 1 way  the empty selection  and the formula confirms it: nC0 = n! / (0! × n!) = 1, since 0! = 1 by convention. Choosing all n items also gives 1 way  the selection of everything  and the formula confirms it: nCn = n! / (n! × 0!) = 1. Choosing 1 item from n gives n ways, because each item can be the chosen one: nC1 = n! / (1! × (n-1)!) = n.

The symmetry property is the most useful of the three. It says that choosing r items to include is equivalent to choosing n - r items to exclude, because a selection is completely determined by either its members or its non-members. This is not just a curiosity; it is a computational shortcut. If you need 12C10, the formula would require computing 12! / (10! × 2!), which is 12 × 11 / 2 = 66 after simplification. But by symmetry, 12C10 = 12C2 = 12 × 11 / 2 = 66, which is much faster. The symmetry property is used constantly in practice to avoid large factorials.

Worked Example 1: How many 3-person committees can be formed from 10 people?
- 10C3 = 10! / (3! × 7!).
- Simplify: 10C3 = (10 × 9 × 8) / (3 × 2 × 1).
- Compute: 720 / 6 = 120 committees.

The example shows the standard computation. The key simplification is to cancel 7! from the numerator and denominator, leaving the product of the three largest terms in the numerator over 3!. This technique  canceling the larger factorial and computing only the product of the remaining terms  is the practical way to evaluate combinations by hand, and it avoids the enormous numbers that full factorials produce. The answer of 120 committees is the number of distinct 3-person groups, regardless of the order in which the members are named.

Worked Example 2 (Using symmetry): Compute 12C10.
- By symmetry: 12C10 = 12C2 = (12 × 11) / 2 = 66.
- By direct formula: 12C10 = 12! / (10! × 2!) = (12 × 11) / 2 = 66.
- Both methods give the same answer, but symmetry is faster.

The example shows the symmetry property in action. The direct formula is manageable here, but for larger numbers the difference is substantial. Consider 50C48: by symmetry it equals 50C2 = 1225, which is trivial to compute, while the direct formula would require 50! / (48! × 2!), which involves very large numbers before cancellation. The symmetry property is the standard shortcut for combinations where r is close to n.

Worked Example 3 (Boundary cases): Compute 7C0, 7C1, and 7C7.
- 7C0 = 1 (the empty selection).
- 7C1 = 7 (each of the 7 items can be the chosen one).
- 7C7 = 1 (the selection of everything).

The boundary cases confirm the formula's consistency and provide quick checks. Any combination with r = 0 or r = n should give 1, and any combination with r = 1 should give n. If a computation produces a different result for these cases, an error has been made. The boundary cases also illustrate the symmetry property: 7C0 = 7C7 = 1, which is consistent with the idea that choosing nothing to include is the same as choosing everything to exclude.

Worked Example 4 (Poker hands): How many 5-card poker hands can be dealt from a standard 52-card deck?
- 52C5 = 52! / (5! × 47!) = (52 × 51 × 50 × 49 × 48) / (5 × 4 × 3 × 2 × 1).
- Numerator: 52 × 51 × 50 × 49 × 48 = 311,875,200.
- Denominator: 120.
- 52C5 = 311,875,200 / 120 = 2,598,960 hands.

The poker example is one of the most famous applications of combinations. A poker hand is an unordered set of 5 cards  the order in which the cards are dealt does not matter  so the count is 52C5, which is about 2.6 million. This number is the denominator for every probability calculation in poker: the probability of being dealt a royal flush, for example, is 4 (the number of royal flushes) divided by 2,598,960 (the total number of hands), or about 1 in 649,740.

Worked Example 5 (Lottery odds): A lottery requires choosing 6 numbers from 49. How many possible tickets are there?
- 49C6 = 49! / (6! × 43!) = (49 × 48 × 47 × 46 × 45 × 44) / (6 × 5 × 4 × 3 × 2 × 1).
- Numerator: about 10.07 billion.
- Denominator: 720.
- 49C6 = 13,983,816 possible tickets.

The lottery example shows the practical significance of combinations. The number of possible tickets is nearly 14 million, which means the chance of winning with a single ticket is about 1 in 14 million. This enormous number is why lotteries are often described as a "tax on people who are bad at math"  the expected value of a ticket is almost always less than its price. The combination formula is what makes this calculation possible, and it is the reason lottery odds can be stated precisely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PERMUTATIONS VS. COMBINATIONS: HOW TO TELL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Ask yourself: "Does changing the order of the chosen items create a different outcome?"
- YES -> Permutation (nPr): rankings, President/VP, passwords, batting orders.
- NO  -> Combination (nCr): committees, lottery numbers, card hands, pizza toppings.

The order-matters test is the single most important decision in any counting problem, and it is also the most common source of errors. The test is simple: imagine the same set of items, rearranged. If the rearrangement counts as a different outcome, order matters and the answer is a permutation. If the rearrangement counts as the same outcome, order does not matter and the answer is a combination.

The examples make the distinction concrete. A ranking of three runners (first, second, third) is a permutation, because Alice-Bob-Carol is a different outcome from Bob-Alice-Carol. A committee of three people from the same runners is a combination, because the committee {Alice, Bob, Carol} is the same committee regardless of who is named first. The password "ABC" is a permutation, because "CBA" is a different password. The lottery numbers {3, 7, 12, 19, 25, 31} are a combination, because the order in which the numbers are drawn does not affect whether the ticket wins.

A useful mnemonic is that permutations are about sequences and combinations are about sets. A sequence has a first element, a second element, and so on, and two sequences are different if any position differs. A set has members but no order, and two sets are the same if they have the same members. When a problem uses words like "arrange," "order," "rank," or "first," it is almost always a permutation. When it uses words like "choose," "select," "group," or "committee," it is almost always a combination.

Worked Example 6 (Permutation or combination?): For each situation, decide whether it is a permutation or a combination, and explain why.
- Choosing a president and vice president from a club: permutation, because the two roles are different and the order of selection matters.
- Choosing a 2-person committee from the same club: combination, because the committee has no internal roles.
- Arranging 5 books on a shelf: permutation, because the order on the shelf matters.
- Selecting 5 books to take on vacation: combination, because the order in which they are packed does not matter.
- Creating a 4-digit PIN: permutation, because the order of digits matters (1234 is different from 4321).
- Choosing 4 toppings for a pizza: combination, because the order of the toppings does not matter.

The example shows that the same items can be counted as permutations or combinations depending on the question. The key is to identify whether the outcome is a sequence (ordered) or a set (unordered). The word "choose" alone is not enough; "choose a president" is a permutation of one item (but with a distinct role), while "choose a committee" is a combination. The role of the chosen items is what determines whether order matters.

Worked Example 7 (Computing both): A club has 8 members. How many ways are there to (a) choose a president, vice president, and treasurer, and (b) choose a 3-person committee?
- (a) Three distinct roles, so order matters: 8P3 = 8 × 7 × 6 = 336.
- (b) No internal roles, so order does not matter: 8C3 = (8 × 7 × 6) / (3 × 2 × 1) = 56.
- The permutation count is 6 times the combination count, because each 3-person committee can be arranged into 3! = 6 different officer assignments.

The comparison shows the relationship between the two counts. The permutation count is always r! times the combination count for the same n and r, because each unordered group of r items can be ordered in r! different ways. In this example, 3! = 6, and 336 / 56 = 6, confirming the relationship. The comparison is a useful check on both calculations: if the permutation count is not r! times the combination count, one of them is wrong.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. COMBINING COMBINATIONS WITH THE MULTIPLICATION RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When selecting from multiple categories (e.g., men and women, or juniors and seniors), use nCr for each category and multiply the results.

The multiplication rule is the standard technique for multi-group selections. The logic is the same as the fundamental counting principle: if a selection is made in stages, and the choices at each stage are independent of the choices at the other stages, then the total number of selections is the product of the number of choices at each stage. In the combination context, each stage is a choice from a separate category, and the number of choices at each stage is a combination.

The independence requirement is important. The multiplication rule applies when the choice from one category does not constrain the choice from another, which is true when the categories are disjoint groups with fixed sizes. If the problem specifies "exactly 2 women and 2 men," the choices from the women's group and the men's group are independent, and the multiplication rule applies. If the problem specifies "at most 2 women," the choices are no longer independent, and the problem must be broken into cases or handled with the complement method.

Worked Example 8 (Committee with constraints): From 6 women and 5 men, how many 4-person committees have exactly 2 women and 2 men?
- Choose 2 women from 6: 6C2 = (6 × 5) / 2 = 15.
- Choose 2 men from 5: 5C2 = (5 × 4) / 2 = 10.
- Total committees = 15 × 10 = 150.

The example is the standard multi-group selection. The 4-person committee is formed in two stages: first choose the 2 women, then choose the 2 men. The number of choices at each stage is a combination, and the total is the product. The example also shows why the combination formula, not the permutation formula, is used: the committee has no internal roles, so the order of selection within each group does not matter.

Worked Example 9 (Three-group selection): From 7 seniors, 5 juniors, and 4 sophomores, how many committees have exactly 3 seniors, 2 juniors, and 1 sophomore?
- Seniors: 7C3 = 35.
- Juniors: 5C2 = 10.
- Sophomores: 4C1 = 4.
- Total: 35 × 10 × 4 = 1,400 committees.

The three-group example shows the multiplication rule extended to more than two categories. The logic is the same: each category is chosen independently, and the total is the product of the combinations. The multiplication rule can be extended to any number of categories, as long as the selections from different categories are independent.

Worked Example 10 ("At least" problems with the complement method): From 6 women and 5 men, how many 4-person committees have AT LEAST 1 woman?
- Total 4-person committees from 11 people: 11C4 = 330.
- Committees with 0 women (4 men): 5C4 = 5.
- At least 1 woman = 330 - 5 = 325.

The complement method is the standard technique for "at least" problems, and it is almost always faster than the direct method. The direct method would require counting the committees with exactly 1 woman, exactly 2 women, exactly 3 women, and exactly 4 women, and adding them up. The complement method counts the total committees and subtracts the ones that violate the condition  in this case, the committees with 0 women. The subtraction is a single calculation, and it gives the answer directly.

The reason the complement method works is that "at least 1 woman" and "0 women" are complementary events in the counting sense: every committee either has at least one woman or has no women, and the two categories together account for all committees. So the number of committees with at least one woman is the total minus the number with no women. The same logic applies to any "at least" problem: identify the complement (the cases that violate the condition), count them, and subtract from the total.

Worked Example 11 (More "at least" practice): From 6 women and 5 men, how many 4-person committees have AT LEAST 2 women?
- Direct approach: 2 women and 2 men, 3 women and 1 man, 4 women and 0 men.
  - 6C2 × 5C2 = 15 × 10 = 150.
  - 6C3 × 5C1 = 20 × 5 = 100.
  - 6C4 × 5C0 = 15 × 1 = 15.
  - Total: 150 + 100 + 15 = 265.
- Complement approach: total minus (0 women) minus (1 woman).
  - 11C4 = 330.
  - 0 women: 5C4 = 5.
  - 1 woman: 6C1 × 5C3 = 6 × 10 = 60.
  - 330 - 5 - 60 = 265.
- Both approaches give the same answer, but the complement approach has fewer terms when the condition is "at least 2."

The example shows that the complement method can also be applied when the condition is more than "at least 1." The complement of "at least 2 women" is "0 or 1 woman," which is two cases instead of the three cases in the direct method. The choice between the direct and complement methods depends on which has fewer cases: if the condition is "at least k," the complement has k cases (0, 1, ..., k-1), and the direct method has (n - k + 1) cases. The complement is faster when k is small, and the direct method is faster when k is large.

Worked Example 12 (Deck of cards): How many 5-card hands contain at least one ace?
- Total 5-card hands: 52C5 = 2,598,960.
- Hands with no aces: 48C5 = 1,712,304.
- Hands with at least one ace: 2,598,960 - 1,712,304 = 886,656.

The card example is a classic application of the complement method. Counting hands with at least one ace directly would require counting hands with exactly 1 ace, exactly 2 aces, exactly 3 aces, and exactly 4 aces, which is four separate calculations. The complement  hands with no aces  is a single combination, 48C5, and the subtraction gives the answer. The same pattern applies to many "at least one" problems, which is why the complement method is one of the most useful techniques in combinatorics.

Worked Example 13 (Mixed constraints): From 6 women and 5 men, how many 4-person committees have exactly 3 women and exactly 1 man, but exclude the possibility that a specific man is on the committee?
- Choose 3 women from 6: 6C3 = 20.
- Choose 1 man from the 4 eligible men (excluding the specific man): 4C1 = 4.
- Total: 20 × 4 = 80 committees.

The example shows how to handle constraints beyond simple group sizes. The exclusion of a specific man reduces the men's group from 5 to 4, and the rest of the calculation proceeds normally. The ability to modify the groups to reflect constraints is what makes the multiplication rule flexible enough to handle realistic problems. The key is to translate each constraint into a modification of one of the groups before applying the combination formula.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the order test or from forgetting to divide out the redundant orderings.

• Using permutations when order does not matter. The most common error is to use nPr for a committee or a hand of cards, which overcounts by a factor of r!. If the outcome is a set rather than a sequence, use nCr.

• Using combinations when order does matter. The reverse error is to use nCr for a ranking or a password, which undercounts because it collapses the different orderings that should be counted separately. If the outcome is a sequence, use nPr.

• Forgetting to divide by r!. A student who computes nPr and forgets to divide by r! gets the permutation count, which is too large by a factor of r!. The division is what converts ordered selections into unordered groups.

• Adding combinations instead of multiplying. When selecting from multiple groups, the counts for each group multiply, not add. The number of ways to choose 2 women and 2 men is 6C2 × 5C2, not 6C2 + 5C2. The addition would count the choices of women and men as if they were alternatives rather than combinations.

• Using the complement method incorrectly. The complement of "at least 1 woman" is "0 women," not "1 man." The complement must be stated in the same terms as the original condition, and it must be the event that violates the condition, not just a different event.

• Forgetting that "at least" includes the boundary. "At least 2 women" includes exactly 2, 3, and 4 women. "More than 2" would exclude exactly 2. The boundary case is easy to overlook, and it changes the count.

• Assuming the categories are independent when they are not. The multiplication rule applies when the choices from different categories are independent. If a constraint links the categories  for example, "at least as many women as men"  the choices are dependent, and the multiplication rule does not apply directly.

• Overcounting with indistinguishable items. The combination formula assumes n distinct items. If some items are identical, the formula must be modified, and using the standard formula overcounts. The problems in this topic assume distinct items, but real-world problems sometimes involve duplicates.

Every one of these errors disappears if the problem is analyzed carefully before computation: identify whether order matters, identify the groups, identify the constraints, and identify the complement if one is needed. The discipline of analyzing before computing is the most effective defense against counting errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Use combinations when ORDER DOES NOT MATTER: nCr = n! / [r!(n - r)!]. The formula counts the number of distinct groups of r items that can be chosen from n items, without replacement and without regard to order.

• nCr is always smaller than or equal to nPr because it divides out the r! arrangements. The relationship nCr = nPr / r! is the key to understanding the formula and to checking the relationship between the two counts.

• The order test is the most important decision in any counting problem. Ask whether changing the order of the chosen items creates a different outcome: if yes, it is a permutation; if no, it is a combination.

• The symmetry property nCr = nC(n - r) is a computational shortcut. Choosing r items to include is the same as choosing n - r items to exclude, so combinations with large r can be computed using the smaller of r and n - r.

• For multi-group selections, multiply the combinations from each group. The number of ways to choose from several independent categories is the product of the combinations from each category, provided the selections are independent.

• For "at least" problems, often it is fastest to subtract the unwanted cases from the total. The complement method counts the total and subtracts the cases that violate the condition, which is usually fewer cases than counting the desired cases directly.

• The complement method is especially useful for "at least one" problems. The complement is the case with none, which is a single combination, and the answer is the total minus that combination.

• The comparison between permutations and combinations is a useful check. For the same n and r, the permutation count should be exactly r! times the combination count. If the ratio is not r!, one of the counts is wrong.

• Combination counting is the foundation of probability calculations for card games, lotteries, and other random selections. The total number of possible hands or tickets is a combination, and probabilities are computed by counting favorable outcomes divided by that total.

• The choice between direct and complement methods depends on which has fewer cases. For "at least k," the complement has k cases (0 through k-1) and the direct method has the rest; the faster method is the one with fewer terms.
`,
  examples: [
    "Choosing 2 toppings from 8 available: 8C2 = (8 × 7) / 2 = 28.",
    "Number of 5-card poker hands from a 52-card deck: 52C5 = 2,598,960.",
    "By symmetry, 12C10 = 12C2 = (12 × 11) / 2 = 66.",
    "Choosing 3 seniors from 7 and 2 juniors from 5: 7C3 × 5C2 = 35 × 10 = 350 ways.",
    "Number of ways to pick 6 lottery numbers from 49: 49C6 = 13,983,816.",
    "3-person committee from 10 people: 10C3 = (10 × 9 × 8) / 6 = 120.",
    "President, VP, and treasurer from 8 members: 8P3 = 8 × 7 × 6 = 336; a 3-person committee from the same 8: 8C3 = 56.",
    "From 6 women and 5 men, 4-person committees with exactly 2 women and 2 men: 6C2 × 5C2 = 15 × 10 = 150.",
    "From 7 seniors, 5 juniors, and 4 sophomores, committees with 3 seniors, 2 juniors, and 1 sophomore: 7C3 × 5C2 × 4C1 = 35 × 10 × 4 = 1,400.",
    "From 6 women and 5 men, 4-person committees with at least 1 woman: 11C4 - 5C4 = 330 - 5 = 325.",
    "From 6 women and 5 men, 4-person committees with at least 2 women: 11C4 - 5C4 - (6C1 × 5C3) = 330 - 5 - 60 = 265.",
    "5-card hands with at least one ace: 52C5 - 48C5 = 2,598,960 - 1,712,304 = 886,656.",
    "Boundary cases: 7C0 = 1, 7C1 = 7, 7C7 = 1.",
    "Excluding a specific person: from 6 women and 5 men, exactly 3 women and 1 man but excluding one specific man: 6C3 × 4C1 = 20 × 4 = 80.",
    "Relationship check: 8C3 = 56 and 8P3 = 336, and 336 / 56 = 6 = 3!.",
    "Royal flush probability: 4 royal flushes out of 52C5 = 2,598,960 hands gives 1 in 649,740.",
  ],
};

export default topic;
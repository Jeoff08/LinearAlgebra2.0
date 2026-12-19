// filename: permutations.ts

const topic = {
  id: "permutations",
  title: "Permutations",
  summary:
    "Learn how to count ordered arrangements using factorials, the permutation formula nPr = n!/(n−r)!, and permutations with repeated or identical items, distinguish permutations from combinations by asking whether order matters, and apply the counting rules to elections, rankings, codes, and letter arrangements.",
  details: `
A permutation is an arrangement of items in a specific ORDER. Whenever order matters  such as race rankings, officer elections (President, VP, Secretary), or letter arrangements  we use permutations. This is the first of the two great counting formulas in combinatorics, and it is the natural entry point to the subject because it builds on the simplest counting idea of all: the factorial. A permutation counts sequences, not sets; it counts the number of ways to line items up in a row, or to assign them to distinct positions, or to arrange them in any situation where the order of the items is part of the outcome.

The distinction between permutations and combinations is the central organizing idea of combinatorial counting, and it is the source of most student errors. A permutation counts ordered arrangements  Alice as president and Bob as vice president is different from Bob as president and Alice as vice president. A combination counts unordered selections  the committee {Alice, Bob} is the same committee regardless of which name is listed first. The two formulas differ by a factor of r!, which is exactly the number of ways to order the r chosen items. Understanding this factor is the key to understanding both formulas and to choosing the right one in any problem.

The factorial is the building block of the whole topic. The number of ways to arrange n distinct items in a row is n!, because the first position can be filled by any of the n items, the second by any of the remaining n − 1 items, and so on. This multiplication rule is the fundamental counting principle, and it is what makes the permutation formula work. The nPr formula is a direct generalization: when only r positions are to be filled from n items, the number of ways is n × (n − 1) × ... × (n − r + 1), which is the same as n! / (n − r)!.

The topic also covers the case in which some of the items are identical. If a word has repeated letters, or a collection has repeated items, then the naive n! count overcounts the distinct arrangements, because swapping two identical items produces the same arrangement. The correction is to divide n! by the factorial of the multiplicity of each identical group. This formula is one of the most useful and most surprising in combinatorics, and it appears in problems ranging from letter arrangements (MISSISSIPPI) to anagram counting to the number of distinct paths on a grid.

This topic covers factorials and their properties, the permutation formula and its derivation from the fundamental counting principle, permutations with repeated items, the order-matters test for distinguishing permutations from combinations, a set of common errors that produce wrong counts, and a large collection of applied examples.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. FACTORIALS (n!)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

For any positive integer n, n factorial (written n!) is the product of all positive integers from n down to 1:

  n! = n × (n - 1) × (n - 2) × ... × 2 × 1

Special definition: 0! = 1.

The factorial is the counting function for arrangements, and its recursive structure is the reason it appears everywhere in combinatorics. The number of ways to arrange n distinct items in a row is n!, because there are n choices for the first position, n − 1 choices for the second, and so on down to 1 choice for the last. This multiplication rule is the fundamental counting principle, and the factorial is its closed-form expression. The recursion n! = n × (n − 1)! is the same idea written another way: choose the first item (n ways), then arrange the remaining n − 1 items in (n − 1)! ways.

The special definition 0! = 1 is a convention, but it is a deeply consistent one. It is required for the permutation and combination formulas to work when r = 0 or r = n. It is also consistent with the recursive definition: if n! = n × (n − 1)! holds for n = 1, then 1! = 1 × 0!, so 0! must equal 1. The convention is not an arbitrary fiat; it is the only value that makes the pattern consistent, and it is used constantly in combinatorics.

Examples:
- 4! = 4 × 3 × 2 × 1 = 24
- 5! = 5 × 4 × 3 × 2 × 1 = 120
- 6! = 720

The growth of factorials is extraordinarily fast, and this is worth internalizing because it is the reason combinatorial counts can be so large. 5! is 120, 10! is about 3.6 million, 20! is about 2.4 quintillion, and 52!  the number of ways to shuffle a deck of cards  is about 8 × 10^67, a number larger than the number of atoms on Earth. The staggering size of factorials is why the number of possible poker hands, lottery tickets, and password combinations is so large, and it is why combinatorics is the mathematics of counting things that cannot be counted one by one.

The number of ways to arrange ALL n distinct items in a row is n!.

The phrase "all n" is important. The factorial n! counts the arrangements of the entire collection, with every item used exactly once. If only some of the items are used, the count is a permutation nPr rather than a full factorial, and the distinction is the subject of the next section.

Worked Example 1 (Arranging all items): How many ways can 5 books be arranged on a shelf?
- 5! = 5 × 4 × 3 × 2 × 1 = 120.

The example is the simplest possible permutation problem. All 5 books are used, the order on the shelf matters, and the count is 5!. The computation is a single factorial, and the answer of 120 is small enough to be checked by the reasoning: 5 choices for the first slot, 4 for the second, 3 for the third, 2 for the fourth, and 1 for the last, giving 5 × 4 × 3 × 2 × 1 = 120. This is the fundamental counting principle in its most direct form.

Worked Example 2 (A factorial ratio): Compute 7! / 5!.
- 7! / 5! = (7 × 6 × 5 × 4 × 3 × 2 × 1) / (5 × 4 × 3 × 2 × 1).
- Cancel 5! from numerator and denominator: 7 × 6 = 42.
- The ratio simplifies to the product of the two terms that remain.

Factorial ratios are the practical way to compute permutation counts, because full factorials are enormous. Canceling the larger factorial from numerator and denominator leaves a product of a few terms, which is easy to compute by hand. This technique is used constantly in the permutation formula, where n! / (n − r)! reduces to a product of r terms.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. PERMUTATIONS OF r ITEMS FROM n DISTINCT ITEMS (nPr)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When choosing and arranging r items out of n distinct items (without repetition), the number of permutations is:

  P(n, r) = nPr = n! / (n - r)!

The formula follows directly from the fundamental counting principle. The first of the r positions can be filled by any of the n items, the second by any of the remaining n − 1 items, and so on, down to the r-th position, which can be filled by any of the n − r + 1 remaining items. The product is:

  n × (n − 1) × (n − 2) × ... × (n − r + 1)

which is exactly what n! / (n − r)! computes, because the numerator n! contains all the terms from n down to 1, and the denominator (n − r)! cancels all the terms from n − r down to 1, leaving only the first r terms. The formula is therefore not a new rule but a compact notation for the multiplication rule.

The requirement of "without repetition" is essential. The formula counts arrangements in which each item is used at most once. If repetition is allowed  as in a password where the same digit can be used twice  the count is n^r rather than nPr, because each of the r positions can be filled by any of the n items independently. The distinction between with and without repetition is one of the most important in combinatorics, and it is easy to miss when a problem is read quickly.

Worked Example 3 (Officer election): A club has 10 members. In how many ways can they elect a President, Vice President, and Treasurer?
- Order matters, because the offices are distinct: r = 3, n = 10.
- 10P3 = 10! / (10 − 3)! = 10! / 7! = 10 × 9 × 8 = 720 ways.

The example shows the standard application of the permutation formula. The three offices are distinct positions, so assigning Alice to president, Bob to vice president, and Carol to treasurer is different from assigning Bob to president, Alice to vice president, and Carol to treasurer. The count is 10P3, which reduces to the product of the three largest terms, 10 × 9 × 8 = 720. The answer is a permutation because the outcome is a sequence of role assignments, not a set of members.

Worked Example 4 (Medal awards): In an 8-runner race, how many ways can gold, silver, and bronze medals be awarded?
- Order matters, because the medals are distinct: r = 3, n = 8.
- 8P3 = 8 × 7 × 6 = 336 ways.

The medal example is the same structure as the officer election. The medals are distinct, so the order of the runners matters, and the count is 8P3 = 336. The comparison with the corresponding combination is instructive: the number of ways to choose 3 medalists without assigning medals is 8C3 = 56, and 336 / 56 = 6 = 3!, because each set of 3 medalists can be arranged in 3! = 6 ways to assign gold, silver, and bronze.

Worked Example 5 (Arranging all items as a special case): Compute 5P5.
- 5P5 = 5! / (5 − 5)! = 5! / 0! = 120 / 1 = 120.
- This matches the factorial count for arranging all 5 items in a row.

The example confirms that the permutation formula reduces to the factorial when r = n. The count of arrangements of all n items is nP n = n!, which is exactly what the factorial counts. This consistency is worth checking, because it confirms that the permutation formula is a genuine generalization of the factorial and not a separate rule.

Worked Example 6 (Permutation with a subset and a constraint): How many 3-digit codes can be formed from the digits 1 through 9 if no digit may be repeated?
- The first digit has 9 choices, the second has 8, and the third has 7.
- 9P3 = 9 × 8 × 7 = 504.

The code example shows the permutation formula applied to a situation with a natural constraint (no repetition). The digits are distinct, the order matters (123 is different from 321), and no digit can be used twice. The count is 9P3 = 504. If repetition were allowed, the count would be 9^3 = 729, which is larger  a useful reminder of the effect of the without-repetition condition.

Worked Example 7 (Permutation with repetition allowed): How many 3-digit codes can be formed from the digits 1 through 9 if digits may be repeated?
- Each of the 3 positions can be any of the 9 digits independently.
- Count: 9 × 9 × 9 = 729.

The example contrasts with the previous one and shows the effect of the repetition condition. When repetition is allowed, the count is n^r rather than nPr, because the choices at each position are independent of the others. The permutation formula does not apply to this case, and using it would undercount. The comparison 504 vs. 729 is a useful check on whether the without-repetition condition has been correctly applied.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PERMUTATIONS WITH REPEATED (IDENTICAL) ITEMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If a collection of n items contains identical (indistinguishable) items  say n1 of one kind, n2 of another, ..., nk of another  then the number of distinct arrangements is:

  n! / (n1! × n2! × ... × nk!)

The formula corrects for the overcounting that occurs when identical items are swapped. If all n items were distinct, there would be n! arrangements. But when n1 items are identical, any arrangement can be permuted among those n1 positions in n1! ways that produce the same visible arrangement, so the naive count overcounts by a factor of n1!. Dividing by n1! corrects for this, and similarly for each of the other groups. The result is the number of arrangements that are actually distinguishable.

The formula is one of the most useful in combinatorics because so many real-world collections contain duplicates. Words have repeated letters; batches of manufactured goods contain identical units; decks of cards contain four of each rank; strings of binary digits contain multiple 0s and 1s. In each case, the number of distinct arrangements is the multinomial formula above, not the naive n!.

Worked Example 8 (MISSISSIPPI): How many distinct ways can the letters in MISSISSIPPI be arranged?
- Total letters: n = 11.
- Counts: M: 1, I: 4, S: 4, P: 2.
- Distinct arrangements = 11! / (1! × 4! × 4! × 2!).
- 11! = 39,916,800; 1! × 4! × 4! × 2! = 1 × 24 × 24 × 2 = 1,152.
- 39,916,800 / 1,152 = 34,650.

The MISSISSIPPI example is the classic illustration of the repeated-items formula. The word has 11 letters, so a naive count would be 11! = 39,916,800 arrangements. But the four I's are indistinguishable, so any arrangement can be permuted among the I positions in 4! = 24 ways without changing the visible word. The same is true of the four S's and the two P's. Dividing by the three factorials reduces the count to 34,650, which is the number of genuinely distinct arrangements. The example shows both the necessity of the correction and its magnitude: the naive count is more than 1,000 times too large.

Worked Example 9 (APPLE): How many distinct rearrangements of the word APPLE are there?
- Total letters: 5.
- Counts: A: 1, P: 2, L: 1, E: 1.
- Distinct arrangements = 5! / (1! × 2! × 1! × 1!) = 120 / 2 = 60.

The APPLE example is a smaller version of the same idea. The word has 5 letters, and the only duplicate is the two P's, so the correction is a single division by 2!. The count is 60 distinct arrangements. The example is useful for building intuition: without the correction, the count would be 120, but half of those arrangements are duplicates produced by swapping the two P's, so the true count is 60.

Worked Example 10 (BANANA): How many distinct rearrangements of BANANA are there?
- Total letters: 6.
- Counts: B: 1, A: 3, N: 2.
- Distinct arrangements = 6! / (3! × 2!) = 720 / (6 × 2) = 720 / 12 = 60.

The BANANA example shows a case with two duplicate groups. The naive count is 6! = 720, but the three A's can be permuted in 3! = 6 ways and the two N's in 2! = 2 ways without changing the visible word, so the count is divided by 12. The result is 60, which happens to be the same as the APPLE count  a coincidence, but a useful reminder that the formula depends on the multiplicities, not on the total number of letters alone.

Worked Example 11 (Repeated items with a subset): How many distinct 4-letter arrangements can be made from the letters of BALLOON?
- The letters are B, A, L, L, O, O, N: counts L: 2, O: 2, and B, A, N: 1 each.
- This is not a simple multinomial because we are selecting 4 letters from 7, with possible repetition patterns. The count requires considering cases by the pattern of duplicates among the chosen letters.
- One approach: split into cases by how many letters are selected from the duplicate groups (0 L's, 1 L, 2 L's; 0 O's, 1 O, 2 O's; plus the distinct letters), and sum the multinomial counts for each case.
- The example is more advanced than the simple multinomial and is included to show that the formula applies to the full set of items, not to arbitrary subsets.

The example is a caution about the scope of the multinomial formula. The formula n! / (n1! × ... × nk!) applies when all n items are used. When only a subset is used, the formula must be applied case by case, because the multiplicities of the chosen subset depend on which items are selected. This is a common source of errors in problems that ask for arrangements of a subset of a multiset, and it is worth flagging explicitly even though the full treatment is beyond the scope of this topic.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. PERMUTATIONS VERSUS COMBINATIONS: THE ORDER TEST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The single most important decision in any counting problem is whether to use the permutation formula or the combination formula, and the decision is made by asking whether order matters.

Ask yourself: "Does changing the order of the chosen items create a different outcome?"
- YES -> Permutation (nPr): rankings, President/VP, passwords, batting orders.
- NO  -> Combination (nCr): committees, lottery numbers, card hands, pizza toppings.

The test is simple but requires careful reading of the problem. The word "choose" alone is ambiguous: choosing a president is a permutation of one item with a distinct role, choosing a committee is a combination, and choosing a team captain and co-captain is a permutation of two items. The role of the chosen items  whether they are assigned to distinct positions or simply collected into a group  determines whether order matters.

A useful mnemonic is that permutations are sequences and combinations are sets. A sequence has a first element, a second element, and so on, and two sequences are different if any position differs. A set has members but no order, and two sets are the same if they have the same members. When a problem uses words like "arrange," "order," "rank," or "schedule," it is almost always a permutation. When it uses words like "select," "group," "committee," or "hand," it is almost always a combination.

The relationship between the two counts is a useful check. For the same n and r, the number of permutations is exactly r! times the number of combinations, because each unordered group of r items can be arranged in r! different orders. So nPr = r! × nCr, or equivalently nCr = nPr / r!. If a computed permutation count is not r! times the corresponding combination count, one of the counts is wrong.

Worked Example 12 (Permutation or combination?): For each situation, decide whether it is a permutation or a combination, and explain why.
- Awarding gold, silver, and bronze medals to 3 of 8 runners: permutation, because the medals are distinct.
- Choosing 3 of 8 runners to represent the team: combination, because the team has no internal order.
- Arranging 4 books from a shelf of 10 on a display: permutation, because the order on the display matters.
- Choosing 4 books from a shelf of 10 to donate: combination, because the order of the donation does not matter.
- Assigning 3 employees to 3 distinct offices: permutation, because the offices are distinct.
- Forming a 3-person committee from 8 employees: combination, because the committee has no internal roles.

The example shows the test in action across a range of situations. The key is to identify whether the outcome is a sequence of role assignments (permutation) or a set of members (combination). The same group of items can be counted as a permutation or a combination depending on the question, and the words in the problem are the clue.

Worked Example 13 (Both counts on the same problem): A club has 8 members. How many ways are there to (a) elect a president, vice president, and treasurer, and (b) form a 3-person committee?
- (a) Permutation: 8P3 = 8 × 7 × 6 = 336.
- (b) Combination: 8C3 = (8 × 7 × 6) / (3 × 2 × 1) = 56.
- The permutation count is 6 times the combination count, and 6 = 3!, as expected.

The example shows the relationship between the two counts directly. The permutation count of 336 exceeds the combination count of 56 by exactly a factor of 3! = 6, because each 3-person committee can be arranged into 6 different officer assignments. The relationship is a useful check on both computations: if 8P3 / 8C3 did not equal 6, at least one of the counts would be wrong.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from misapplying the order test or from forgetting the correction for repeated items.

• Using combinations when order matters. The most common error is to use nCr for a ranking, a password, or a sequence, which undercounts because it collapses the different orderings that should be counted separately.

• Using permutations when order does not matter. The reverse error is to use nPr for a committee or a hand of cards, which overcounts by a factor of r!.

• Forgetting the (n − r)! denominator. A student who computes n! and stops has counted arrangements of all n items, not arrangements of r of them. The division by (n − r)! removes the arrangements of the unchosen items.

• Forgetting the repeated-items correction. A word with duplicate letters has fewer distinct arrangements than n!, and omitting the division overcounts. The correction is essential for MISSISSIPPI-style problems.

• Using nPr when repetition is allowed. The permutation formula assumes without-repetition. If repetition is allowed, the count is n^r, and using nPr undercounts.

• Forgetting the convention 0! = 1. The permutation formula nP n = n! / 0! requires 0! = 1 to equal n!. Treating 0! as 0 or undefined produces an error in the boundary cases.

• Misreading "arrange" as "choose." The word "arrange" signals a permutation, but the word "choose" is ambiguous. Reading the full sentence to determine whether the chosen items are assigned to distinct positions is essential.

• Assuming all items are distinct when some are identical. The standard n! count assumes distinct items. When items are identical, the count must be corrected by dividing by the factorials of the multiplicities.

Every one of these errors disappears if the order test is applied explicitly before choosing a formula, the without-repetition condition is checked, and the presence of duplicate items is identified before computing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Use permutations when ORDER MATTERS (rankings, titles, codes, sequences). The order test  does changing the order create a different outcome?  is the single most important decision in any counting problem.

• Arranging all n distinct items: n! ways. The factorial is the fundamental counting function for arrangements, and it grows extraordinarily fast.

• Arranging r of n distinct items: nPr = n! / (n − r)!. The formula reduces to a product of r terms, and it follows directly from the fundamental counting principle.

• Arranging n items with duplicates: divide n! by the factorials of each duplicate group's count. The formula is n! / (n1! × n2! × ... × nk!), and it corrects for the overcounting caused by indistinguishable items.

• The relationship nPr = r! × nCr is a useful check. The permutation count is always r! times the corresponding combination count, and the factor of r! is the number of ways to order the chosen items.

• Repetition changes the formula. With repetition allowed, the count is n^r, not nPr. The without-repetition condition is essential to the permutation formula and must be checked before applying it.

• The convention 0! = 1 is required for the formulas to work in the boundary cases. It is the only value consistent with the recursion n! = n × (n − 1)!, and it makes nP n = n! and nP0 = 1 correct.

• Factorial ratios are computed by canceling the larger factorial. The technique avoids computing enormous factorials and reduces the computation to a product of a few terms.

• Permutations count sequences and combinations count sets. The mnemonic is useful for quick decisions, but the reliable method is to read the problem carefully and identify whether the chosen items are assigned to distinct positions.

• Permutation counting is the foundation of probability calculations for races, elections, passwords, and any situation in which the number of ordered outcomes is the denominator of a probability. It is also the prerequisite for understanding combinations, which are permutations divided by r!.
`,
  examples: [
    "6! = 6 × 5 × 4 × 3 × 2 × 1 = 720.",
    "Arranging 7 runners into 1st, 2nd, and 3rd place: 7P3 = 7 × 6 × 5 = 210 ways.",
    "5P5 = 5! / 0! = 120 / 1 = 120.",
    "Distinct rearrangements of the word APPLE (5 letters, two P's): 5! / 2! = 120 / 2 = 60.",
    "Distinct rearrangements of BANANA (6 letters, 3 A's, 2 N's): 6! / (3! × 2!) = 720 / 12 = 60.",
    "Officer election from 10 members: 10P3 = 10 × 9 × 8 = 720.",
    "Medal awards in an 8-runner race: 8P3 = 8 × 7 × 6 = 336.",
    "MISSISSIPPI arrangements: 11! / (4! × 4! × 2!) = 39,916,800 / 1,152 = 34,650.",
    "Factorial ratio: 7! / 5! = 7 × 6 = 42.",
    "3-digit codes from digits 1–9 without repetition: 9P3 = 504; with repetition: 9^3 = 729.",
    "Committee vs. officers: 8C3 = 56, and 8P3 = 336 = 6 × 56, with 6 = 3!.",
    "Boundary case: 7P0 = 1 (the empty arrangement), and 7P7 = 7! = 5040.",
    "Arranging 4 books from 10 on a display: 10P4 = 10 × 9 × 8 × 7 = 5,040.",
    "Arranging the letters of BOOKKEEPER: 10! / (2! × 2! × 3! × 2!) = 3,628,800 / 96 = 37,800.",
    "Distinct arrangements of the digits in 1,223,344: 7! / (2! × 2! × 2!) = 5,040 / 8 = 630.",
    "Permutation check: 8P3 / 8C3 = 336 / 56 = 6 = 3!.",
  ],
};

export default topic;
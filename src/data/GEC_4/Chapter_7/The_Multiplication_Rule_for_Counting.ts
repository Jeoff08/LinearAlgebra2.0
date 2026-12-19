// filename: the-multiplication-rule-for-counting.ts

const topic = {
  id: "the-multiplication-rule-for-counting",
  title: "The Multiplication Rule for Counting",
  summary:
    "Use the Fundamental Counting Principle to count total outcomes across multi-stage decisions, distinguish counting with repetition from counting without repetition, handle restricted positions by filling them first, connect the rule to permutations and combinations, and avoid the common errors that produce wrong counts.",
  details: `
When a task consists of a sequence of choices, listing every possible outcome by hand quickly becomes impractical. The Multiplication Rule for Counting — also called the Fundamental Counting Principle (FCP) — gives us a fast, exact way to count total possibilities. It is the simplest and most foundational of all the counting techniques, and it is the rule on which permutations, combinations, and most of probability are built. Every time a problem asks "how many ways?" and the answer involves multiplying choices together, the Fundamental Counting Principle is doing the work, whether or not it is named.

The principle is intuitive: if a task can be broken into stages, and each stage has a fixed number of choices, then the total number of ways to complete the task is the product of the numbers of choices at each stage. The intuition is that for every choice at the first stage, there are all the choices at the second stage available, and for every combination of the first two, all the choices at the third, and so on. The product counts all the resulting combinations exactly once. This is the reasoning behind the multiplication, and it is worth understanding it rather than just memorizing the rule, because the reasoning extends to every more complex counting technique.

The two most important distinctions in applying the rule are whether repetition is allowed and whether there are restrictions on particular positions. Repetition changes the number of choices at each stage: with repetition, each stage has the same number of choices; without repetition, each stage has one fewer choice than the previous stage, because the item chosen at the previous stage is no longer available. Restrictions change the order in which the stages should be considered: a restricted position should be filled first, because its number of choices is fixed by the restriction, and the remaining positions can then be filled with the remaining items. Filling the restricted position last would require considering cases, which is harder and more error-prone.

The rule is also the foundation of the permutation and combination formulas. The permutation formula nPr is exactly the multiplication rule applied to r stages without repetition: n choices for the first position, n   1 for the second, and so on. The combination formula nCr is the permutation formula divided by r!, which corrects for the fact that the order of the chosen items does not matter. Seeing the permutation and combination formulas as consequences of the multiplication rule makes them much easier to remember and much easier to apply correctly.

This topic covers the Fundamental Counting Principle and its reasoning, counting with and without repetition, handling restricted positions, the connection to permutations and combinations, the use of tree diagrams to visualize multi-stage choices, a set of common errors that produce wrong counts, and a large collection of applied examples.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. THE FUNDAMENTAL COUNTING PRINCIPLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

If a process can be broken into k sequential steps, where:
- Step 1 has n1 choices,
- Step 2 has n2 choices,
- ...
- Step k has nk choices,

then the total number of possible outcomes is:
  Total Outcomes = n1 × n2 × ... × nk

The reasoning behind the multiplication is worth spelling out because it is the key to understanding every counting formula. Imagine the choices laid out in a tree. The first stage has n1 branches. From the end of each first-stage branch, the second stage has n2 branches, so there are n1 × n2 paths after two stages. From the end of each of those paths, the third stage has n3 branches, giving n1 × n2 × n3 paths after three stages. Continuing to the k-th stage gives n1 × n2 × ... × nk paths, each of which is one complete outcome. Since each path corresponds to exactly one outcome, and every outcome corresponds to exactly one path, the number of paths equals the number of outcomes.

This tree-based reasoning is the most reliable way to understand the rule, and it is also the most reliable way to apply it. If a problem can be described as a sequence of stages, and the number of choices at each stage does not depend on the particular choices made at earlier stages, then the multiplication rule applies and the total is the product. The condition "does not depend on the particular choices" is important: if the number of choices at a stage depends on what was chosen earlier, the simple product may not apply, and the problem must be handled case by case or by a more sophisticated method.

The condition is satisfied in the most common situations. If the choices at each stage are independent of the earlier choices — for example, choosing a shirt, then pants, then shoes, where the choice of shirt does not affect the available pants — then the product is the answer. It is also satisfied when the choices decrease by a fixed amount at each stage, as in choosing without repetition, where the number of remaining items is always the total minus the number already chosen. The condition fails only in more complex situations where earlier choices change the available options in a non-uniform way, which is the subject of the restrictions section.

Worked Example 1 (Outfits): You have 4 shirts, 3 pairs of pants, and 2 pairs of shoes. How many different outfits can you make?
- Total outfits = 4 × 3 × 2 = 24.

The example is the standard illustration of the multiplication rule. There are three stages — shirt, pants, shoes — with 4, 3, and 2 choices respectively, and the choices are independent of each other. The total number of outfits is the product 4 × 3 × 2 = 24. The tree diagram for this problem would have 4 first-stage branches, each splitting into 3 second-stage branches (for 12 paths after two stages), each of which splits into 2 third-stage branches (for 24 paths after three stages). The 24 paths are the 24 outfits, and the product is the number of paths.

Worked Example 2 (Restaurant menu): A restaurant offers 3 appetizers, 5 entrees, and 4 desserts. How many three-course meals (one of each) can be ordered?
- Total meals = 3 × 5 × 4 = 60.

The menu example is the same structure as the outfit example, applied to a different domain. The three stages are appetizer, entree, and dessert, with 3, 5, and 4 choices respectively, and the choices are independent. The product 3 × 5 × 4 = 60 is the number of possible three-course meals. The example also shows that the multiplication rule applies to any situation in which a complete outcome is formed by making one choice at each of several independent stages.

Worked Example 3 (Coin flips): A coin is flipped 5 times. How many different sequences of heads and tails are possible?
- Each flip has 2 outcomes, and the flips are independent.
- Total sequences = 2 × 2 × 2 × 2 × 2 = 2^5 = 32.

The coin example shows the rule applied to repeated independent trials. Each flip is a stage with 2 choices, and the flips are independent because the coin has no memory. The total number of sequences is 2^5 = 32. The example also connects to the binomial distribution: each of the 32 sequences is equally likely, and the number of sequences with exactly x heads is 5Cx. The multiplication rule counts the sample space, and the binomial distribution assigns probabilities to its subsets.

Worked Example 4 (Multi-stage selection with decreasing choices): A club has 10 members and wants to elect a president, vice president, and treasurer. How many ways can the three officers be chosen?
- President: 10 choices.
- Vice president: 9 choices (one member already chosen).
- Treasurer: 8 choices (two members already chosen).
- Total = 10 × 9 × 8 = 720 ways.

The example shows the rule applied without repetition. Once the president is chosen, that member is no longer available for vice president, so the second stage has 9 choices rather than 10. Similarly, the third stage has 8 choices because two members have already been assigned to offices. The product 10 × 9 × 8 = 720 is the number of ways to fill the three distinct offices, and it is exactly the permutation count 10P3. The example shows that the permutation formula is a special case of the multiplication rule.

Worked Example 5 (Arranging all items): How many ways can 5 distinct books be arranged on a shelf?
- First position: 5 choices.
- Second position: 4 choices.
- Third position: 3 choices.
- Fourth position: 2 choices.
- Fifth position: 1 choice.
- Total = 5 × 4 × 3 × 2 × 1 = 120 ways.

The bookshelf example shows the rule applied to the full arrangement of all items. Each position is a stage, and the number of choices decreases by one at each stage because each book can be placed only once. The product is 5! = 120, which is the number of permutations of 5 items. The example is worth studying because it shows the factorial as a direct application of the multiplication rule, which is the conceptual foundation of all permutation and combination counting.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. COUNTING WITH REPETITION VS. WITHOUT REPETITION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Always check whether items can be reused (with replacement/repetition) or not (without replacement/repetition).

The distinction between with and without repetition is the first thing to check in any multiplication-rule problem, because it determines whether the number of choices stays constant or decreases at each stage. With repetition, each stage has the same number of choices, because the item chosen at an earlier stage is still available. Without repetition, each stage has one fewer choice than the previous stage, because the item chosen earlier is no longer available.

The phrasing of the problem usually signals which case applies. "With replacement," "can be repeated," "each digit can be used more than once," and similar phrases indicate with repetition. "Without replacement," "no repeats," "each item can be used only once," and similar phrases indicate without repetition. When the problem does not state which case applies, the context usually makes it clear: a PIN or a password can usually repeat digits, a committee or a card hand cannot repeat members, and a seating arrangement cannot repeat people.

Worked Example 6 (PINs and Passwords): How many 4-digit PINs can be formed using the digits 0–9:
(a) If digits CAN be repeated?
    - Each of the 4 positions has 10 choices.
    - Total = 10 × 10 × 10 × 10 = 10^4 = 10,000 PINs.
(b) If digits CANNOT be repeated?
    - First position: 10 choices; second: 9; third: 8; fourth: 7.
    - Total = 10 × 9 × 8 × 7 = 5,040 PINs.

The PIN example shows both cases side by side, which is the clearest way to see the difference. With repetition, the number of choices is 10 at every position, and the total is 10^4 = 10,000. Without repetition, the number of choices decreases by one at each position, and the total is 10 × 9 × 8 × 7 = 5,040. The without-repetition count is smaller, as it must be, because the additional constraint rules out many PINs. The comparison also shows the connection to permutations: 10 × 9 × 8 × 7 = 10P4, so the without-repetition count is a permutation.

Worked Example 7 (License Plates): A license plate has 3 uppercase letters followed by 4 digits. Repetition is allowed. How many distinct plates are possible?
- Letters: 26 choices each, so 26^3 = 17,576.
- Digits: 10 choices each, so 10^4 = 10,000.
- Total = 17,576 × 10,000 = 175,760,000 plates.

The license plate example shows the rule applied to a mixed sequence of letters and digits, with repetition allowed. The plate has 7 stages: 3 letter stages with 26 choices each and 4 digit stages with 10 choices each. The product is 26^3 × 10^4 = 175,760,000, which is about 176 million distinct plates. The example shows how the rule handles sequences with different kinds of choices at different stages, and it shows the enormous number of possibilities that a short sequence can generate when repetition is allowed.

Worked Example 8 (Without repetition in a mixed sequence): A code consists of 2 distinct letters followed by 3 distinct digits. How many such codes are possible?
- First letter: 26 choices.
- Second letter: 25 choices (distinct from the first).
- First digit: 10 choices.
- Second digit: 9 choices (distinct from the first).
- Third digit: 8 choices (distinct from the first two).
- Total = 26 × 25 × 10 × 9 × 8 = 468,000 codes.

The example shows the rule applied without repetition across a mixed sequence. The letters and digits are treated as separate groups: the two letters are chosen without repetition from the 26 letters, and the three digits are chosen without repetition from the 10 digits. The product 26 × 25 × 10 × 9 × 8 = 468,000 is the number of such codes. The example also shows that the without-repetition constraint applies within each group but not across groups — a letter and a digit cannot be "the same" in any meaningful sense, so there is no need to exclude digits that match the letters.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. RESTRICTIONS AND SPECIAL CONDITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When a problem has restrictions (e.g., "must be even," "cannot start with 0"), handle the restricted positions FIRST!

The rule of filling restricted positions first is the single most useful technique in multiplication-rule counting, and it is the one that most often separates a clean solution from a mess of casework. The reason is that a restricted position has a fixed number of choices determined by the restriction, and filling it first fixes that number. The remaining positions can then be filled with the remaining items, and their numbers of choices follow from the multiplication rule. If the restricted position is filled last, its number of choices depends on what was chosen at the other positions, and the problem must be split into cases — which is harder and more error-prone.

The technique is best understood by contrast. Consider a 3-digit number with digits from {1, 2, 3, 4, 5} with no repetition, and suppose the number must be even. The even digits in the set are {2, 4}, so the last digit has 2 choices. If we fill the last digit first, we know it has 2 choices, and the remaining two positions have 4 and 3 choices, for a total of 2 × 4 × 3 = 24. If we fill the first digit first, it has 5 choices, but the number of choices for the last digit depends on whether the first digit was even (then 1 even digit remains) or odd (then 2 even digits remain), so the problem splits into cases. The restricted-first approach is much simpler.

The technique is equally useful for restrictions other than "must be even." "Cannot start with 0" is handled by filling the first digit first: if the first digit cannot be 0, it has one fewer choice than the full set. "Must contain at least one of a certain item" is handled by the complement method, which is a different technique but the same spirit: count the total and subtract the cases that violate the restriction. "Must be greater than a certain value" may require casework, but the restricted-position technique usually reduces the number of cases substantially.

Worked Example 9 (Even 3-digit numbers): How many 3-digit even numbers greater than or equal to 100 can be formed from the digits {1, 2, 3, 4, 5} if repetition is NOT allowed?
- Step 1 (Last digit, must be even): {2, 4} → 2 choices.
- Step 2 (First digit, any remaining): 4 choices left.
- Step 3 (Middle digit, any remaining): 3 choices left.
- Total = 2 × 4 × 3 = 24 numbers.

The example is the standard illustration of the restricted-first technique. The restriction is that the number must be even, which forces the last digit to be one of {2, 4}. Filling the last digit first gives 2 choices, and the remaining two positions are filled with the remaining 4 and 3 digits. The product 2 × 4 × 3 = 24 is the number of valid numbers. The example also shows that the restriction on the last digit reduces the count from the unrestricted 5P3 = 60 to 24.

Worked Example 10 (Cannot start with zero): How many 4-digit numbers can be formed from the digits {0, 1, 2, 3, 4, 5} if no repetition is allowed and the number cannot start with 0?
- Step 1 (First digit, cannot be 0): 5 choices (1, 2, 3, 4, 5).
- Step 2 (Second digit, any remaining): 5 choices (0 plus the 4 unused non-zero digits).
- Step 3 (Third digit): 4 choices.
- Step 4 (Fourth digit): 3 choices.
- Total = 5 × 5 × 4 × 3 = 300.

The example shows the restricted-first technique applied to a "cannot start with 0" restriction. The first digit has 5 choices rather than 6, because 0 is excluded. The second digit then has 5 choices — the 4 unused non-zero digits plus 0 — and the remaining digits have 4 and 3 choices. The product is 300. The example is worth studying because the second-stage count is easy to get wrong: after choosing a non-zero first digit, there are 5 digits remaining, not 4, because 0 was not used and is now available. Careful counting of the remaining choices is essential.

Worked Example 11 (At least one repetition): How many 4-digit PINs from 0–9 contain at least one repeated digit?
- Total PINs with repetition allowed: 10^4 = 10,000.
- PINs with no repeated digits: 10 × 9 × 8 × 7 = 5,040.
- PINs with at least one repeated digit: 10,000   5,040 = 4,960.

The example shows the complement method applied to a "at least one" restriction. Counting PINs with at least one repeated digit directly would require counting cases by how many digits are repeated and in which positions, which is complicated. The complement — PINs with no repeated digits — is a single multiplication-rule calculation, and the answer is the total minus that count. The result of 4,960 is a bit less than half of all PINs, which means that a randomly chosen PIN is slightly more likely to have no repeats than to have at least one repeat.

Worked Example 12 (Restrictions on two positions): A 5-character password consists of 2 letters followed by 3 digits. The first character must be a vowel (A, E, I, O, U), and the last character must be an even digit. Repetition is allowed. How many passwords are possible?
- Step 1 (First character, must be a vowel): 5 choices.
- Step 2 (Second character, any letter): 26 choices.
- Step 3 (First digit, any digit): 10 choices.
- Step 4 (Second digit, any digit): 10 choices.
- Step 5 (Last character, must be even digit): 5 choices (0, 2, 4, 6, 8).
- Total = 5 × 26 × 10 × 10 × 5 = 65,000 passwords.

The example shows the restricted-first technique applied to two restricted positions. Both restrictions are handled first, and the unrestricted positions are filled with their full numbers of choices. The product 5 × 26 × 10 × 10 × 5 = 65,000 is the number of valid passwords. The example also shows that the restricted-first technique extends naturally to multiple restrictions, as long as each restricted position has a fixed number of choices determined by its restriction.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. CONNECTION TO PERMUTATIONS AND COMBINATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The multiplication rule is the foundation of the permutation and combination formulas, and seeing the connection makes both formulas easier to remember and easier to apply.

The permutation formula nPr is the multiplication rule applied to r stages without repetition. The first stage has n choices, the second has n   1, the third has n   2, and so on down to the r-th stage, which has n   r + 1 choices. The product is exactly what nPr computes, and the formula nPr = n! / (n   r)! is just a compact notation for the product. Every permutation problem can be solved by the multiplication rule directly, without invoking the formula, and doing so is often the clearer approach.

The combination formula nCr is the permutation formula divided by r!, which corrects for the fact that the order of the chosen items does not matter. The multiplication rule counts ordered selections, and each unordered selection has been counted r! times — once for each ordering of the chosen items. Dividing by r! gives the number of unordered selections. The combination formula is therefore a two-step process: use the multiplication rule to count ordered selections, then divide by r! to collapse the orderings.

The relationship is worth keeping in mind because it provides a check on any counting computation. If a problem has been counted with the multiplication rule, the result should be a permutation count. If the problem requires unordered selections, the result should be the permutation count divided by r!. If the final answer does not have the expected relationship, an error has likely been made.

Worked Example 13 (Multiplication rule and permutation): A club has 10 members. In how many ways can a president, vice president, and treasurer be chosen?
- Multiplication rule: 10 × 9 × 8 = 720.
- Permutation formula: 10P3 = 720.
- The two methods agree, as they must.

The example confirms that the multiplication rule and the permutation formula give the same count when applied to the same problem. The multiplication rule is the direct, intuitive method; the permutation formula is the compact, standardized notation. Both are correct, and using the multiplication rule first is often a good way to understand the problem before applying the formula.

Worked Example 14 (Multiplication rule and combination): A club has 10 members. In how many ways can a 3-person committee be chosen?
- Multiplication rule for ordered selections: 10 × 9 × 8 = 720.
- Divide by 3! = 6 to correct for order: 720 / 6 = 120.
- Combination formula: 10C3 = 120.
- The two methods agree.

The example shows the combination formula as a two-step application of the multiplication rule. The first step counts ordered selections, which is 720. The second step divides by 3! = 6, because each unordered committee was counted 6 times (once for each ordering of its 3 members). The result is 120, which matches the combination formula. The example makes the combination formula less mysterious: it is just the permutation count with the orderings divided out.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. TREE DIAGRAMS AND THE MULTIPLICATION RULE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A tree diagram is a visual representation of a multi-stage counting problem, and it is the most natural way to see why the multiplication rule works. Each stage of the problem is a level of branches in the tree, and each possible choice at that stage is a branch. The number of paths from the root to a leaf is the number of complete outcomes, and that number is the product of the numbers of branches at each level.

Tree diagrams are especially useful for problems with restrictions, because the branches at each level can reflect the restriction directly. A restricted position becomes a level with fewer branches, and the number of branches at later levels can depend on the choices made earlier. The tree makes the structure of the problem visible, and it prevents the common error of using the wrong number of choices at a stage.

Worked Example 15 (Tree diagram for PINs): Draw the structure of a tree diagram for 2-digit PINs from {0, 1, 2} without repetition.
- Level 1: 3 branches (0, 1, 2).
- Level 2: each branch splits into 2 branches (the remaining 2 digits).
- Total paths: 3 × 2 = 6.
- The 6 PINs are: 01, 02, 10, 12, 20, 21.

The example shows the tree diagram in its simplest form. The first level has 3 branches, and each of those splits into 2 branches at the second level, giving 3 × 2 = 6 paths. Each path is one PIN, and the 6 PINs listed are exactly the paths. The example is small enough to list completely, which makes it a useful illustration of the connection between the tree, the paths, and the multiplication rule.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. COMMON ERRORS AND HOW TO AVOID THEM
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The errors in this topic are consistent and predictable, and most of them come from miscounting the number of choices at a stage or from applying the wrong repetition rule.

• Using the wrong number of choices at a stage. The most common error is to use the same number of choices at every stage when repetition is not allowed, or to decrease the number of choices when repetition is allowed. Checking the repetition rule before counting is the defense.

• Filling the restricted position last. A restricted position should be filled first, because its number of choices is determined by the restriction. Filling it last requires casework and is much more error-prone.

• Forgetting that 0 cannot be the first digit. In problems involving digits, 0 is a valid digit but cannot lead a multi-digit number. The first position has one fewer choice than the full set of digits.

• Miscounting the remaining choices after filling a restricted position. After choosing a non-zero first digit from a set that includes 0, the second position has the same number of choices as the first, not one fewer, because 0 was not used and is now available. Careful counting is essential.

• Adding instead of multiplying. The multiplication rule is a product, not a sum. The number of outfits is 4 × 3 × 2, not 4 + 3 + 2. The sum counts the choices at each stage separately, not the combinations across stages.

• Assuming stages are independent when they are not. The multiplication rule requires that the number of choices at each stage does not depend on the particular choices made earlier. If the stages are dependent in a non-uniform way, the simple product does not apply.

• Forgetting the complement method for "at least one" restrictions. Problems that ask for "at least one" of something are usually easier to solve by counting the total and subtracting the cases with none, rather than counting the desired cases directly.

• Confusing with-repetition and without-repetition in the same problem. In a mixed sequence (letters and digits), the repetition rule may apply within each group but not across groups. The counting should be done group by group, with the correct rule for each.

Every one of these errors disappears if the problem is analyzed carefully before counting: identify the stages, determine the repetition rule, identify any restrictions, fill the restricted positions first, and check the count of choices at each stage.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Multiply the number of choices at each stage: n1 × n2 × ... × nk. The rule applies when a task can be broken into sequential stages, each with a fixed number of choices that does not depend on the earlier choices.

• With repetition: the number of choices stays the same at each step. The count is n^k for k stages with n choices each, as in PINs and passwords where digits or characters can be reused.

• Without repetition: the number of choices decreases by 1 at each step. The count is n × (n   1) × (n   2) × ... , which is the permutation count nPr for r stages.

• Always fill the most restricted positions first before filling the remaining positions. The restricted position has a fixed number of choices determined by the restriction, and filling it first fixes that number and simplifies the rest of the count.

• Watch out for the zero restriction in digit problems. 0 is a valid digit but cannot lead a multi-digit number, so the first position has one fewer choice than the full set of digits.

• The multiplication rule is the foundation of the permutation and combination formulas. The permutation formula nPr is the multiplication rule applied without repetition, and the combination formula nCr is the permutation count divided by r!.

• Tree diagrams make the multiplication rule visible. Each level of the tree is a stage, each branch is a choice, and each path is a complete outcome. The number of paths is the product of the numbers of branches at each level.

• The complement method handles "at least one" restrictions. Count the total and subtract the cases that violate the restriction. The complement is usually much easier to count than the desired cases directly.

• Mixed sequences are handled group by group. In a license plate or a password, the letters and digits are separate groups, each with its own repetition rule and its own number of choices.

• The multiplication rule is the simplest and most foundational counting technique. It is the rule behind every permutation, combination, and probability calculation, and mastering it is the first step toward mastering all of combinatorics.
`,
  examples: [
    "A restaurant offers 3 appetizers, 5 entrees, and 4 desserts: 3 × 5 × 4 = 60 three-course meals.",
    "Flipping a coin 5 times yields 2 × 2 × 2 × 2 × 2 = 2^5 = 32 possible sequences.",
    "A 4-character password using digits 0–9 with repetition allowed has 10^4 = 10,000 possibilities.",
    "A 4-digit code using 0–9 without repetition has 10 × 9 × 8 × 7 = 5,040 possibilities.",
    "Arranging 5 different books on a shelf: 5 × 4 × 3 × 2 × 1 = 120 ways.",
    "4 shirts, 3 pants, 2 shoes: 4 × 3 × 2 = 24 outfits.",
    "Officers from 10 club members: 10 × 9 × 8 = 720 ways.",
    "License plate with 3 letters then 4 digits, repetition allowed: 26^3 × 10^4 = 175,760,000 plates.",
    "3-digit even numbers from {1, 2, 3, 4, 5} without repetition: 2 × 4 × 3 = 24 numbers.",
    "4-digit numbers from {0, 1, 2, 3, 4, 5} without repetition, not starting with 0: 5 × 5 × 4 × 3 = 300.",
    "PINs from 0–9 with at least one repeated digit: 10,000   5,040 = 4,960.",
    "2 distinct letters followed by 3 distinct digits: 26 × 25 × 10 × 9 × 8 = 468,000.",
    "Password with first character a vowel and last character an even digit: 5 × 26 × 10 × 10 × 5 = 65,000.",
    "2-digit PINs from {0, 1, 2} without repetition: 3 × 2 = 6 (listed: 01, 02, 10, 12, 20, 21).",
    "Multiplication rule as permutation: 10 × 9 × 8 = 720 = 10P3.",
    "Multiplication rule as combination: 720 / 3! = 120 = 10C3.",
    "A 6-character password with 2 uppercase letters, 2 lowercase letters, and 2 digits, repetition allowed: 26^2 × 26^2 × 10^2 = 45,697,600.",
    "A 3-scoop sundae from 12 flavors, no repeats, order matters: 12 × 11 × 10 = 1,320.",
    "A 3-scoop sundae from 12 flavors, no repeats, order does not matter: (12 × 11 × 10) / 3! = 220.",
    "A 3-scoop sundae from 12 flavors, repeats allowed, order matters: 12^3 = 1,728.",
    "A 3-scoop sundae from 12 flavors, repeats allowed, order does not matter: 12C3 with repetition = C(12+3-1, 3) = 14C3 = 364.",
  ],
};

export default topic;
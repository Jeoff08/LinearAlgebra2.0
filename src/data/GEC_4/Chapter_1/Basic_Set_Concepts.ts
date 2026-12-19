// filename: basic-set-concepts.ts

const topic = {
  id: "basic-set-concepts",
  title: "Basic Set Concepts",
  summary:
    "Understand what a set is, use standard set notation and symbols, represent sets using words, roster and set-builder notation, work with the empty set, universal set and nested sets, determine cardinality, and distinguish finite, infinite, equal, and equivalent sets.",
  details: `
Set theory is the foundation of modern mathematics. A set is simply a well-defined collection of distinct objects called elements or members such as numbers, letters, or people. "Well-defined" means there is an objective rule to decide whether any given object belongs to the set. Every branch of mathematics from algebra and geometry to calculus and probability uses sets as its basic building block. Understanding sets is therefore the first step toward understanding almost everything else in mathematics.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. WHAT IS A SET?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A set is a collection of objects. The objects are called elements (or members) of the set. Think of a set as a container that holds things. The things inside the container are its elements. The container itself is the set. You can put numbers, letters, colors, people, or even other sets inside the container.

Three key ideas define what makes a collection a set:

- Distinct: each element is counted only once. A set never lists the same element twice. If you write {1, 1, 2}, the repeated 1 does not make the set larger it is still just the set {1, 2}. This is because a set is defined by which elements belong to it, not by how many times they are written. Writing an element twice adds no new information.

- Unordered: the order in which elements are listed does not matter. The set {a, b, c} is exactly the same set as {c, a, b} and {b, c, a}. There is no "first" element or "last" element in a set. This is different from a list or a sequence, where order is important. In a set, the only thing that matters is membership whether an element is in the set or not.

- Well-defined: it must always be possible to decide, without opinion or ambiguity, whether an object is in the set or not. This is the most important requirement. If two people disagree about whether something belongs to a collection, then that collection is not a set in the mathematical sense. A well-defined rule gives a clear yes-or-no answer for every possible object.

Naming Conventions:
- Sets are usually named with CAPITAL letters: A, B, C, S, U ...
- Elements are usually written in lowercase letters (a, b, x, y) or as the actual objects themselves.
- Elements are written inside curly braces { } separated by commas. The curly braces are like the walls of the container, and the commas separate the items inside.

Well-Defined vs. Not Well-Defined:
- Well-defined: "The set of all students in this class who are taller than 170 cm." (You can measure each student and decide. There is no room for opinion.)
- Well-defined: "The set of all even numbers between 1 and 11." (You can check each number. 2, 4, 6, 8, 10 are in; 1, 3, 5, 7, 9, 11 are out.)
- NOT well-defined: "The set of tall students." (What counts as tall? Is 175 cm tall? Is 180 cm tall? Different people will give different answers. There is no objective rule.)
- NOT well-defined: "The set of delicious foods." (Taste is subjective. What is delicious to one person may be disgusting to another.)
- NOT well-defined: "The set of good movies." (No objective rule exists. "Good" is a matter of personal opinion.)

Real-Life Examples of Sets:
- The days of the week: {Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday}
- The vowels of the English alphabet: {a, e, i, o, u}
- The primary colors: {red, yellow, blue}
- The digits of our number system: {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}

Each of these examples is well-defined because anyone can check whether a given object belongs. Is "Wednesday" a day of the week? Yes. Is "January" a day of the week? No. There is no ambiguity.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. SET NOTATION AND SYMBOLS (QUICK REFERENCE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Mathematics uses a special shorthand to write sets and talk about them efficiently. Learning these symbols is like learning the vocabulary of a new language once you know them, you can read and write set statements fluently.

Symbol        Meaning                              Example
------        -------                              -------
{ }           Braces that enclose the elements     A = {1, 2, 3}
∈             "is an element of"                   2 ∈ A
∉             "is not an element of"               5 ∉ A
∅ or { }      The empty (null) set                 { x | x is a natural number less than 1 } = ∅
n(A)          Cardinality (number of elements)     n(A) = 3
|             "such that" (set-builder notation)   { x | x > 0 }
...           Ellipsis ("and so on" pattern)       {1, 2, 3, ...}
=             Equal sets                           {1, 2} = {2, 1}
~             Equivalent sets                      {1, 2} ~ {a, b}
U             The universal set                    U = {1, 2, 3, ..., 10}

Each symbol has a precise meaning. The symbol ∈ is used only between an element and a set. For example, 2 ∈ {1, 2, 3} is correct because 2 is an element of that set. But {2} ∈ {1, 2, 3} is incorrect because {2} is a set, not an element of that set. The symbol n(A) is read as "the cardinality of A" or "the number of elements in A." The vertical bar | in set-builder notation is read as "such that" and separates the variable from the condition it must satisfy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. DESCRIBING SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

There are three main ways to represent a set. Each has its own advantages, and you will often need to switch between them depending on the situation. Choosing the right representation can make a problem much easier to solve.

1. Word Description:
   "The set of all even natural numbers less than 10."

   This is the most natural way to describe a set. You simply use everyday language to state the rule that determines membership. Word descriptions are easy to understand but can be lengthy and sometimes ambiguous if not written carefully. They are useful when you first encounter a set and want to understand its meaning before translating it into symbols.

2. Roster Method (Listing Elements):
   List the elements inside curly braces { }, separated by commas. Order does not matter, and duplicates are never listed twice.
   Example: A = {2, 4, 6, 8}

   The roster method is the most direct way to show a set. You literally list every element. This is convenient for small sets where you can write out all the elements. It is also useful for finite sets where the pattern is not obvious. However, for large or infinite sets, listing every element is impossible, so you need a different approach.

   For large or infinite sets, use an ellipsis (...) once the pattern is clear:
   - Natural numbers: N = {1, 2, 3, 4, ...}
   - Whole numbers: W = {0, 1, 2, 3, ...}
   - Integers: Z = {..., -2, -1, 0, 1, 2, ...}

   The ellipsis (three dots) is a shorthand that means "continue the pattern." It saves space and makes the notation manageable. But you must be careful: the pattern must be obvious. If you write {1, 2, ...}, the reader might wonder whether the next number is 3 or 4 or something else. You need to list enough elements so that the pattern is unmistakable.

   Ellipsis Rules:
   - List enough elements so the pattern is obvious (at least 3 is a good rule). For example, {2, 4, 6, ...} clearly shows even numbers, but {2, ...} does not.
   - For a finite set, place the last element after the ellipsis: {1, 2, 3, ..., 100}. This tells the reader that the set stops at 100.
   - For a set that continues forever in one direction, put the ellipsis at the end: {2, 4, 6, 8, ...}. This means the set goes on forever in the positive direction.
   - For a set that continues forever in both directions, put an ellipsis on both ends: {..., -2, -1, 0, 1, 2, ...}. This means the set extends infinitely in both the negative and positive directions.

3. Set-Builder Notation:
   Describes a set by stating a property that its elements must satisfy:
   B = { x | x is an integer and -2 ≤ x ≤ 2 }
   Read as: "The set of all x such that x is an integer between -2 and 2 inclusive."
   In roster form, B = {-2, -1, 0, 1, 2}.

   Set-builder notation is the most powerful and precise way to describe a set. Instead of listing elements, you state the rule that determines membership. This works for any set, no matter how large or infinite. It is especially useful when the set has too many elements to list or when the pattern is complex.

   Parts of Set-Builder Notation:
   { x | condition }
     x         = the variable that stands for a typical element
     |         = read as "such that" (a colon : is also used)
     condition = the rule that every element must satisfy

   The variable x is a placeholder. It represents any element that might belong to the set. The vertical bar | is read as "such that" and separates the variable from the condition. The condition is the test that every element must pass. If an object satisfies the condition, it is in the set. If it does not, it is not in the set.

   More Set-Builder Examples:
   - { x | x is a vowel in the English alphabet } = {a, e, i, o, u}
   - { x | x is a natural number and x < 5 } = {1, 2, 3, 4}
   - { x | x is a whole number and x < 3 } = {0, 1, 2}
   - { x | x is a multiple of 5 and 5 ≤ x ≤ 25 } = {5, 10, 15, 20, 25}
   - { x | x is a month that starts with the letter J } = {January, June, July}

Converting Between Forms:
   Word form:         "The set of natural numbers greater than 2 and less than 7"
   Set-builder form:  { x | x is a natural number and 2 < x < 7 }
   Roster form:       {3, 4, 5, 6}

   Being able to convert between these three forms is an essential skill. In practice, you often start with a word description, translate it into set-builder notation to make it precise, and then convert to roster form to see the actual elements. Each step clarifies the set a little more.

Tip: Pay attention to strict inequalities (< and >) versus inclusive inequalities (≤ and ≥). Strict inequalities do NOT include the endpoint; inclusive inequalities DO. For example, { x | 2 < x < 7 } excludes 2 and 7, while { x | 2 ≤ x ≤ 7 } includes both endpoints. This small difference can change the cardinality of the set and is a common source of errors.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. ELEMENT MEMBERSHIP AND THE EMPTY SET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Membership symbol ∈ ("is an element of"):
  If A = {2, 4, 6, 8}, then 4 ∈ A, while 5 ∉ A ("5 is not an element of A").

  The symbol ∈ is a quick way to ask and answer questions about membership. It works like a yes-or-no test. If the element is in the set, the statement is true. If not, it is false. This symbol is used only for elements, not for sets. For example, 4 ∈ A is correct because 4 is an element of A. But {4} ∈ A is incorrect because {4} is a set, not an element of A.

- The Empty Set (Null Set), denoted ∅ or { }:
  A set with NO elements at all.
  Example: { x | x is a natural number less than 1 } = ∅.
  Caution: {0} and {∅} are NOT empty each contains 1 element!

  The empty set is the set equivalent of an empty container. It holds nothing. This may seem like a trivial idea, but it is actually very important in mathematics. The empty set is unique there is only one empty set, because any two sets with no elements are identical. It is also a subset of every set, which makes it a useful building block in proofs and definitions.

More Examples of the Empty Set:
- The set of all months with 32 days = ∅ (No month has 32 days.)
- The set of all whole numbers less than 0 = ∅ (The whole numbers start at 0, so nothing is less than 0.)
- The set of all triangles with four sides = ∅ (A triangle has exactly three sides, so no triangle has four.)
- The set of all odd numbers that are divisible by 2 = ∅ (An odd number cannot be divisible by 2.)

Important Facts About the Empty Set:
- n(∅) = 0. The cardinality of the empty set is zero because it contains no elements.
- There is only ONE empty set; every "set with no elements" is the same set. This is because two sets are equal if they have exactly the same elements. If both have no elements, they have the same elements (none), so they are equal.
- The empty set is a finite set. Its cardinality is 0, which is a finite number.

How to write it:
  Correct:   ∅   or   { }
  Incorrect: {∅}  (this is a set containing one element, namely the empty set)
  Incorrect: {0}  (this is a set containing one element, namely zero)

  This is a common mistake. The empty set is ∅ or { }. It is not {∅}, which is a set that contains the empty set as an element. Nor is it {0}, which is a set that contains the number zero as an element. Both {∅} and {0} have cardinality 1, not 0.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. COMMON NUMBER SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Several sets of numbers appear so often that they have standard names. These sets are the building blocks of arithmetic and algebra. Knowing them by name and symbol will help you read mathematical statements more easily.

- Natural (Counting) Numbers, N = {1, 2, 3, 4, ...}
  These are the numbers we use to count objects. They are the simplest and most familiar numbers. In this course, the natural numbers start at 1. Some books start them at 0, so always check which convention is being used.

- Whole Numbers, W = {0, 1, 2, 3, ...}
  The whole numbers are the natural numbers together with zero. They are useful when you need to count zero objects or when you need a starting point for addition and subtraction.

- Integers, Z = {..., -3, -2, -1, 0, 1, 2, 3, ...}
  The integers include all whole numbers and their negatives. They are useful for representing temperatures, elevations below sea level, bank balances, and other quantities that can go below zero. The symbol Z comes from the German word "Zahlen," which means "numbers."

- Rational Numbers, Q = numbers that can be written as a fraction a/b where a and b are integers and b ≠ 0 (for example 1/2, -3, 0.75)
  Rational numbers include fractions, terminating decimals, and repeating decimals. The symbol Q comes from "quotient," because a rational number is a quotient of two integers. Every integer is a rational number because it can be written as itself divided by 1.

- Irrational Numbers = numbers that cannot be written as a fraction (for example √2 and π)
  Irrational numbers have decimal expansions that go on forever without repeating. They cannot be expressed as a simple fraction. Famous examples include the square root of 2 and pi. These numbers were a major discovery in ancient mathematics because they showed that not all numbers are rational.

- Real Numbers, R = all rational and irrational numbers together
  The real numbers include every number that can be placed on a number line. They are the most general set of numbers used in basic mathematics. Every rational number is a real number, and every irrational number is a real number.

Note: In this course, the natural numbers start at 1, and the whole numbers start at 0. (Some books start the natural numbers at 0, so always check which convention is being used.)

Quick membership checks:
- 0 ∈ W, but 0 ∉ N. (Zero is a whole number but not a natural number in this convention.)
- -4 ∈ Z, but -4 ∉ W. (Negative numbers are integers but not whole numbers.)
- 1/2 ∈ Q, but 1/2 ∉ Z. (Fractions are rational numbers but not integers.)
- √2 is a real number, but √2 ∉ Q. (The square root of 2 is irrational, so it is not rational.)

These membership checks are useful for understanding the hierarchy of number sets. Each set is contained inside the next larger one: N ⊂ W ⊂ Z ⊂ Q ⊂ R. This nesting is one of the reasons set theory is so useful it lets us describe relationships between different kinds of numbers precisely.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

6. THE UNIVERSAL SET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The universal set, denoted U, is the set of ALL elements under consideration for a particular problem or discussion. Every other set in that discussion is made from elements of U. Think of the universal set as the "universe" of the problem the collection of everything that is relevant. Anything outside the universal set is simply not part of the discussion.

Examples:
- If we are talking about the digits 0 through 9, then U = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}. In this context, the number 12 is not in the universal set, so we do not consider it.
- If we are talking about students in a class, then U = the set of all students in that class. A student from another class is not in U.
- If A = {2, 4, 6} and B = {1, 3, 5}, a sensible universal set could be U = {1, 2, 3, 4, 5, 6}. This set contains every element of both A and B, so it is a valid universal set for discussing these two sets.

Key Points:
- The universal set depends on the context; it is not one fixed set for all of mathematics. In one problem, U might be the set of all integers. In another, it might be the set of all people in a room. You must always define U based on what you are discussing.
- The universal set must contain every element of every set being discussed. If a set contains an element that is not in U, then U is not a valid universal set for that problem. This is why choosing the right universal set is important it must be large enough to include everything relevant.
- The universal set is usually drawn as the big rectangle in a Venn diagram, with the other sets drawn as circles inside it. This visual representation makes it easy to see how the sets relate to the universal set and to each other. Anything outside the rectangle is not part of the discussion.

The universal set is a powerful concept because it gives us a frame of reference. When we say "the complement of A," we mean all the elements in U that are not in A. Without a universal set, the complement would be undefined because there would be no boundary for what to include. So the universal set is not just a convenient idea it is necessary for many set operations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. SETS CONTAINING SETS (NESTED SETS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

An element of a set can itself be a set. In that case the inner set counts as ONE element. This is one of the most surprising and important ideas in set theory. It means that sets can be nested inside other sets, like boxes inside boxes. The inner set is treated as a single object, no matter how many elements it contains.

Example: A = {1, {2, 3}, 4}
- The elements of A are: 1, {2, 3}, and 4.
- So n(A) = 3, not 4.
- {2, 3} ∈ A is TRUE.
- 2 ∈ A is FALSE (2 is inside the inner set, but it is not directly an element of A).

  This example is a classic trap. Many students see the numbers 1, 2, 3, and 4 and think the cardinality is 4. But the inner set {2, 3} is a single element of A. The number 2 is not directly in A it is inside the inner set. To be an element of A, an object must be at the top level of the braces. The inner set {2, 3} is at the top level, so it counts as one element. The numbers 2 and 3 are one level deeper, so they do not count as elements of A.

Example: B = {∅, {∅}}
- The elements of B are ∅ and {∅}.
- n(B) = 2.

  This example shows how the empty set can be an element of another set. The set B contains two elements: the empty set ∅ and the set {∅} (which is a set containing the empty set). These are two distinct objects, so n(B) = 2. This example is often used to illustrate the difference between ∅ and {∅}.

Rule of thumb: count only the items that sit at the "top level" of the braces, separated by commas. Everything inside an inner set is hidden from the outer set. To count elements correctly, you must identify what is directly inside the outermost braces.

This idea of nested sets is important in computer science (where sets can contain other sets as data structures), in logic (where sets of sets are used to define mathematical objects), and in advanced mathematics (where the hierarchy of sets is used to build the foundations of mathematics).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

8. CARDINALITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The cardinal number (cardinality) of set A, written n(A), is the number of distinct elements in A. Cardinality is a measure of "how many" elements a set has. It is one of the most basic and useful properties of a set.
- If A = {a, e, i, o, u}, then n(A) = 5.
- n(∅) = 0.

How to find n(A):
  Step 1: Write the set in roster form if it is not already. This makes it easy to see all the elements.
  Step 2: Cross out any repeated elements (a set only counts each element once). Duplicates do not increase the cardinality.
  Step 3: Count the remaining distinct elements. This count is n(A).

Examples:
- A = {3, 6, 9, 12}: n(A) = 4. There are four distinct elements, and none are repeated.
- B = {a, a, b, c, c}: written without repeats, B = {a, b, c}, so n(B) = 3. The repeated a and c do not count twice.
- C = { x | x is a natural number and 5 ≤ x ≤ 12 } = {5, 6, 7, 8, 9, 10, 11, 12}: n(C) = 8. There are eight numbers in this range.
- D = {1, 2, 3, ..., 50}: n(D) = 50. The ellipsis tells us the pattern continues to 50, so there are 50 elements.
- E = {0}: n(E) = 1 (it still contains one element, the number zero). Do not confuse this with the empty set, which has n = 0.

Shortcut for consecutive whole numbers:
  The number of integers from a to b inclusive is b - a + 1.
  Example: from 5 to 12 → 12 - 5 + 1 = 8 elements.

  This shortcut works because you are counting both endpoints. If you only subtracted (12 - 5 = 7), you would miss one of the endpoints. Adding 1 corrects for this. This formula is useful for quickly finding the cardinality of any set of consecutive integers.

Cardinality is not just a number it is a way to compare sets. Two sets with the same cardinality are called equivalent, even if their elements are completely different. This idea leads to the concept of equivalent sets, which we will explore in section 10.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

9. FINITE VS. INFINITE SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Finite Set: A set whose cardinality is 0 or a natural number (counting eventually stops). In other words, you can count the elements and reach an end. The process of counting terminates.
- Infinite Set: A set whose elements cannot be counted to an end (e.g., N = {1, 2, 3, ...}). No matter how long you count, there are always more elements. The process of counting never terminates.

Examples of Finite Sets:
- The letters of the English alphabet (n = 26). You can count them: A, B, C, ..., Z. There are exactly 26.
- The days in a week (n = 7). You can count them: Monday through Sunday.
- The empty set ∅ (n = 0). It has no elements, so counting stops immediately.
- { x | x is a whole number less than 1,000,000 } (very large, but still finite). Even though this set has a million elements, you could in principle count them all. The key is that counting would eventually stop.

Examples of Infinite Sets:
- The natural numbers N = {1, 2, 3, ...}. No matter how high you count, there is always a larger number.
- The integers Z = {..., -2, -1, 0, 1, 2, ...}. The set extends infinitely in both directions.
- The set of all even numbers {2, 4, 6, 8, ...}. There is no largest even number, so the set is infinite.
- The set of all fractions between 0 and 1. Between any two fractions, there is always another fraction. This set is infinite and uncountable.

Important Notes:
- "Very large" does NOT mean infinite. A set with a billion elements is still finite. The difference between finite and infinite is not about size it is about whether counting can ever finish. A finite set, no matter how large, can be counted to an end. An infinite set cannot.
- For an infinite set we do NOT write n(A) = a number. (Mathematicians use the symbol ℵ0, "aleph-null," for the cardinality of the natural numbers, but this is beyond the scope of this topic.) The cardinality of an infinite set is not a natural number, so writing n(A) = ∞ is not standard in basic set theory. Instead, we simply say the set is infinite.
- Infinite sets can still be described clearly by using an ellipsis or set-builder notation. The ellipsis (...) indicates that the pattern continues forever. Set-builder notation can also describe infinite sets precisely by stating the rule for membership.

The distinction between finite and infinite sets is fundamental in mathematics. It affects how we count, how we compare sets, and how we prove theorems. Many important results in mathematics depend on whether a set is finite or infinite.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

10. EQUAL SETS VS. EQUIVALENT SETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Equal Sets (A = B): Have the EXACT same elements (order and repetition do not matter).
  Example: {1, 2, 3} = {3, 1, 2} = {1, 1, 2, 3}.

  Equal sets are identical in every way. They contain exactly the same elements, no more and no less. The order in which the elements are listed does not matter, and repeating an element does not change the set. If you can match every element of A with an element of B and vice versa, then A and B are equal. This is the strongest form of sameness between two sets.

- Equivalent Sets (A ~ B): Have the SAME cardinality, n(A) = n(B), even if the elements are different.
  Example: A = {1, 2, 3} and B = {x, y, z} are equivalent (both have 3 elements), but NOT equal.
  Note: All equal sets are equivalent, but equivalent sets are not necessarily equal!

  Equivalent sets are "the same size" but not necessarily "the same." They have the same number of elements, but the elements themselves can be completely different. This is a weaker form of sameness than equality. Two sets can be equivalent without being equal, but two sets cannot be equal without being equivalent.

One-to-One Correspondence:
  Two sets are equivalent when their elements can be paired up one-to-one, with nothing left over in either set.
  Example: A = {1, 2, 3} and B = {x, y, z}
     1 ↔ x
     2 ↔ y
     3 ↔ z
  Every element of A has exactly one partner in B, and vice versa, so A ~ B.

  The idea of one-to-one correspondence is the key to understanding equivalence. It means you can draw a perfect matching between the two sets. Every element in the first set gets exactly one partner in the second set, and every element in the second set gets exactly one partner in the first set. Nothing is left over on either side. This is how we compare the sizes of sets without counting them.

  Two sets that cannot be paired up this way are NOT equivalent.
  Example: {1, 2, 3} and {a, b} cannot be matched, since 3 has no partner.

Quick Comparison:
  Question                              Equal Sets     Equivalent Sets
  Same elements?                        Yes            Not necessarily
  Same number of elements?              Yes            Yes
  Does order or repetition matter?      No             No
  {1, 2, 3} and {3, 2, 1}               Equal and equivalent
  {1, 2, 3} and {a, b, c}               Equivalent, NOT equal
  {1, 2, 3} and {1, 2}                  Neither equal nor equivalent

This table summarizes the key differences. Equal sets are a special case of equivalent sets they are equivalent sets that also happen to have the same elements. The distinction between equal and equivalent is subtle but important. It allows mathematicians to compare sets based on size alone, even when the elements are completely different. This idea is fundamental in many areas of mathematics, including counting, probability, and the study of infinite sets.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

11. COMMON MISTAKES TO AVOID
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Writing {∅} or {0} for the empty set. Both of these contain one element; the empty set is ∅ or { }. The empty set has no elements, so its cardinality is 0. {∅} and {0} each have cardinality 1.
- Counting repeated elements twice. {1, 1, 2} has only 2 distinct elements. The repeated 1 does not make the set larger.
- Counting the elements inside an inner set. For {1, {2, 3}}, n = 2, not 3. The inner set {2, 3} counts as one element.
- Confusing equal with equivalent. Equal sets share the same elements; equivalent sets only share the same count. All equal sets are equivalent, but not all equivalent sets are equal.
- Using ∈ when talking about subsets. ∈ links an ELEMENT to a set; it does not link two sets in the way a subset symbol does. For example, 2 ∈ {1, 2, 3} is correct, but {2} ∈ {1, 2, 3} is not.
- Forgetting that order does not matter: {a, b, c} and {c, b, a} are the same set. The order of listing is irrelevant.
- Mixing up strict (<, >) and inclusive (≤, ≥) inequalities in set-builder notation. Strict inequalities exclude the endpoints; inclusive inequalities include them.
- Assuming a very large set is infinite. A set with a billion elements is still finite because counting can eventually stop.
- Forgetting whether the natural numbers start at 0 or 1 in the convention being used. Always check the convention before answering questions about membership.

These mistakes are common because set notation can be subtle. The best way to avoid them is to slow down and check each step carefully. Ask yourself: What are the top-level elements? Did I count duplicates? Am I using the right symbol? A little care goes a long way.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

12. STEP-BY-STEP PROBLEM SOLVING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To write a set in roster form from set-builder notation:
  1. Identify the allowed values for x (for example, integers, natural numbers, months).
  2. Apply every condition in the rule (inequalities, divisibility, and so on).
  3. List all values that pass, in order, inside { }.
  4. Remove duplicates.

To find the cardinality of a set:
  1. Put the set in roster form.
  2. Remove duplicates.
  3. Count the top-level elements.

To compare two sets:
  1. Check the elements: identical elements means equal.
  2. If the elements are not identical, compare n(A) and n(B): the same count means equivalent.
  3. Otherwise, they are neither equal nor equivalent.

These step-by-step procedures are like recipes. If you follow them carefully, you will get the right answer. The key is to be systematic and not skip steps. With practice, these procedures will become automatic, and you will be able to solve set problems quickly and accurately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

13. PRACTICE PROBLEMS (WITH ANSWERS)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Problem 1: Write { x | x is an integer and -3 < x < 2 } in roster form and find its cardinality.
  Answer: {-2, -1, 0, 1}; n = 4. (The endpoints -3 and 2 are excluded because the inequalities are strict.)

Problem 2: Write {5, 10, 15, 20} in set-builder notation.
  Answer: { x | x is a multiple of 5 and 5 ≤ x ≤ 20 }.

Problem 3: Let A = {2, 4, 6, 8, 10}. True or false: (a) 6 ∈ A, (b) 12 ∈ A, (c) n(A) = 5.
  Answer: (a) True, (b) False, (c) True.

Problem 4: Are {a, b, c, d} and {1, 2, 3, 4} equal, equivalent, both, or neither?
  Answer: Equivalent, but not equal. Both have 4 elements, but the elements are different.

Problem 5: Find n(S) if S = {1, {2, 3}, ∅}.
  Answer: n(S) = 3. The elements are 1, {2, 3}, and ∅.

Problem 6: Is { x | x is a whole number less than 0 } the empty set?
  Answer: Yes. The whole numbers start at 0, so no whole number is less than 0.

Problem 7: Decide whether each set is finite or infinite: (a) letters of the English alphabet, (b) integers greater than 5, (c) multiples of 3.
  Answer: (a) Finite (n = 26), (b) Infinite, (c) Infinite.

Problem 8: Find n(B) if B = {x, y, x, z, y}.
  Answer: Written without repeats, B = {x, y, z}, so n(B) = 3.

Problem 9: How many elements are in { x | x is a natural number and 7 ≤ x ≤ 31 }?
  Answer: 31 - 7 + 1 = 25 elements.

Problem 10: Which of these is NOT a well-defined set? (a) the vowels in the word "mathematics", (b) the best songs of all time, (c) the odd numbers less than 10.
  Answer: (b). "Best" is a matter of opinion.

These problems cover the main ideas of this topic. Try to solve them on your own before looking at the answers. If you get stuck, review the relevant section. With practice, you will become comfortable with all aspects of basic set concepts.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

14. KEY TAKEAWAYS / SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Sets are well-defined collections of distinct elements, written with { }.
- A set can be described in words, in roster form, or in set-builder notation.
- Use ∈ and ∉ to indicate membership; use ∅ or { } (never {∅}) for the empty set.
- The universal set U contains every element under consideration in a given problem.
- An element can itself be a set, and an inner set counts as one element.
- Cardinality n(A) counts distinct elements in A.
- Sets are finite (counting ends) or infinite (counting never ends); "very large" is not the same as infinite.
- Equal sets have identical elements; equivalent sets have the same number of elements and can be matched one-to-one.
- All equal sets are equivalent, but not all equivalent sets are equal.

These takeaways capture the essence of basic set concepts. If you understand these points, you have a solid foundation for further study of set theory and its applications in mathematics.
`,
  examples: [
    "Roster form of { x | x ∈ N and x < 5 } is {1, 2, 3, 4}.",
    "If S = {red, blue, green}, then red ∈ S, yellow ∉ S, and n(S) = 3.",
    "Sets {a, b, c} and {c, a, b} are equal (and therefore also equivalent).",
    "Sets {10, 20, 30} and {cat, dog, bird} are equivalent because both have cardinality 3.",
    "The set of months with 32 days is the empty set ∅, with n(∅) = 0.",
    "The set { x | x is a multiple of 5 and 5 ≤ x ≤ 25 } in roster form is {5, 10, 15, 20, 25}, so its cardinality is 5.",
    "For A = {1, {2, 3}, 4}, n(A) = 3, {2, 3} ∈ A is true, but 2 ∈ A is false.",
    "{0} and {∅} are not empty sets; each has cardinality 1.",
    "If U = {1, 2, 3, ..., 10}, then U is the universal set for any discussion involving the numbers 1 through 10.",
    "The set of integers greater than 5 is infinite, while the set of letters in the English alphabet is finite with n = 26.",
    "The sets {1, 2, 3} and {a, b} are not equivalent because their elements cannot be matched one-to-one.",
  ],
};

export default topic;
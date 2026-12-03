# Chapter 9 · Which column in the house-price table should you cover?

[Contents](../../README.md) · [Previous chapter · Cover the sale price. How close can you get?](02-01-learning-from-sales.md)

**About 7 minutes. All you need is paper and a pen.** You'll set up a pricing exercise yourself. Decide what one row represents, which columns the appraiser can use, and which column to save until it's time to check the answers.

## How one appraiser gets every price right

It's Monday, and you need to estimate a home's price before a contract has been signed. A colleague who showed you the ropes sends you three past sales. Floor area was measured on the day each home was listed. The building's age came from records available at the time. The final sale price and the actual commission were entered only after signing.

| Sale ID | Area (square meters) | Age when listed (years) | Sale price (in 10,000 yuan) | Actual commission (in 10,000 yuan) |
|---|---:|---:|---:|---:|
| A | 50 | 12 | 100 | 1.00 |
| D | 65 | Unrecorded | 128 | 1.28 |
| E | 65 | 8 | 145 | 1.45 |

We made up all three rows. Assume the actual commission is exactly one percent of the final price and is determined only after the sale. Leave the last column visible for a moment. Cover the sale price and ask yourself, “Is there a shortcut that would get me every answer right on this old table?”

Try D. Read off the commission of 1.28 and multiply it by 100 to get 128. This works on all three rows. But if you asked the agent on Monday how much commission they actually collected, they'd say, “We haven't sold it yet. How could we have an actual figure?” The trouble is that you gave the appraiser **a table completed later**.

## Define one row, then assign jobs to the columns

Think of the table as three practice questions with answers. Row D is one question. Its 65 square meters are a clue, and its price of 128 is the answer you'll check when marking it. The actual commission is like a number showing through from the back of the answer sheet. Real tables are harder than workbooks because nobody has printed separate question and answer pages. You have to ask when and how each column was filled in.

- An **[example](../../appendix/glossary.md#term-example)** is the [individual case](../../appendix/glossary.md#term-example) you want to predict or observe. Here one row represents one sale. The same home sold again years later would give us another sale.
- A **[feature](../../appendix/glossary.md#term-feature)** is an [input clue](../../appendix/glossary.md#term-feature) the estimator can use. Area qualifies. So might the building's age if available at listing. Availability tells us only that we could have used it at the time. To find out whether it helps, use one batch of old sales to choose a method, then test it on another batch.
- A **[label](../../appendix/glossary.md#term-label)** is the [target answer](../../appendix/glossary.md#term-label) you want to estimate and later check against. Here it's the actual sale price, which can be a number like 128. A label needn't be a category name like “good” or “bad.”

Gather many [examples](../../appendix/glossary.md#term-example) recorded on the same basis and you have a **[dataset](../../appendix/glossary.md#term-dataset)**, the [collection of records](../../appendix/glossary.md#term-dataset) used in this chapter. The sale ID helps match D's area to D's sale price. In this experiment its only job is identifying the row. Putting A, D and E in that order provides no basis for a price estimate.

## Put the table back on a timeline

| What you're doing | What the estimator should see at that point | Where the sale price comes in |
|---|---|---|
| Learning from old files | For each row, give it only clues available when the listing was appraised | Keep the historical price to compare the estimate with the outcome and choose a method |
| Estimating a new home's price on Monday | Use the same kinds of clues known at the time for the new home. Record missing information honestly | The price is still unknown. Write down the estimate first |
| Checking the estimate later | Retrieve the estimate saved on Monday | After the sale, look up the actual price by ID and check the error |

```mermaid
flowchart LR
    A["At listing, save the area and the age available then"] --> B["Write the estimate and identify the property"]
    B --> C["Enter the final price and actual commission after signing"]
    C --> D["Match the estimate to the price for the same sale"]
```

<a id="leakage-commission"></a>
Learning from historical answers is the point of this exercise. Include a commission calculated from an answer among the inputs, though, and the old table supplies a clue you'd never have when appraising a new home. This is **[data leakage](../../appendix/glossary.md#term-data-leakage)**. Here the information that “[leaks](../../appendix/glossary.md#term-data-leakage)” is information about the answer crossing a boundary set for the exercise. That's a different question from whether someone took anyone's personal data. Other boundaries can be crossed too, for instance if you use records reserved for the final test to decide which method to adopt. [scikit-learn's explanation of data leakage](https://scikit-learn.org/stable/common_pitfalls.html#data-leakage)

## Try it · Make two cards for a new colleague

Write “D” on two slips of paper. One goes to the appraiser at listing. The other goes into the folder used for checking after signing. Put each of the four pieces of information besides the ID in its proper place. Check once more. Does the first card let someone copy out the answer directly from another number?

<details><summary>See what goes on the two cards</summary>

The listing card reads “D, 65 square meters, age unrecorded.” The checking card reads “D, sale price 128, actual commission 1.28,” both in units of 10,000 yuan. To calculate the appraisal error, you need only the previously saved estimate and the final price. The commission is a later accounting record and could be filed separately. If the appraiser asks whether the age is zero, say “unrecorded.” Then decide whether to look it up in records that already existed when the home was listed. Filling in zero turns an unknown into a very specific claim.
</details>

Now your colleague sends another row, “D, 65, unrecorded, 128, 1.28.” Should you delete it, or delete E because its area is also 65 square meters? Check the sale ID and original documents for the two D rows first. If the same sale was imported twice, keep one valid record. E has its own ID and documents. A matching area doesn't make it the same sale. If the two copies of D have different prices, check the original documents to find the corrected value. Keeping the more recently uploaded file won't necessarily resolve the conflict.

## Common misconceptions

**“Delete the answer column and everything left can be used for prediction.”** The commission still reveals the answer even though its header doesn't say “sale price.” Asking who filled in the cell, from what source, and whether it was there on appraisal day is more revealing than reading column names alone.

**“The tidier the data, the more truthful it is.”** D's missing age and the equal areas of D and E could both reflect the files faithfully. Filling gaps, deleting records and removing duplicates all change what the computer learns from. Have a reason for each change.

## Go further · Change the question and a column changes jobs

Consider D again. A week after the sale, the accountant asks, “We have the confirmed contract price. How much commission should we collect under our agreement?” The confirmed 128 is available for this accounting task. Calculate the amount due, 1.28, then compare it with the actual amount on the books. An explicit contract rule makes a single calculation enough. For Monday's advance appraisal, the sale still comes before the actual commission. A figure known a week later can't be carried back to Monday.

**An expert's perspective.** Even if the column is still called “area,” check which version the historical table retains. Suppose the listing says 65 square meters, a survey at signing corrects this to 63, and the system overwrites the old value with 63. Export the database today and the column name looks fine, yet the old appraisal exercise now uses a measurement available only later. Keep a snapshot of the original inputs, or record both when a value took effect and when someone could actually look it up. Replay a sale with a known correction. If all you have is the final snapshot, specify which earlier moments can't be reconstructed. A score based on final values doesn't establish what was achievable on Monday.

## Recap and self-check

Before opening the table, finish the sentence “At what time, for which individual case, am I trying to predict what?” It determines what counts as one [example](../../appendix/glossary.md#term-example), which fields can be [features](../../appendix/glossary.md#term-feature), and which outcome serves as the [label](../../appendix/glossary.md#term-label). A file that's complete today may contain things nobody could see when doing yesterday's work.

<details><summary>① If we're estimating the sale price, does changing “actual commission in 10,000 yuan” to “actual commission in yuan” solve the problem?</summary>

Only the units have changed. The time when the figure becomes available and its connection to the final sale price stay the same. You still can't use it at listing.
</details>

<details><summary>② D and E have the same area. Why keep both when choosing a method?</summary>

One [example](../../appendix/glossary.md#term-example) here is one sale. These transactions have their own documents and outcomes. Equal areas don't show they're the same sale.
</details>

<details><summary>③ Can another home's listing price serve as the answer for this home's sale price?</summary>

You're checking how much this particular home actually sold for. The other home's asking price belongs to a different record and means something different. Even the same home's listing price can't replace its actual sale price as the answer.
</details>

**Chapter terms** · [Example](../../appendix/glossary.md#term-example) · [Feature](../../appendix/glossary.md#term-feature) · [Label](../../appendix/glossary.md#term-label) · [Data leakage](../../appendix/glossary.md#term-data-leakage)

[← Chapter 8 · Cover the sale price. How close can you get?](02-01-learning-from-sales.md) · [Look up a term](../../appendix/glossary.md) · [Back to contents](../../README.md) · [Chapter 10 · The estimator has two knobs. Where does the area go? →](02-03-parameters.md)

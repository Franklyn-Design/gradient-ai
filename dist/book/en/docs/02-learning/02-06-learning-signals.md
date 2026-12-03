# Chapter 13 · How can a computer learn when nobody marks each answer?

[Contents](../../README.md) · [Previous chapter · Why can perfect guesses on old cards lead to worse guesses on new ones?](02-05-fitting.md)

**About 8 minutes. All you need for the exercise is paper and a pen.**

To work out what a computer is learning, ask where its feedback comes from after it tries something. The book club's office has four folders. Each contains a different kind of material from the same club, including previously sorted letters, uncategorized book records, book descriptions, and feedback from several rounds of recommendations.

<a id="supervised-learning"></a>
## 1. Letters a colleague has already sorted

“Can you move my Sunday registration to next week?” A staff member filed this letter under “reschedule.” Another letter asked, “Can I borrow the book for another week?” It went under “renew.” Show the computer many pairs like that. Then give it an unsorted letter and see whether it can pick the right category.

Each old letter comes with a category for checking. Learning from [inputs paired with target answers](../../appendix/glossary.md#term-supervised-learning) is called **[supervised learning](../../appendix/glossary.md#term-supervised-learning)**. A teacher needn't be present in real time. An answer can come from an outcome that has already happened. The house prices in previous chapters were numerical answers obtained after the sale. To test a mail sorter, you still need some old letters with reliable categories that weren't used for learning.

<a id="unsupervised-learning"></a>
## 2. A pile of book records nobody has grouped

Change the question. The librarian wants to shelve books together if people often borrow them on the same visit, then check whether the sections are convenient. Each checkout slip retains only the titles taken out together. The computer gets many slips, with no “correct groups” supplied in advance. It can find which books commonly appear together. The librarian can inspect each group, see whether it makes sense, and decide whether it suggests a change to the shelves. Looking for [structure in data without given target answers](../../appendix/glossary.md#term-unsupervised-learning) is called **[unsupervised learning](../../appendix/glossary.md#term-unsupervised-learning)**.

Suppose *Birdwatching Handbook* and *Lakeside Trails* are often borrowed together. Grouping them supports the observation that readers take them out together. It doesn't mean the librarian has approved them as belonging to the same academic subject. Change the task to predicting the library's established subject headings and supply many books with those headings already attached, and the learning task changes too.

<a id="self-supervised-learning"></a>
## 3. The books supply their own practice answers

The third folder holds original book descriptions. Take the sentence “For birdwatching at night, bring binoculars.” Temporarily cover “binoculars” and have the computer predict the missing text from the rest. To check, look at the same sentence with the word uncovered. In the next sentence you can cover a different position and make another exercise. Constructing [learning targets from the material itself](../../appendix/glossary.md#term-self-supervised-learning) is called **[self-supervised learning](../../appendix/glossary.md#term-self-supervised-learning)**.

People specify how to make the questions without handwriting an answer for every sentence. “Bring …” could reasonably continue with “a flashlight.” The original sentence supplies what this particular [training](../../appendix/glossary.md#term-training) exercise asks you to restore. Other wordings can make sense in the world. BERT is a real example. Before learning specific tasks, it practices with large amounts of text in a stage called [pretraining](../../appendix/glossary.md#term-pretraining). One exercise masks some [tokens](../../appendix/glossary.md#term-token), the small pieces of text the computer handles separately, and asks it to predict the original content. Some [language models](../../appendix/glossary.md#term-language-model) instead use preceding text to predict the next [token](../../appendix/glossary.md#term-token). The two exercises take different forms and both can draw their answers from existing text. [Original BERT paper](https://arxiv.org/abs/1810.04805)

<a id="reinforcement-learning"></a>
## 4. One decision changes what you'll see next

The final folder records how the club chooses books for its weekly display. Suppose the club first simulates four weeks on paper. Each week it can pick a familiar subject or a new one, then see whether readers borrow the books and how many they finish. Putting a book on display occupies that spot and changes which books can count as new recommendations next week. The computer is learning how to choose in different situations, aiming for the best cumulative result over several weeks. Learning a [policy for choosing actions](../../appendix/glossary.md#term-reinforcement-learning) through actions, feedback and the situations that follow is called **[reinforcement learning](../../appendix/glossary.md#term-reinforcement-learning)**.

An action earns a reward signal. For example, the simulation might award one point for each book a reader finishes. Even if this week's choice earns two points, nobody tells the computer how many it would have earned for choosing a different book. There's no answer sheet telling it which book it should have picked each week. Suppose the librarian changes the reward to count only how often someone opens the cover. More readers might open books while the number who finish one stays the same. Choosing a measure is part of designing the task.

Imagine being the staff member training someone for a shift. Open the first folder and you can show the correct categories from earlier work. Open the fourth and usually all you see is how much people read the books that actually went on display that week. The analogy illustrates only where feedback comes from. To adjust using many examples, the computer needs to turn book records, the content to predict, or cumulative rewards into quantities it can compute with.

```mermaid
flowchart TD
 A["What does the book club want the computer to learn?"] --> B["Paired inputs and targets: learn categories from sorted letters"]
 A --> C["No group names: find structure in books borrowed together"]
 A --> D["The material supplies questions: mask text and restore it"]
 A --> E["Actions affect later weeks: choose books using cumulative feedback"]
```

## Try it · Trace each task back to its feedback

For each of the four jobs, finish the sentence “It checks or adjusts by using …” Cover the second column with a piece of paper. Read the first column, name the material you think you'd need, then uncover the answers.

| The computer's job | Where the feedback comes from |
|---|---|
| Predict which category a letter belongs in | A batch of old letters already assigned to categories |
| Find books often taken out together | No fixed groups are supplied. Look for recurring structure in checkout slips |
| Restore a temporarily hidden part of a book description | Reopen the original text to check |
| Choose display books for four successive weeks so more books get finished | This week's choice affects next week's situation. Observe cumulative feedback over several weeks |

Change one task. Replace “recommend” with “make one prediction for each old recommendation record about whether the book was subsequently borrowed.” Supply the corresponding historical outcome for each. This can be set up as [supervised learning](../../appendix/glossary.md#term-supervised-learning). Likewise, a task called “grouping” needn't be unsupervised. Ask whether the correct groups were supplied in advance.

## Common misconceptions

**“If the librarian isn't standing there, the computer can only discover groups on its own.”** If incoming letters have already been paired with their historical categories, the computer can check its answers even after the librarian goes home. Look for targets in the old records.

**“One point per checkout means the computer must be learning to choose books over time.”** A past checkout can also be a prediction target. To say the system is learning a policy for selecting books, specify the actions it can take, the feedback it observes and how that feedback influences later choices.

## Go further · Can these methods work together in one service?

A mail assistant can first practice restoring original text using a large collection without category labels. Then it can learn a specific classification task from letters actually filed by category. The first step gets its targets from the text itself, the next from the office's records. Some textbooks place self-supervised learning under a broad definition of unsupervised learning because the raw material has no human-supplied [labels](../../appendix/glossary.md#term-label). Giving it its own heading makes clear that a computable target really does exist during [training](../../appendix/glossary.md#term-training). The classifications answer different questions. Say which convention you're using. [Learning tasks in the introduction to *Dive into Deep Learning*](https://d2l.ai/chapter_introduction/index.html)

**An expert's perspective.** The club can compare two mail sorters' predictions against old records. Seeing the outcome of one action, however, doesn't tell you what the other action would have done. If two books were always displayed in different locations, some difference in borrowing could be due to placement. To assess a new recommendation policy, check which actions have actually been tried, whether you can link the feedback to the corresponding action, and whether the cumulative measure reflects the purpose of the activity. [Reinforcement learning textbook](https://mitpress.mit.edu/9780262039246/reinforcement-learning/) · [Google's introduction to machine learning](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml)

## Recap and self-check

Before naming a learning task, finish this sentence on paper. “What did the computer do, and what did it then use to improve?” Historical answers, structure in the material, targets made from the original text and returns from repeated actions can give the same club quite different learning tasks.

<details><summary>① A librarian writes a letter by hand but doesn't categorize it. If you're only looking for words that occur together, does the handwriting mean someone provided a correct answer?</summary>

No. Writing a letter and supplying its correct category are different jobs. The task asks only for words that occur together. Nobody supplied fixed categories.
</details>

<details><summary>② You completed “For birdwatching, bring …” with “a flashlight.” It makes sense in real life. Why might the exercise mark it wrong?</summary>

The exercise checks the original text that was covered. The sentence said “binoculars,” so another sensible continuation still fails to restore this particular target.
</details>

<details><summary>③ More display books were borrowed this week. Have you found the method that will make readers finish the most books over the long term?</summary>

It's too early to say. Borrowing and finishing are different, and one week differs from a cumulative total over many weeks. Record the number finished, which matches the goal, then test the selection method under suitable comparison conditions.
</details>

[← Chapter 12 · Why can perfect guesses on old cards lead to worse guesses on new ones?](02-05-fitting.md) · [Look up a term](../../appendix/glossary.md) · [Back to contents](../../README.md) · [Chapter 14 · Has the assistant learned again just by reading my letter? →](02-07-training-and-inference.md)

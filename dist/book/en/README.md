# Gradient: From Zero to Frontier in AI

Conceived and planned by Franklyn · Written by OpenAI Codex

**[Read the book online](https://gradient.franklyn.design/en/)** · [中文版](../README.md)

[Start with the preface →](docs/00-guide/00-00-preface.md) · [Ten-question opening quiz](docs/00-guide/00-03-self-check.md) · [Glossary](appendix/glossary.md)

**Edition length** 4 parts · 31 chapters · 48,299 words

Word counts include chapter headings, examples and answers. They exclude code, diagram source, navigation, the preface, part introductions, opening quiz and glossary. Numbers alone do not count as words.

## Part I · How Machines Learn to Decide

[Part I introduction](docs/00-guide/part-1.md) Test a rule against real-looking mail, then ask what a product description actually promises.

| Chapter | A question to read for | Words |
|---|---|---:|
| [Chapter 1 · One Email and Four Terms People Mix Up](docs/01-basics/01-01-learning.md) | What can a product's claim to use a large model tell you? What do you still need to test? | 1,625 |
| [Chapter 2 · From a Rulebook to an Assistant That Can Draft Replies](docs/01-basics/01-02-history.md) | Why has the same inbox called for several different approaches over the years? | 1,626 |
| [Chapter 3 · A Quick Reference to 60 Essential Terms](docs/01-basics/01-03-sixty-terms.md) | When someone uses an unfamiliar term, can you explain it and ask how to check the claim? | 4,517 |
| [Chapter 4 · Making Sense of a Product Pitch](docs/01-basics/01-04-product-claims.md) | What exactly do “72.7B,” “128K” and “can call tools” each promise? | 1,462 |
| [Chapter 5 · One Notice, Four Ways to Ask “Can It Answer?”](docs/01-basics/01-05-capabilities.md) | A notice tells you who qualifies for a refund. Can it tell you whether the money has arrived? | 1,846 |
| [Chapter 6 · Using an AI Assistant for the First Time: A Note for the Next Shift](docs/01-basics/01-06-first-assistant.md) | How do you hand over a shift without inventing a name for the person moving the projector? | 1,590 |
| [Chapter 7 · Am I Using ChatGPT or OpenAI?](docs/01-basics/01-07-product-model-organization.md) | Does the name at the top of a chat window tell you which model wrote this reply? | 1,732 |

## Part II · Finding Patterns in Examples

[Part II introduction](docs/00-guide/part-2.md) Teach a computer to price a house, then use fresh records to check what it learned.

| Chapter | A question to read for | Words |
|---|---|---:|
| [Chapter 8 · Cover the sale price. How close can you get?](docs/02-learning/02-01-learning-from-sales.md) | An estimator gets every old price right. Why might it miss the price of another home of the same size? | 1,403 |
| [Chapter 9 · Which column in the house-price table should you cover?](docs/02-learning/02-02-rows-and-columns.md) | You covered the sale price. Which other column might still give away the answer? | 1,496 |
| [Chapter 10 · The estimator has two knobs. Where does the area go?](docs/02-learning/02-03-parameters.md) | Two estimators both quote 1.2 million yuan. What test would tell their methods apart? | 1,334 |
| [Chapter 11 · When the estimate is off, which way should you turn the knob?](docs/02-learning/02-04-gradient-descent.md) | How can two downhill steps bring you right back to your starting point? | 1,351 |
| [Chapter 12 · Why can perfect guesses on old cards lead to worse guesses on new ones?](docs/02-learning/02-05-fitting.md) | When should you open each of three stacks of records to find out whether your chosen method works? | 1,415 |
| [Chapter 13 · How can a computer learn when nobody marks each answer?](docs/02-learning/02-06-learning-signals.md) | How does the feedback for predicting a loan differ from the feedback for choosing a book to recommend? | 1,535 |
| [Chapter 14 · Has the assistant learned again just by reading my letter?](docs/02-learning/02-07-training-and-inference.md) | One note changes the way a message is filed. Did the rule for every future message change? | 1,431 |
| [Chapter 15 · Two mail sorters each got eight letters right. Which would you choose?](docs/02-learning/02-08-classification-metrics.md) | Two mail sorters each score eight out of ten. Why might one cost the shopkeeper more? | 1,369 |

## Part III · A Toolkit for Math and Programming

[Part III introduction](docs/00-guide/part-3.md) Work out the answer on paper before handing the same calculation to a program.

| Chapter | A question to read for | Words |
|---|---|---:|
| [Chapter 16 · Which Two Character Cards Are Closest?](docs/03-toolbox/03-01-vectors.md) | Why can changing centimeters to millimeters change which two people appear closest? | 1,362 |
| [Chapter 17 · How Many Handouts Does Each Room Need?](docs/03-toolbox/03-02-matrix-multiplication.md) | Can an order sheet and a recipe table tell you how much of each of three supplies to send to each room? | 1,344 |
| [Chapter 18 · How Fast Does the Error Change When You Nudge the Dial?](docs/03-toolbox/03-03-derivatives.md) | Your score sheet says 20. Which way should you turn the dial to reduce the error? | 1,348 |
| [Chapter 19 · What Does a Probability Table Say About the Next Word Card?](docs/03-toolbox/03-04-probability.md) | Why might the same opening sometimes lead to “pen” and sometimes to “book”? | 1,479 |
| [Chapter 20 · Can a Computer Count the Draws Correctly?](docs/03-toolbox/03-05-python.md) | How can you run a small program on your own records and find out why it skipped both draws of 5? | 1,511 |
| [Chapter 21 · Let the Computer Adjust a Quote Using the Slope](docs/03-toolbox/03-06-autograd.md) | Before changing a quote, can the computer reproduce the slope of −8 you found on paper? | 1,576 |
| [Chapter 22 · Why Can a Thousand Kitchen Assistants Be Slower Than One Cook?](docs/03-toolbox/03-07-gpu.md) | Is it worth moving to another kitchen to measure two spoonfuls? What about twenty thousand? | 1,619 |

## Part IV · Deep Learning

[Part IV introduction](docs/00-guide/part-4.md) Follow a single number from a price quote all the way to the output of a tiny text generator.

| Chapter | A question to read for | Words |
|---|---|---:|
| [Chapter 23 · What do the two middle cells in a price estimator do?](docs/04-deep-learning/04-01-neurons.md) | Can you draw the calculation that charges a premium only for floor area above 60 square meters? | 1,332 |
| [Chapter 24 · What happens if we erase the rule that turns negative numbers into zero?](docs/04-deep-learning/04-02-activation.md) | Why does adding ten square meters raise one quote by 200,000 yuan and another by 250,000? | 1,313 |
| [Chapter 25 · The quote is two yuan too high. Which numbers should we trace back?](docs/04-deep-learning/04-03-backprop.md) | When tracing an error backward, when do you multiply by a local rate and when do you add? | 1,656 |
| [Chapter 26 · How can two people practise on the same four stock orders and drift apart?](docs/04-deep-learning/04-04-training-controls.md) | Is the step too large, did you pick different orders, or did you change the scoring rule? | 1,790 |
| [Chapter 27 · How does a sliding window find the edge of a label?](docs/04-deep-learning/04-05-convolution.md) | Why do the same four multipliers mark a black-and-white border wherever it falls on a sticker? | 1,517 |
| [Chapter 28 · After four shift changes, what does the library request still remember?](docs/04-deep-learning/04-06-recurrent.md) | If each shift can leave just one note, how can the last shift remember the original pickup location? | 1,025 |
| [Chapter 29 · Which card tells us where to collect the book?](docs/04-deep-learning/04-07-attention.md) | How do you separate what you want to find, the clue on a card, and the information it carries? | 1,073 |
| [Chapter 30 · How do three word cards pass through a translation model?](docs/04-deep-learning/04-08-transformer.md) | Three cards go in and two translation positions need scores. What shape is each table along the way? | 1,223 |
| [Chapter 31 · Which branch comes next? Build a tiny next-word predictor](docs/04-deep-learning/04-09-mini-transformer.md) | Can a program learn each borrower's pickup location? How can you check that it never saw the answer in advance? | 1,399 |

[Appendix · Glossary](appendix/glossary.md)

# Chapter 13 · Look it up first: retrieval, web search, and citations

## Who brought last week's score to the workbench?

Imagine you missed a final last weekend. You open two chat windows, tell each the name of the competition, the date, and the two teams, then ask the same question. “What was the score, and what did the player who equalized say after the match?”

The first assistant says it lacks recent information and points you to the tournament website. The second flashes a search indicator, lists the score and the goalscorers, and appends three blue links to its account of the post-match remarks. It reads as if someone has just put down the sports pages. Is the second model newer? Did somebody put last night's result into its parameters overnight?

Keep another possibility in view. The same set of trained parameters can give quite different answers when supplied with different material. One window lacks the result. The other has just received a match report. That's already enough to account for the difference. In the other direction, an assistant saying “I checked,” or an indicator showing that a search ran, doesn't tell you what the search returned or whether it captured the interview. If you're writing the result into a briefing, which interview actually contains those words?

## The date on the reference book and the size of the filing cabinet

<a id="knowledge-cutoff"></a>

Ask an assistant for recent news and you may encounter a date called a **[knowledge cutoff](../../appendix/glossary.md#term-knowledge-cutoff)**. It's an indication of roughly how far the training information for that model version extends. Think of the copy deadline for a reference book. Not every book published before that date found its way into the volume. It may list someone's old job title perfectly accurately for the time, with no assurance that the person still holds that position. Different sources, training stages, and model versions can have different periods of coverage.

If a final took place after a model had finished training, the fixed parameters didn't encounter the actual outcome during that training. It might still guess the score. Making a lucky guess and receiving the record of yesterday's game are different ways of getting an answer that happens to be right. Paste the report under the question and the situation changes immediately. The training date stays put, but today's input now reaches as far as yesterday.

Archives pose another problem entirely. Imagine fifteen years’ worth of policies, contracts, and troubleshooting manuals at a company. An employee asks, “How much can I claim for a hotel on a business trip?” The answer might be on page eight of a document signed five years ago and still in force. The model may never have seen the internal policy. Even if the company has access to every file, spreading tens of thousands of documents across the workbench for a single figure is cumbersome. And right below that figure there may be some small print saying “in this region only.”

Two rather different inconveniences lead to the same question. Yesterday's news isn't in the old reference book, and the filing cabinet is too big to empty onto the desk. Could someone find the handful of relevant pages first and let the assistant work from those?

## Find a few useful passages first

<a id="retrieval"></a>

Looking for relevant material in web pages, files, or another accessible collection in response to a question is called **[retrieval](../../appendix/glossary.md#term-retrieval)**. An employee asks how much they can “spend on a hotel,” while the policy goes under “reimbursement ceilings for overnight accommodation.” A system can search for the words, look for passages with a similar meaning, or combine the two methods. Even a close match still needs checking for the applicable version.

<a id="rag"></a>

Retrieving material and then letting a model use it to compose its answer is called **[retrieval-augmented generation](../../appendix/glossary.md#term-rag)**, usually shortened to **[RAG](../../appendix/glossary.md#term-rag)**. In 2020, Patrick Lewis and colleagues published a paper using that name. They combined a generator with an external collection it could retrieve from and tested the model on knowledge-intensive tasks. Today's web-enabled assistants and company search tools can use related ideas. The paper describes a particular model. It isn't an engineering diagram for every chat product.

Stay with the employee's hotel bill. Picture four things happening.

1. The software takes “How much can I claim for a hotel?” as a search query. It might rephrase it as “travel, accommodation, reimbursement limit.” The files it's allowed to search determine which cabinets it can open.
2. Out of the pages and passages it finds, it chooses some that appear relevant. It may bring back the accommodation table from the approved policy together with the paragraph grouping cities into price bands.
3. The passages, their identifying information, and the user's question can now go into the same input. There's our workbench from Chapter 12. You handed the model the outing notice yourself. This time some software went to the cabinet and pulled out a few pages for you.
4. The model uses the material to compose its answer. The product may also attach a website, filename, page number, or paragraph number to a claim so a reader can find it again. Some systems continue looking things up while answering. How they attach sources can vary too.

<a id="citation"></a>

A reference pointing from a statement to a particular source is a **[citation](../../appendix/glossary.md#term-citation)**. It might be a web link, or it might say “Travel Policy, page 8, accommodation table, second row.” It gives you a very specific route back to the evidence. Whether the row says “also applies to interns” is something you can find out by making the trip.

Looking up a policy on a particular occasion doesn't require retraining the model. Documents can be updated or removed, and a product may keep or reuse retrieved material. If today's question arrives with a revised policy, the same model can give a more up-to-date answer. It's still composing a reply, this time with a few new pages in front of it.

## How can a genuine link end up on the wrong sentence?

A blue reference marker is reassuring. Three at the end of a sentence may even feel like three independent checks. Trace the journey back along the route we just followed and you'll find at least four places where something can go awry.

**First, the crucial half of the passage never came back.** Imagine a fictional notice promising a grant of five thousand to eligible applicants. The next paragraph limits it to people who have been enrolled continuously for three years. The system retrieves only the first paragraph. “You can claim five thousand” might now appear in the answer. The amount comes from a real notice in this example, the link leads to the right page, and the condition that determines whether *you* qualify is still in the next paragraph. A site that's temporarily inaccessible, a scanned table that didn't come through, or a title that uses very different words can also leave the needed material off the desk.

**Second, the file is a beautiful match from the wrong year.** The company folder contains an old reimbursement policy, a discussion draft, and an approved version. The old one is easiest to find. The draft has a title almost identical to the employee's question. A word-perfect account of either one could give the wrong rate for this trip. When you open a source, see who issued it, when it took effect, and which region it covers.

**Third, a documented fact and a plausible addition end up in the same sentence.** A match report records who scored, but it may contain no interviews whatsoever. A real goal time can be followed by a sentiment that sounds exactly like something an athlete would say. Both halves read just as fluently. Company policies have the same trap. “Fees are waived in three pilot districts” becomes “fees are waived in all districts.” You can't easily see where the evidence runs out just by reading the reply.

**Fourth, the page is real and says something else.** The source says a proposal is open for comment. The answer says it took effect this month. Sometimes both figures in an answer exist somewhere, but the links get crossed and Company B's source ends up next to Company A's revenue. These are mistakes you can spot from the documents. The final footnote alone won't show you whether something went wrong in the search, in the answer, or when the sources were attached.

You can take the same first step in all four situations. Write down the exact claim that matters and follow the reference next to *that claim*. Finding the same number somewhere on a page isn't quite enough. Check the year and the unit printed above it.

## Check a citation against a real match report

<a id="citation-check"></a>

The following three statements were written for this exercise. They all point to the same genuine document. Open UEFA's full-time report for the EURO 2024 final. Check the venue at the top, the full-time and half-time scores, then the central timeline of match events. The report has just one page. In some PDF readers the lettering in the graphic isn't searchable. Zoom in if necessary. [UEFA full-time report (PDF)](https://www.uefa.com/newsfiles/EURO/2024/2036211_FR.pdf)

1. Spain beat England 2–1 in Berlin.
2. Palmer equalized in the 73rd minute and said after the match that he had rehearsed the shot.
3. Spain led at half-time.

Give each statement three spaces on paper. What does it claim? Where's the evidence? How much does it support? **Supported** means the source establishes all parts of the claim. **Partially supported** means some of it checks out, but another part lacks evidence or a date, scope, or condition has been stretched. **Unsupported** means you inspected the source and it supplies no basis for the claim, or it gives information to the contrary. Record which of those last two happened. If you can't open a link, mark it **unverified**. Failing to see the document doesn't establish what's absent from it.

You can try this in print too. The report gives the date as 14 July 2024, the venue as the Olympiastadion in Berlin. The large figures at the top read Spain 2, England 1. The figures in parentheses, marked half-time, are both zero. The central timeline shows goals by Spain in the 47th minute, England's Cole Palmer in the 73rd, and Spain in the 86th. The page includes lineups and statistics. It contains no post-match interview.

<details>
<summary>Check the three verdicts</summary>

The first is **supported**. The score, the two teams, and the venue agree with the top of the page. The second is **partially supported**. The 73rd-minute goal changed the score from 1–0 to 1–1, but the report says nothing about Palmer's account of his training or the shot. To keep the second half, you'd need an interview where you can locate his remarks. This page doesn't settle what he might have said elsewhere. The third is **unsupported** because the source contradicts it. The half-time figures in parentheses are both zero. The game was level at the break.

</details>

Now try a question whose answer matters to you. Choose a competition's entry deadline, a restriction in a product warranty, or a reimbursement limit in a company handbook. Ask a web- or file-enabled assistant, then pick three claims with a hard edge, such as a number or a word like *must*, *free*, or *until*. Open the source for each, find the passage or table, and read a little on either side. Is it an original announcement? Has it been superseded? If all three claims turn out to be supported, record that result. The exercise doesn't require a spectacular failure.

One more question. Suppose an organizer really did say something in an interview, but the report you're inspecting doesn't mention it. Should you label an answer citing the report a lie? There are two things to say. You've established that this source doesn't support the statement. To establish whether the statement itself is true, you'll need a source that can answer that question. It's a distinction worth keeping whenever you follow a citation.

## What will still be there next time?

Think back over these two chapters. Uploading a short notice gives the assistant material it can use on this turn. Searching a company archive or the web first involves selecting a few pages and delivering them to the same workbench. Either approach can give it information it hadn't seen before. Neither requires an on-the-spot update to the model's parameters.

Then why can an assistant sometimes open a new chat a month later and still know you like emails that start with the conclusion? If a company wants its support staff to follow its rules over the long run, should it put the handbook in a search collection or train a model further? To answer those questions we'll have to lay out the places information can live over time. That's where the next chapter takes us.

## Sources

- [Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, NeurIPS 2020](https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html)
- [Gao et al., Enabling Large Language Models to Generate Text with Citations, EMNLP 2023](https://aclanthology.org/2023.emnlp-main.398/)
- [Knowledge cutoff information in OpenAI model documentation](https://developers.openai.com/api/docs/models/compare)
- [UEFA full-time report for the EURO 2024 final](https://www.uefa.com/newsfiles/EURO/2024/2036211_FR.pdf)

[Contents](../../README.md) · [Glossary](../../appendix/glossary.md) · [← Previous](04-01-context.md) · [Next →](04-03-memory.md)

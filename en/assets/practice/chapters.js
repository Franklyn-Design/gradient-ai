// Section numbers are zero-based indexes into the chapter's level-two headings.
const choice = (section, title, prompt, cases) => ({section, title, prompt, cases});
const slider = (section, title, prompt, label, min, max, start, compute) =>
  ({section, title, prompt, label, min, max, start, compute});
const result = (text, bars = []) => ({text, bars});
const fmt = n => String(Number(n.toFixed(3)));
const score = b => ((b - 6) ** 2 + (b - 10) ** 2) / 2;
const records = [6, 0, 5, 9, 7, 5, 2, 8, 4, 1];

export const activities = {
  "01-01": choice(2, "Which message went into the wrong folder?", "Try a rule that sends any message with “discount” in the subject to the Ads folder. Open a message to see where it went.", [
    ["Storewide discount ends this week", "“Discount” sends it to Ads. The store is promoting a sale, so the rule filed this message correctly."],
    ["Please confirm the discount on the invoice", "“Discount” sends this one to Ads too. Someone is waiting for you to confirm the amount. The rule hides a message you need to act on."],
    ["Friday’s event has moved. Please reply.", "The subject has no “discount”, so the message stays in the inbox. It needs a reply, and you can see it there."]
  ]),
  "01-02": choice(4, "Which note should the assistant see?", "You ask, “Will you open at the usual time on Friday?” See what the assistant can answer with each set of notes.", [
    ["Give it just the question", "It has neither the usual opening hours nor Friday’s schedule. It needs to ask a member of staff."],
    ["Add the usual hours", "The note says, “We open at nine on weekdays.” You know the usual time. You still need to check whether this Friday is an exception."],
    ["Add the notice for Friday", "The new note says, “Inventory count this Friday. We open at ten.” The notice covers the exact day in your question, so the assistant can answer ten."]
  ]),
  "01-03": choice(0, "Take a fruit card apart", "You are teaching a computer to recognize an apple. Choose part of a card to see the role it plays.", [
    ["One complete card", "This record of one observation is an example. Photograph another fruit and you have a second example."],
    ["The color recorded on the card", "If the computer uses color to identify the fruit, color is a feature. Recording shape gives it another clue."],
    ["The correct name written by a person", "The task is to guess the fruit’s name. “Apple” is the label used to teach the computer and check its guesses. Cover it during the test."]
  ]),
  "01-04": choice(0, "What do the numbers on the spec sheet tell you?", "You want an assistant to read a long article and write a summary. Choose a specification to see which part of the job it describes.", [
    ["72.7B", "The model has about 72.7 billion adjustable values. You need a different figure to tell how much text it can hold."],
    ["131,072 tokens", "This is the context capacity, measured in pieces of text called tokens. To see whether the article fits, count the prompt and leave space for the answer too."],
    ["Up to 8,192 generated tokens", "This caps the length of the answer. The cap still applies when there is space left in the context window."]
  ]),
  "01-05": slider(1, "How early can you cancel for a full refund?", "The event starts at 15:00 on Saturday. The notice gives a full refund if you cancel at least 24 hours ahead. Try Friday at 14:00, 15:00 and 16:00.", "Time of request on Friday (hour, 24-hour clock)", 12, 18, 15, h => {
    const hours = 39 - h;
    return result(`At ${h}:00 on Friday, there are ${hours} hours until the event. ${hours >= 24 ? "You qualify for a full refund." : "You can reschedule once."} Check the payment record to see whether any money has arrived.`);
  }),
  "01-06": choice(2, "Who goes on the handover sheet?", "The projector needs to go back to the reading room. Keep the notes about handouts and attendance as they are. Replace just the projector sentence and see what you can enter.", [
    ["“Return the projector by Thursday. Person responsible to be confirmed.”", "Enter “To be confirmed” for the person responsible. The names next to the other tasks belong to those tasks."],
    ["“Lin will return the projector by Thursday.”", "Enter “Lin” and cite that sentence. It names the person responsible. You still need evidence that the work is done."],
    ["“Lin returned the projector to the reading room on Wednesday morning.”", "Enter “Lin” and mark the task complete. This sentence records both the person’s name and the completed action."]
  ]),
  "01-07": choice(1, "Which fields can you fill from a screenshot?", "The screen shows only the product name “ChatGPT”. Try filling in the usage record.", [
    ["Which product did I use?", "Enter ChatGPT. You saw the product name on the screen."],
    ["Who provides the product?", "The release notes cited in this chapter identify OpenAI as the provider. Enter that organization’s name here."],
    ["Which model answered this time?", "You need a record from this particular conversation to identify the model. If you cannot find one, enter “Unknown”."]
  ]),
  "02-01": slider(2, "Can floor area alone predict both sale prices?", "Both homes measure 65 square meters. Their sale prices were 128 and 145, in units of 10,000 yuan. You can see only floor area, so you have to quote the same price for both. Try to match both sales.", "Quote for both homes (10,000 yuan)", 125, 150, 130, p => {
    const d = Math.abs(p - 128), e = Math.abs(p - 145);
    return result(`Your first estimate is off by ${d} and your second by ${e}, in units of 10,000 yuan. A quote that matches one sale still misses the other.`, [["First home's error", d, 22], ["Second home's error", e, 22]]);
  }),
  "02-02": choice(2, "Which column can you see on Monday?", "A home is listed on Monday and sold on Friday. Choose a column from the file to give the person estimating its price on Monday.", [
    ["Area measured at listing", "The measurement is available on Monday. You could measure the next home the same way."],
    ["Friday’s sale price", "This is the answer you are trying to predict on Monday. Cover it until the sale, then use it to check the estimate."],
    ["The 1% commission on the sale price", "The commission becomes known only at the sale. Multiply it by 100 and you recover the answer. Leaving this column in a practice test inflates the score."]
  ]),
  "02-03": choice(2, "Which home gets the bigger increase?", "Compare a 50-square-meter home and a 70-square-meter home. Choose an adjustment and compare the new quotes with the originals. Prices are in units of 10,000 yuan.", [
    ["Set the rate to 2 per square meter", "The original quotes are 100 and 140, respectively. Both adjustments below start from those prices."],
    ["Add a flat 10 per home", "The quotes become 110 and 150. The increase is 10 for each home, whatever its size."],
    ["Raise the rate by 0.1 per square meter", "The quotes become 105 and 147. The larger home gets the bigger increase."]
  ]),
  "02-04": slider(2, "Two step sizes on the same slope", "Both start with a flat adjustment of 0. Recalculate the slope at each step. One method subtracts a quarter of the slope from the current adjustment. The other subtracts the whole slope. Try one update, then two. Which gets closer to the bottom?", "Number of updates", 0, 5, 0, n => {
    let small = 0, large = 0;
    for (let i = 0; i < n; i++) {
      small -= 0.25 * (2 * small - 16);
      large -= 2 * large - 16;
    }
    return result(`The adjustment is ${fmt(small)} with small steps and ${large} with large steps. Lower scores are better. ${n === 0 ? "Both methods start in the same place." : n === 1 ? "The large step crossed the bottom and landed on the other side, still scoring 68." : "The large steps bounce between 0 and 16. Each small step covers half the remaining distance."}`, [["Small-step score", Number(score(small).toFixed(2)), 68], ["Large-step score", score(large), 68]]);
  }),
  "02-05": choice(2, "Does the winner change when you open the second envelope?", "Method B quotes 20,000 yuan per square meter. Method C connects the three sale prices in order with straight lines. The smaller average absolute error wins.", [
    ["Compare the three practice homes", "B is off by 40,000 yuan on average. C’s average error is zero. C’s line passes through all three practice points by design."],
    ["Compare the two homes reserved for choosing a method", "B gets both prices right. C overestimates both by 60,000 yuan. B wins this round. Open the last home’s envelope only after choosing the method."]
  ]),
  "02-06": choice(3, "What can each of these four sources teach a computer?", "Choose something a library could provide and look for the source of the feedback.", [
    ["Books already classified by a librarian", "Cover each category, ask the system to guess, then check against the librarian’s answer. A person supplied the labels."],
    ["Records of books borrowed together", "The system can find books people often borrow together. You gave it neither group names nor a correct answer for each book."],
    ["One word covered up in a book description", "The original text contains the answer. Uncover the word to check the guess. The material supplies its own answer."],
    ["Change the display each week and follow borrowing over several weeks", "If the display influences next week’s borrowing, track each action, what happens next and the feedback accumulated over time. Predicting next week’s loan count alone answers a different question."]
  ]),
  "02-07": choice(2, "Remove the note and sort the message again", "Keep the same rule throughout. File a request under Reschedule if it contains “reschedule” or “switch to”. The original message says only “I’d like the Saturday session.”", [
    ["Give it just the original message", "Neither phrase appears, so the message goes under Other."],
    ["Attach “The member wants to reschedule.”", "The note contains “reschedule”. The message goes under Reschedule this time. The wording on the rule card stays the same."],
    ["Now remove the note", "The message goes back under Other. Changing what the assistant can read was enough to change its decision."]
  ]),
  "02-08": slider(4, "How much does blocking a genuine message cost?", "There are ten messages. A misses two ads. B blocks two genuine messages. Both sort the rest correctly. Each missed ad costs 1 point. Change the cost of blocking a genuine message.", "Cost per genuine message blocked (points)", 0, 5, 1, cost =>
    result(`A loses 2 points. B loses ${2 * cost} points. ${cost === 1 ? "They tie." : cost > 1 ? "A has the lower loss." : "B has the lower loss."} Both still get eight messages right.`, [["A’s loss", 2, 10], ["B’s loss", 2 * cost, 10]])),
  "03-01": choice(2, "Change only the unit of height", "A and B differ by 3 centimeters in height and 4 kilograms in weight. A and C differ only in age, by 6 years. For this exercise, use the raw numbers in each column to calculate straight-line distance.", [
    ["Record height in centimeters", "The distance from A to B is 5, the square root of 3² + 4². From A to C it is 6. B is closer."],
    ["Record height in millimeters", "The distance from A to B becomes about 30.27, the square root of 30² + 4². From A to C it is still 6. C is closer. The people are the same, but using the raw numbers gives height more influence."]
  ]),
  "03-02": slider(2, "What comes in one extra pack?", "Room A always orders two basic packs. Each has 2 handouts and 1 card. Each family pack adds 1 handout, 2 cards and 3 stickers.", "Number of family packs", 0, 5, 1, n =>
    result(`The handout count is 2 × 2 + ${n} × 1 = ${4 + n}. Each extra family pack adds 1 handout, 2 cards and 3 stickers.`, [["Handouts", 4 + n, 15], ["Cards", 2 + 2 * n, 15], ["Stickers", 3 * n, 15]])),
  "03-03": choice(1, "Take a smaller trial step", "Start with a flat adjustment of 4 and a score of 20. Pick a distance and divide the change in score by the distance traveled.", [
    ["Move 2 to the right", "The final score is 8. The average change per unit is (8 − 20) ÷ 2 = −6."],
    ["Move 1 to the right", "The final score is 13. The average change per unit is (13 − 20) ÷ 1 = −7."],
    ["Move 0.1 to the right", "The final score is 19.21. The average change per unit is −7.9. As you shorten the step further, the result approaches −8, the slope at the starting point."]
  ]),
  "03-04": slider(1, "Which word is on each ticket?", "Ten equally likely tickets are numbered 0 to 9. Move through all ten numbers and count the tickets for “pen”, “book” and “water”. Moving the slider lets you inspect the allocation.", "Ticket number", 0, 9, 0, n =>
    result(`Ticket ${n} gives “${n < 5 ? "pen" : n < 8 ? "book" : "water"}”. Five tickets give “pen”, so the chance of getting “pen” on one random draw is 5/10.`, [["Pen tickets", 5, 10], ["Book tickets", 3, 10], ["Water tickets", 2, 10]])),
  "03-05": slider(1, "Read one more number", "The records are 6, 0, 5, 9, 7, 5, 2, 8, 4, 1. How many fall between 5 and 7, counting both endpoints? Step through the first three, then the first six.", "Number of records read", 0, records.length, 0, n => {
    const seen = records.slice(0, n), count = seen.filter(x => x >= 5 && x <= 7).length;
    const missed = seen.filter(x => x === 5).length;
    const outcome = result(`${n ? "You just read " + seen[n - 1] + "." : "You haven’t read any numbers yet."} Records read so far — ${seen.join(", ") || "none"}. If you used “greater than 5 and at most 7”, you would have missed ${missed} so far.`, [["5 to 7 inclusive", count, 4], ["Greater than 5 and at most 7", count - missed, 4]]);
    outcome.code = ["book_count = 0", "for number in records:", "    if 5 <= number <= 7:", "        book_count += 1"];
    outcome.line = n === 0 ? 0 : (seen[n - 1] >= 5 && seen[n - 1] <= 7 ? 3 : 2);
    return outcome;
  }),
  "03-06": slider(4, "Adjust once and calculate the new score", "Use the chapter’s two sales. The initial flat adjustment is 4 and the slope is −8. Choose how many quarters of the slope to use in one update, then check the new quotes.", "Number of quarters", 0, 4, 1, k => {
    const rate = k / 4, b = 4 - rate * (-8);
    return result(`The step size is ${rate}. The new adjustment is 4 − ${rate} × (−8) = ${b}. The quotes are ${100 + b} and ${140 + b}, in units of 10,000 yuan. Against sale prices of 106 and 150, the mean squared error is ${score(b)}.`, [["Original score", 20, 20], ["New score", score(b), 20]]);
  }),
  "03-07": slider(1, "How many bowls of soup make a trip to the hall worthwhile?", "The small kitchen takes 2 seconds per bowl. The hall handles up to a thousand bowls at once. Transport and setup take 9 seconds, and ladling one batch takes another 3. Each order here fits in one batch.", "Number of bowls", 1, 12, 2, n =>
    result(`The small kitchen takes ${2 * n} seconds. The hall takes 12 seconds. ${n === 6 ? "At six bowls they tie." : n < 6 ? "The small kitchen finishes this order sooner." : "The hall finishes this order sooner."} These timings come from the exercise.`, [["Small kitchen (seconds)", 2 * n, 24], ["Hall (seconds)", 12, 24]])),
  "04-01": slider(0, "One home, two worksheet cells", "Cell A receives the entire floor area. Cell B receives only the part above 60 square meters. Start at 60, then move to the right.", "Floor area (square meters)", 40, 90, 60, x => {
    const extra = Math.max(0, x - 60);
    return result(`A receives ${x} and B receives ${extra}. Price in units of 10,000 yuan = 2 × ${x} + 0.5 × ${extra} + 4 = ${2 * x + 0.5 * extra + 4}.`, [["Area in cell A", x, 90], ["Area in cell B", extra, 90]]);
  }),
  "04-02": slider(2, "Compare the two quotes", "Both methods start by subtracting 60 from the floor area. The first replaces negative results with zero. The second passes the result through as it is. On which side of 60 will the quotes differ?", "Floor area (square meters)", 40, 80, 50, x => {
    const raw = x - 60, gate = Math.max(0, raw);
    const a = 2 * x + 0.5 * gate + 4, b = 2 * x + 0.5 * raw + 4;
    return result(`The intermediate cell calculates ${raw}. The first method passes on ${gate} and the second passes on ${raw}. The gap between the quotes is ${a - b} in units of 10,000 yuan.`, [["Set negatives to zero (10,000 yuan)", a, 174], ["Pass through (10,000 yuan)", b, 174]]);
  }),
  "04-03": choice(2, "Trace a quote backwards", "The target is 5 yuan and the quote is 7 yuan. The score is half the squared difference. Pick a place in the calculation and trace how a small change there affects the score.", [
    ["Start at the quote", "The slope at the quote is 7 − 5 = 2. That rate applies at the current point. If you increase the quote by a whole yuan, the score actually rises from 2 to 4.5."],
    ["Trace back to the quantity", "At 3 yuan per item, quantity affects the quote at a rate of 3. The quote affects the score at a rate of 2. The rate back at the quantity is 3 × 2 = 6."],
    ["Separate the two charges", "Each item costs 1 yuan for materials and 2 yuan for packaging. The two paths carry back 1 × 2 = 2 and 2 × 2 = 4. At the quantity, the two contributions add up to 6."]
  ]),
  "04-04": slider(0, "Keep four orders fixed and change the step size", "At two bags per box, the four orders start out short by 1, 3, 1 and 3 bags. The average slope is −2. See what happens to their score after one update.", "Step size in multiples of 0.5", 0, 4, 1, k => {
    const b = k, d1 = b - 1, d2 = b - 3, loss = (d1 * d1 + d2 * d2) / 4;
    return result(`With a step size of ${k / 2}, the flat adjustment moves from 0 to ${b}. The four errors in bags are ${[d1, d2, d1, d2].join(", ")}. Square each error, halve it, then average the four results. The score is ${fmt(loss)}.`, [["Starting score", 2.5, 2.5], ["After the update", loss, 2.5]]);
  }),
  "04-05": slider(0, "Where does the window land?", "Visit the six windows from left to right, then top to bottom. Before moving the slider, guess how much brighter the right column is than the left.", "Window number", 1, 6, 1, step => {
    const image = [[0, 0, 1, 1], [0, 0, 1, 1], [0, 1, 1, 1]];
    const row = Math.floor((step - 1) / 3), col = (step - 1) % 3;
    const left = image[row][col] + image[row + 1][col];
    const right = image[row][col + 1] + image[row + 1][col + 1];
    return result(`The top-left corner is in row ${row + 1}, column ${col + 1}. The left column’s brightness totals ${left}, and the right column’s totals ${right}. The response is ${right} − ${left} = ${right - left}.`);
  }),
  "04-06": choice(1, "The same messages, two ways to hand them over", "Three shifts hear “Pick up at East Branch”, “Change to Friday” and “Already packed”, in that order. The fourth shift asks which branch to visit.", [
    ["Pass on only the latest message", "The last shift sees only “Already packed”. A request that began with West Branch would leave the same note. The location has been lost."],
    ["Keep a field for the pickup branch", "Neither “Change to Friday” nor “Already packed” gives a new branch. The left field keeps East Branch, so the next person can answer the question."]
  ]),
  "04-07": slider(1, "Divide five coins between two cards", "The first card says East Branch and the second says West Branch. Increase the first card’s share and see how the two contributions change.", "Coins on the first card", 0, 5, 4, east =>
    result(`East Branch gets ${east} of the five coins and West Branch gets ${5 - east}. The total stays at five.`, [["East Branch", east, 5], ["West Branch", 5 - east, 5]])),
  "04-08": slider(2, "How many cells are in the cross-language score table?", "The Chinese sentence always has three cards. Each new position on the English side asks its own question of the whole Chinese sentence.", "Number of English positions", 1, 4, 2, n =>
    result(`For one head, ${n} English ${n === 1 ? "query reads" : "queries each read"} 3 Chinese cards, producing ${n} × 3 = ${3 * n} scores. After the content is retrieved, the output still has ${n} ${n === 1 ? "row" : "rows"}.`)),
  "04-09": choice(3, "Which change can the first position see?", "Start with “A borrow”. Change one input card at a time in the masked model.", [
    ["Change it to “A return”", "The first position still sees only A, so all six scores should stay the same. The second position sees the new action."],
    ["Change it to “B borrow”", "The first position now sees B, so its scores can change. Whether they actually do depends on the learned parameters."]
  ])
};

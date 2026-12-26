# What makes a lesson good

Three blind judges (a teacher, a learner and an examiner) compared our first lessons with two sets of new ones on the same aims, on 25 December 2026. All three put ours last, by 3 to 4 points out of 5. A fourth judge found nearly half of our dialogues below B1. The sentences were not the problem: an editor who did not know which was which gave ours 4.72 out of 5 and the sentences of the state exam 4.48. The problem was how the exercises were put together. These are the rules that came out of it. `src/course/debut-check.ts` checks the ones a machine can check.

## A lesson is one small story

The ten exercises that the learner meets first are the **debut** of a lesson. They tell one comic story from beginning to end. The older exercises come back in later rounds and in reviews.

1. **One story, one conflict, two or three characters.** Something goes wrong by exercise 2. The last exercise changes the situation and asks the learner to solve it.
2. **Climb.** Two questions to understand, then tiles, then a line of one's own, then a free answer to a character. Nobody meets tiles before exercise 3.
3. **At least four kinds of exercise,** and never the same kind three times in a row.
4. **The target word decides the answer.** Cross it out. If the question can still be answered, write another one. The best single exercise of the test: „Teraz już nie śpię” and „A ja jeszcze nie śpię”. Both are awake, and one word tells who was woken.
5. **Ask what follows:** who, when, who owes whom, what happens next. Never „what does this word do?” and never a label for grammar.
6. **Wrong options are what a Russian speaker really believes:** tylko for dopiero, skoro for «скоро», dogadać się for «догадаться», czyli for «или», chodzić po for chodzi mi o. Never a bare ending or a form from A1. The right option is not the longest one.
7. **Two or three tile exercises,** at most ten words to lay and thirteen tiles. Each hides a trap of translation. A sentence that can be laid word for word from Russian teaches nothing.
8. **The joke is in the Polish line,** not in the hint. Whoever is right never opens the hint.
9. **Every natural order is accepted,** beginning with the one that follows the Russian sentence.
10. **Each exercise can be understood alone.** It returns in a review without its neighbours.
11. **The same pattern at most twice.** When a contrast comes back, the task is another one: choose, then work it out, then say it.
12. **Explanations name the trap** and give a formula to take away, in one or two sentences. Check every explanation against the other sentences of the lesson.

## A step towards B2 in every lesson

The course starts at a solid B1 and climbs. A dialogue in which nobody says more than five words is A2, however funny it is. In every lesson at least one character develops a thought: two to four linked sentences with a reason, a condition or a concession.

What the state exam uses all the time and our topics 1 and 2 hardly ever did (54 times and 5 times for który):

| Tool                   | Examples                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- |
| Relative clauses       | kawiarnia, w której Dzejson połamał krzesło; ten, kto zapomni                                                 |
| Written connectives    | jednak, natomiast, ponieważ, dlatego, mimo że, zarówno…, jak i…, nie tylko…, ale też…, oraz, ponadto, podczas |
| Condition and regret   | gdybym wiedział…; powinienem był…                                                                             |
| Aim and wish           | chodzi mi o to, żeby…; dopiero kiedy wrócę                                                                    |
| Passive and impersonal | wykład został odwołany; odwołano próbę; zabrania się                                                          |
| Nouns made of verbs    | sprzątanie schodów, zwrot kaucji                                                                              |
| Shares and numbers     | co piąty sąsiad, o połowę mniej, ponad dwadzieścia procent                                                    |
| Formal register        | Szanowny Panie, w związku z…, uprzejmie proszę o…                                                             |
| Opinion with reasons   | moim zdaniem…, po pierwsze…, z jednej strony…                                                                 |

Take one or two of them for a lesson, inside the joke. Recognising comes first, and they do not take the place of the aim of the lesson.

**One longer text in a unit.** The last lesson of a unit has a notice, a letter, an ad or a message of 60 to 90 words, and two exercises about it: the main idea or a fitting title, and a detail that has to be worked out, or „Nie wiadomo”, when the text does not say.

## A broadcast is one story

The learner about the lesson with the hairdresser: every fragment was tied to the others only by the hairdresser, and one connected story would be better. So all ten broadcasts were written again. `src/course/radio-check.ts` checks what a machine can check.

1. **One show, one plot.** Somebody wants something, something gets in the way, it gets worse, it turns. The last piece pays off a line from the first or second: Dzejson never cuts before he has talked for a quarter of an hour, and at the end they have been talking on the air for just that long.
2. **The same two or three regulars** carry the story. A fourth familiar character may ring in once. One new guest joins for a short conversation about the unfolding events. Each piece begins where the last one stopped.
3. **It is heard, not read.** Whoever comes in gives a name or is called by it. There is no narrator and nothing that works only on paper.
4. **Eight tasks.** Match four expressions exactly as they will be heard. Six parts of the story and one guest conversation each have a question. Keep the guest before the final twist. The listener should need the guest’s words to answer. Test this by hiding those lines and listening to the regulars alone.
5. **Length.** Each part has 3 to 7 lines and 45 to 100 words. The six main parts total 330 to 520 words. At least two people develop a thought.
6. **The expressions of the unit carry the plot.** At least four are heard, or all if the unit has fewer, and at least three questions need one.
7. **A question is answered from its own piece,** because it comes back in reviews without the others. Read it alone and try to defend a second option.
8. **Ask what follows,** why, or what has changed. Once or twice in a broadcast the question is true or false. The right option is never the longest one, and it says in other words what the talk has said, while the wrong ones repeat its words.
9. **Let the learner know more than the host.** The best pieces hide the answer in the open: a watch that is half an hour fast, or a ginger cat who is grey today.

A reviewer who did not know the key answered all 60 questions from the text alone, and all 60 agreed with it. They found what a machine cannot. Rudek's questions had the same answer seven times, „he wants peace and quiet”, so knowing him was enough: ask about something else in the last piece. A line can be right on paper and wrong by ear: „na nie tylko jedna osoba” is heard as „nie tylko”. And whoever rings from a flat without power needs a mobile phone.

## The second round

The same day, after all 30 debuts had been written, new judges compared three of them blind with the lessons they replaced. The teacher and the learner both chose the new ones, by 3 points out of 5: "one plot with a payoff". An examiner found no story and no broadcast below B1 any more, nine at B1 and seven at B1+. Two solvers answered all 277 choices of the debuts, stories and broadcasts from the Polish text alone, and all 277 agreed with the key.

They also found some fifty small faults. What to look out for:

- **Two right sentences in the tiles.** Lay the wrong tiles too: „mokre” beside „mokrzy”, „państwo chodzicie”, „między arią a oklaskami”.
- **A fact that the story takes back.** The letter said the comet comes once in seventy years, and three exercises later it could be seen again.
- **A key that rests on the joke.** The punchline may be the right option only if the others contradict the scene.
- **The same text twice for a sum.** A second question about a letter has to be about something else than hours and minutes.
- **Who is on first-name terms with whom.** Rudek and the professor say pan and pani to everybody, and everybody to them.
- **A guest does not say „nieaktualne”.** An offer or a date is nieaktualny for the one who made it.

What the teacher still misses for the state exam at B2, and the next topics should bring: sentences to transform (participles, passive, -no/-to, numerals), longer articles and interviews with questions about opinions, and written answers longer than three sentences.

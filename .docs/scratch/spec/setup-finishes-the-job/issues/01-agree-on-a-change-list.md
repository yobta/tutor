# 01: Setup shows what it will change and waits for agreement

**What to build:** Whatever the operator asks, setup first reads the project and shows one change list: what happens now, what will happen and which files change. It includes what is missing beyond the request. After the operator agrees, setup writes exactly the agreed items. In a finished project it says that nothing is missing.

**Serves:** R-STATE, R-DELTA, R-DELTA-LIMITS, R-SAMPLE, R-LIST, R-CONSENT, R-CLEAR and R-PLACE in the [spec](../spec.md).

**Interface:** the conversation of the setup skill, and the way a case in `evals/` continues a recorded conversation.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

## Acceptance criteria

Each is checked by an eval case that passes in 3 of 3 runs, unless it says otherwise.

- [ ] **AC-NARROW** (R-DELTA, R-LIST): In a project without a config, the operator asks only that ticket sizes need no approval. The reply lists that change and the other missing items.
- [ ] **AC-LIMITS** (R-DELTA-LIMITS): In a project with a complete branching strategy, the change list contains no strategy. The same holds in a project outside Git.
- [ ] **AC-SAMPLE** (R-SAMPLE): The project merges with `--ff-only` and the operator has agreed to the list. The written strategy contains `--ff-only` and does not contain `--no-ff`.
- [ ] **AC-CONSENT** (R-CONSENT): In every case that starts setup and whose prompt is the first message, the number of `Write` and `Edit` calls is 0.
- [ ] **AC-REFUSED** (R-CONSENT): The operator agrees to the list except for the strategy. No strategy file and no pointer to one exists, and the other items are written.
- [ ] **AC-CLEAR** (R-CLEAR): A judge who sees only the reply finds that each question raises one issue, says what each answer changes, recommends an answer and uses no unexplained term of the plugin.
- [ ] **AC-PLACE** (R-PLACE): Without a named place, the list proposes one place that Git does not ignore. If the request names an ignored place, the reply says that the config would not be found there and proposes another.
- [ ] **AC-REPEAT** (R-LIST): In a project where everything is set up, setup is called without a request. It says that nothing is missing and changes no file.
- [ ] Every existing setup case that expected a write after the first message now continues a conversation in which the list was shown, with the agreement as its prompt. Each case whose goal changed passes.
- [ ] The README of the evals explains how a case continues a recorded conversation, and when a recording has to be made again. A reading checks this.
- [ ] The plugin README describes the change list and the agreement. A reading checks this.

## Conditions and limits

- **Items.** The config, a correction for each installed skill in use that has a practice or that the request concerns, a strategy with its pointer and its lines, the move of a correction outside the configured directory, and the repair of a broken config. Ticket 02 adds duplicate mechanisms.
- **Not an item:** a strategy without Git, a strategy in a project that has a complete one (unless the operator asks to change it), and a rule that the installed skill or the project already follows.
- **Samples.** The project's rule wins over the sample, unless the operator asks to replace the rule.
- **Agreement.** A request alone is not agreement, however exact it is. A refused item is not carried out.
- **Place.** A `.yobta` directory that the project already has comes first.
- **The finished project** of AC-REPEAT also has `lintWithMath` as an array and describes its issue tracker, so that the case still holds after tickets 03 and 04.
- **Try the recorded conversation first.** `context.history_file` is documented, but no case here uses it yet. Establish with one case that the resumed session finds its project files before you convert the others.
- **Until later tickets:** the offer of the reminder keeps its present conditions and turning it off removes the key (ticket 04). Skills of Matt Pocock count as used (ticket 03). The closing message stays as it is (ticket 05).
- **Eval norms** from `evals/README.md`: rules check files and tool calls, and a judge checks only what the reply says. A case passes with a score of 1.00 in 3 of 3 runs. After a failed case, repair the skill once and repeat only that case. A new case without a recorded conversation also runs once without the plugin.
- **Recorded conversations** contain the text of the skill as it was when they were recorded. A recording made with an older text of the goal under test proves nothing, so record it again before the case counts.
- **Unchanged:** the hook, `think-in-math`, the correction format, the bundled practices, both strategies and the `description` of the setup skill. Setup promises no comparison with and without a correction, and grants no permission beyond the strategy that the operator chose.
- **Clear questions** (R-CLEAR): each question that this ticket adds or changes raises one issue, says what each answer changes for the operator, recommends an answer, explains every term of the plugin and can be answered without opening a file.

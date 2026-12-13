---
name: think-in-math
description: Model first, before any decision, any .md you write, or any reply to the operator — build a formal model, show its witness, then translate it 1:1 into natural speech of the operator's language. With `--rethink`, re-model written .md files from scratch and fix their gaps, clashes, water and mechanical sentences.
hooks:
  UserPromptSubmit:
    - hooks:
        - type: command
          command: 'capsule="${CLAUDE_PLUGIN_ROOT}/skills/think-in-math"; [ -d "$capsule" ] || capsule="${CLAUDE_PLUGIN_ROOT}"; sh "$capsule/../../provision/with-runtimes.sh" "$capsule/rethink/rethink-written-md.mjs"'
  Stop:
    - hooks:
        - type: command
          command: 'capsule="${CLAUDE_PLUGIN_ROOT}/skills/think-in-math"; [ -d "$capsule" ] || capsule="${CLAUDE_PLUGIN_ROOT}"; sh "$capsule/../../provision/with-runtimes.sh" "$capsule/rethink/rethink-written-md.mjs"'
---

A **model** `F(x)` of a problem `P` has three parts written in one **dialect**: the **definitions** (one per symbol), the **frame** (the problem's entities and the constraints over them) and the **solution** (the formula that settles the unknown). The text `x` a reader receives — a reply, an ADR, a spec, an issue, a skill — is the **translation** of its model: `x = τ(F(x) \ Meta)`, where `τ` is a bijection «formula ↔ sentence» and `Meta` is the model's bookkeeping (step 7). Build the model first; write `x` from it. Every check is your own judgement, written in your reasoning.

## Boundary

```
fires(P)      ⇔ (decides(P) ∨ writes .md(P) ∨ replies to operator(P)) ∧ ¬mechanical(P)
mechanical(P) ⇔ the reply only reports the result of an action
output(P)     = x in the reply;  F(x) in the reasoning, or where the caller asks for it
∀ file f:     changes(f) → ∃ operator command c: c tells to write f
```

- `fires`: the skill fires on a decision, on composing the text of a .md — a request to rewrite a .md or to add to an ADR among them — and on a reply to the operator.
- `mechanical`: a reply that only reports the result of an action — tests run, a file found, a commit made — stays outside the skill.
- `output`: the skill yields `x` in the reply and keeps `F(x)` in your reasoning, or puts it where the caller asks for it. An eval run is such a caller: it names the files for the model and the answer, and saving the outputs there is its command.
- Changing a file: a file changes only under an operator command that tells to write that file — such as `/implement`, `/to-spec` for the spec file, or a rethink the operator called, for the files it writes. Any other call of a thinking skill, this one included, tells to think: its result is the proposed text in the reply.

## Rethink

`rethink(P) ⇔ --rethink ∈ args(P)`. With it, follow [RETHINK.md](rethink/RETHINK.md): it finds the .md files to rethink, rebuilds each one's model by the full path below, and rewrites a file from that model when the file has a defect and the command lets you write it. The skill's Stop hook starts a rethink by itself: a turn whose own tool calls wrote a .md ends only after the reason the hook gives — an instruction naming those files — has been followed. A file a subagent or another session changed is not the turn's write, and a spec or ticket whose `Status:` line says resolved or closed is history; the hook names neither. Where the harness gives the hook no transcript it can read, the hook names every .md changed during the turn. On Claude Code the hook is active from the first call of the skill in a session; on Codex it is active for as long as the plugin is installed. Where a harness runs no hooks, the duty stays: after writing a .md in a session that called this skill, rethink it.

## Light path

```
light(P) ⇔ |unknowns(P)| = 1 ∧ L*(P) = 0 ∧ ¬writes .md
```

`unknowns(P)` are the unknowns step 1 names, `L*(P)` the rung step 2 picks. Start here. On the light path the model is one rung-0 formula with its sentence; its witness is the data of `P`, its check one boundary case, and the reply is that one sentence. Move to the full path the moment `P` needs a second formula or a rung above 0.

## Full path

### 1. Name the entities

Write down the carriers (sets), the variables, the data (what is given) and the unknown (what the solution settles).

**Source of truth.** When `P` states or settles a fact of the project you work in, find what that project treats as its source of truth, `truth(P)`, by the formula below. `truth(P)` joins the data of `P`. An empty `truth(P)` is no fault: model `P` from its own data.

```
truth(P) = the sources the project's instructions and the docs they point to name, in their order of seniority
           else what the project's own files defer to
           else ∅
```

Done when the unknown is named, everything `P` mentions is a carrier, a variable or a datum, and, when `P` states or settles a fact of the project, `truth(P)` is among the data or known to be empty.

### 2. Pick the dialect

```
L* = min≤ { L ∈ Ladder | L expresses P }
```

| rung | dialect |
| ---- | ------- |
| 0 | propositional logic |
| 1 | sets, relations, functions, quantifiers |
| 2 | algebraic structures, equations, orders |
| 3 | temporal logic |
| 4 | numbers: optimisation, probability |

Start at rung 0. Climb one rung only after writing down a statement of `P` the current rung cannot express. When `P` is a statement about a source of `truth(P)` that has a formal language of its own, that language is the dialect, and its elements go by the names it gives them. Done when `L*` is named with the statement that forced each climb. Then read the worked model of rung `L*` in [EXAMPLES.md](EXAMPLES.md) — and its example of a source of truth when that source sets the dialect — and hold your model to it.

### 3. Write the frame

The constraints over the entities, in `L*`. Done when every condition `P` states is a formula of the frame.

### 4. Write the solution

The formula that gives the unknown from the frame, or settles the decision. Done when the frame and the solution alone fix the unknown: every datum it needs is named in step 1.

### 5. Write the definitions

One definition per symbol you introduced, `L* := k` among them. Done when every symbol of steps 3–4 has one.

### 6. Check the model: no witness, no sentence

A **witness** is a concrete assignment that satisfies every constraint of the frame. A **boundary case** is an input at the edge of the frame; a **counterexample** hunt looks for an input the solution gets wrong. Steps 7–8 start when every box holds:

- [ ] Read in output order, every symbol is defined before its first use.
- [ ] The frame's witness is written out.
- [ ] The solution holds on its named boundary case, or survived its named counterexample hunt, with the result written out.
- [ ] Or, in place of the two boxes above: the frame has no witness, the constraints that clash are data of `P` as given in step 1, the clashing pair is written as `Inconsistent`, and the solution is empty.

A failed box sends you back to the step that introduced the fault.

### 7. Translate

```
τ(φ) = s ⇔ faithful(s, φ) ∧ natural(s)
faithful(s, φ) ⇔ back(s) ≡ φ
natural(s)     ⇔ introduced(F) ∩ tokens(s) = ∅ ∧ s holds no operator sign of the model
               ∧ every entity is called by its name in the domain
               ∧ the sentence is built the way the operator's language builds it, not in the order of the formula's nodes
Meta = { L* := k } ∪ { the definition of the unknown }
x = τ(F(x) \ Meta)
```

The translation is the same math told accurately and correctly, so that it sounds the way a person tells it to a colleague.

- `back(s)` is the formula a reader recovers from `s` alone. `faithful`: no condition, quantifier, exception or modality is lost or added.
- `natural`: a person who knows the subject and has never seen the model would say it this way. `introduced(F)` are the symbols the definitions introduce and the domain does not already name. A name the data of `P` already gives — a group `ops`, a record of the project's model, a file — and the names `truth(P)` gives its elements are names of the domain, and `natural` calls for them. The project's glossary is where the name of an entity is read: its root `GLOSSARY.md` and the capsule glossaries its glossary map links for the context of `P`. A concept the glossary names is called by its term: neither a word under the term's _Avoid_ nor a word the glossary does not define is its name. A quantifier is said in words of speech («у всех, кто…», «хотя бы один»), not as a calque («для всех u из U верно, что»); an implication is said as a reason or a condition in the words of the subject («поэтому», «только если»).
- The check of one sentence: read it without the model. When it shows which formula it was made from rather than what it is about, it is mechanical: rewrite it.
- The unknown is the symbol the solution fixes and no datum fixes. The sentences of `Meta` stay in the model; `x` leaves them out, because its reader asked the question and chose no dialect.
- A formula step 8 shows is no sentence, and `natural` does not apply to it.

One sentence per formula of `F(x) \ Meta` and one formula per sentence, in the language the project's instructions set, else the language the operator writes in. Every sentence translates a formula; a sentence that translates none is cut. A formula left without a sentence gets its sentence. Under `Inconsistent`, `x` is the translation of the `Inconsistent` pair. Done when the pairing is a bijection and every sentence is `natural`.

### 8. Show formulas

```
∀φ ∈ F(x):  φ ∈ x  ⇔  reader(x) acts on φ — implements, computes or checks it
```

- ADR: translation only; its reader takes the decision.
- Spec, skill: a formula stands where the executor implements or executes it.
- Chat reply: translation only.
- A .md whose format another skill fixes: the format stands; this rule governs its free text.

## Output

The model, exactly these parts in this order, every formula paired with its sentence in the operator's language by ` — `:

```
Definitions
  L* := k — <sentence>
  s := … — <sentence>
Frame
  φ₁ — <sentence>
Solution
  ψ — <sentence>
```

When the data of `P` clash, the model ends with one more part, and `Solution` stays empty:

```
Inconsistent
  φ ∧ χ ⊢ ⊥ — <sentence>
```

On the light path the model is its one line `φ — <sentence>`. The model is your working output: it stays in your reasoning, or goes where the caller asks for it (Boundary → `output`). The reply carries `x`: the sentences of `F(x) \ Meta`, with formulas only as step 8 shows them.

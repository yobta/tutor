# Rethink

A **rethink** rebuilds the model of a written file from scratch, holds the text against it and rewrites the text from the model. It is the full path of [SKILL.md](../SKILL.md), run once per file, with the file's own claims as data.

## 1. Pick the files

```
S       = args(P) ≠ ∅ ? args(P) : { f ∈ MD | f changed against HEAD ∨ f untracked }
History = { f | f lies in the archive the project's instructions name ∨ f is a spec or ticket with Status: resolved }
R       = S \ History
C       = ⋃_{s∈R} (module(s) ∪ { g ∈ MD | s links to g ∨ g links to s }) \ R \ History
```

`MD` are the project's .md files git does not ignore and no script generated, a generated page being one that opens with a title and a `Rendered from` notice; `module(s)` is the skill or feature directory `s` lies in. A file named in the arguments is rethought whatever its extension. Without arguments, `S` holds .md files alone, and the neighbours `C` are .md files in every case. Outside git, `S` is the paths of the arguments alone. The files of `R` are rethought whole; the neighbours `C` are read, to find clashes with `R`. Done when `R` and `C` are written down; with `R = ∅` the reply says there is nothing to rethink, and the rethink ends.

## 2. Model each file from scratch

For every `g ∈ R`, run steps 1–6 of the full path on `P(g)`: what `g` must tell its reader, in its format.

```
data(P(g)) = claims(g) ∪ sources(g)
sources(g)  = truth(P(g)) ∪ glossary(g) ∪ the files g relies on or links to as its ground
glossary(g) = the root glossary ∪ the capsule glossaries the glossary map links for the context of g
```

`truth(P)` is step 1 of [SKILL.md](../SKILL.md). The root glossary is the project's `GLOSSARY.md`; when the project has a glossary map, the capsule glossaries it links for the skill, capsule or context `g` belongs to join it. In a project with no glossary, `glossary(g) = ∅`. The claims of `g` are data: a decision of the operator in `g` follows from no source, and it survives the rewrite. Build `F*(g)` from `P(g)`, never by retelling the text of `g`. Done when `F*(g)` passed step 6.

## 3. Find the defects

`back(s)` is the formula a reader recovers from the sentence `s` alone; `Meta` and `natural` are step 7 of [SKILL.md](../SKILL.md).

```
incomplete(g)   = { φ ∈ F*(g) \ Meta | ∄ s ∈ g: back(s) ≡ φ }
water(g)        = { s ∈ g | ∄ φ ∈ F*(g) \ Meta: back(s) ≡ φ }
inconsistent(g) = { (a, b) | a ∈ claims(g), b ∈ claims(g) ∪ sources(g) ∪ claims(R ∪ C), back(a) ∧ back(b) ⊢ ⊥ }
unnatural(g)    = { s ∈ g | ¬natural(s) }
synonym(g)      = { s ∈ g | s names a concept that a term t of glossary(g) names, by a word w ≠ t, w ∈ avoid(t) ∨ w ∉ terms(glossary(g)) }
gaps(g)         = { a domain concept of g | no term of glossary(g) names it }
```

`terms(glossary(g))` are the terms the glossaries define, and `avoid(t)` the words they list under the _Avoid_ of `t`. With `glossary(g) = ∅`, `synonym(g) = gaps(g) = ∅`.

The sentences of `g` are its free text, a list item among them. The parts the format of `g` fixes — headings, the `Status:` line, a formula step 8 shows, a code block — are no sentences, and only the format's own rule judges them. For `synonym(g)` and `gaps(g)`, text in backticks, a quote attributed to another document and a word attributed to an outside source `g` cites, such as a policy's own wording, are no sentences either: they stay as they are. Done when every sentence of `g` and every formula of `F*(g)` was held against these five defect sets, and `gaps(g)` is written down.

## 4. Fix

```
truth(P(g)) ≻ a file another one relies on ≻ the file relying on it
glossary(g) ≻ g   on a question of language
```

Within `truth(P(g))` the project's own order holds. Where the project sets none, no side is senior. A clash of `g` with its glossary over the name of a concept is decided for the glossary.

- A clash is fixed in favour of the senior side, and the fix lands in the junior side, a neighbour of `C` included. A neighbour takes only that fix and is never rewritten whole.
- A clash with no senior side is `undecided`: it goes to `Inconsistent` of the model and to the reply as its pair of claims, and the text of both sides stays as it is. The operator decides it.
- A `synonym` sentence `s` is rewritten with the glossary's term in place of the word, and its formula stays: `back(s)` is unchanged. Where the term does not fit the sentence's grammar, the sentence is rebuilt around the term and stays `natural`.
- A concept of `gaps(g)` is no defect of `g` and gets no fix: it goes to the reply as a glossary gap, with the sentences of `g` that use it, for `domain-modeling` to decide.
- Every other defect is fixed. The new text is `x'(g) = τ(F*(g) \ Meta)` in the format of `g`, when another skill fixes that format; step 8 holds as always.

```
writes = (R ∪ { g ∈ C | a fix lands in g }) ∩ allowed(c)
allowed(a rethink the operator called) = R ∪ (C \ glossaries)
allowed(a rethink the hook started)    = the files the command of the turn lets you write
```

`glossaries` are the project's root and capsule glossaries: a rethink writes one only when its command names it, and a gap never makes it add a term, since terms are added by `domain-modeling`.

The hook says it started a rethink in the reminder it gives. The command of the turn lets you write the files it tells to write: `/implement` the files its spec calls to change, `/to-spec` its spec, a conversation none. A file outside `allowed(c)` gets its proposed text in the reply. A file with no defect is not written.

Done when `defects(x'(g)) \ undecided(g) = ∅` for every written file: a second rethink of `x'(g)` changes nothing.

## 5. Reply

For every file of `R` and every neighbour a fix landed in: the list of defects — kind, sentence, fix — the `undecided` pairs and the glossary gaps with the sentences that use them, all in natural speech (step 7). The fix of a `synonym` defect names the word and the glossary's term that replaced it. When the caller names files for the list and for the new text, as an eval does, they go there; the list is JSON records `{ "file", "kind", "sentence", "fix" }` with `kind ∈ { incomplete, inconsistent, water, unnatural, synonym }`, and an `undecided` pair is a record of kind `inconsistent` whose `fix` says the operator decides it.

The models `F*(g)` follow [SKILL.md](../SKILL.md) → Output: they stay in your reasoning, or go where the caller asks. The worked rethink is in [EXAMPLES.md](../EXAMPLES.md) → Rethink.

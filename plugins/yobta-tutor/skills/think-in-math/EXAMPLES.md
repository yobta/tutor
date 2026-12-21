# Worked models

One worked model per rung, then the `Inconsistent` case, the light path, a source of truth with a formal language and a rethink. Every example runs steps 1–8; the sentences are in the operator's language (ru), natural by step 7, and `x` is the sentences of `F \ Meta`, one per formula, in output order: the dialect and the unknown stay in the model. Hold your model to the example of its rung: the same parts in the same order, a witness and a boundary case written out.

## Rung 0: propositional logic

**P.** «Будильник звонит в рабочий день или когда включён режим „всегда“. Сегодня суббота, режим выключен. Звонит ли будильник?»

1. Variables `w`, `a`, `r`; data `¬w`, `¬a`; unknown `r`.
2. `L* = 0`: every statement of `P` joins yes/no facts.
3–5.

```
Definitions
  L* := 0 — Задача решается логикой высказываний.
  w := сегодня рабочий день — Первое условие звонка — рабочий день.
  a := включён режим «всегда» — Второе условие — режим «всегда».
  r := будильник звонит — Вопрос в том, звонит ли будильник.
Frame
  r ↔ w ∨ a — Будильник звонит ровно тогда, когда день рабочий или включён режим «всегда».
  ¬w ∧ ¬a — Сегодня выходной, и режим выключен.
Solution
  ¬r — Поэтому сегодня будильник не звонит.
```

6. Witness: `w = a = r = 0` satisfies both frame formulas. Boundary: `w = 0, a = 1` gives `r = 1`, the rule's second branch.
7. `x` is the five sentences of `F \ Meta`: the definitions of `w` and `a`, the two frame formulas and the solution.
8. Chat reply: translation only.

## Rung 1: sets, relations, quantifiers

**P.** «Аня состоит в группах dev и ops, Борис — в ops, Вера — ни в одной. Папка /deploy открыта группе ops. У кого есть доступ к /deploy?»

1. Carriers `U` (users), `G` (groups); relation `member`; datum `open`; unknown `A ⊆ U`.
2. `L* = 1`: «доступ есть, если существует открытая группа, где состоит пользователь» quantifies over groups, which rung 0 cannot express.
3–5.

```
Definitions
  L* := 1 — Нужен квантор по группам.
  U := {Аня, Борис, Вера} — Пользователей трое: Аня, Борис и Вера.
  G := {dev, ops} — Групп две: dev и ops.
  member := {(Аня, dev), (Аня, ops), (Борис, ops)} — Аня состоит в dev и ops, Борис — в ops.
  open := {ops} — Папка /deploy открыта группе ops.
  A ⊆ U — Вопрос в том, у кого есть доступ к /deploy.
Frame
  open ⊆ G — Папка открыта существующей группе.
  ∀u ∈ U: u ∈ A ↔ ∃g ∈ open: (u, g) ∈ member — Доступ у тех и только тех, кто состоит в открытой группе.
Solution
  A = {Аня, Борис} — Значит, доступ у Ани и Бориса.
```

6. Witness: the given `member`, `open` and `A = {Аня, Борис}` satisfy both frame formulas. Boundary: Вера has no group, so no `g` exists and `Вера ∉ A`; Аня is in two groups and is counted once.
7. `x` is the seven sentences of `F \ Meta`. The second frame formula shows the two ways to say one formula:
   - mechanical: «Для всех u из U: u ∈ A тогда и только тогда, когда существует g ∈ open, такое что (u, g) ∈ member» — the letters and the order of the formula's nodes, read aloud;
   - natural: «Доступ у тех и только тех, кто состоит в открытой группе» — the same quantifier and the same «iff», in the words of the subject.
8. Chat reply: translation only.

## Rung 2: equations

**P.** «Первый насос наполняет бак за 6 часов, оба насоса вместе — за 4 часа. За сколько часов бак наполнит второй насос?»

1. Variables `v₁` (rate of the first pump), `t` (time of the second); data 6 and 4; unknown `t`.
2. `L* = 2`: «скорости насосов складываются» is an equation over numbers, which rung 1 cannot express.
3–5.

```
Definitions
  L* := 2 — Скорости складываются, поэтому нужно уравнение.
  v₁ := 1/6 — Первый насос наполняет шестую часть бака в час.
  t := время второго насоса в часах — Вопрос в том, за сколько часов бак наполнит второй насос.
Frame
  t > 0 — Время второго насоса больше нуля.
  v₁ + 1/t = 1/4 — Вместе насосы наполняют четверть бака в час.
Solution
  t = 12 — Значит, второй насос наполняет бак за 12 часов.
```

6. Witness: `t = 12` gives `1/6 + 1/12 = 1/4`. Counterexample hunt: the naive `t = 6 − 4 = 2` gives `1/6 + 1/2 = 2/3 ≠ 1/4`, so it fails. Boundary: were the joint time 6, then `1/t = 0` and no `t > 0` exists: the second pump would add nothing.
7. `x` is the four sentences of `F \ Meta`: the rate of the first pump, the two frame formulas and the solution.
8. Chat reply: translation only.

## Rung 3: temporal logic

**P.** «Правило: каждому открытию замка предшествует ввод кода после предыдущего открытия. История: код введён в момент 1, замок открыт в моменты 3 и 5. Выполнено ли правило?»

1. Atoms `code`, `open` over moments `0…5`; datum the history `σ`; unknown `σ ⊨ R`.
2. `L* = 3`: «после предыдущего открытия» orders moments of one history, which rung 2 cannot express.
3–5.

```
Definitions
  L* := 3 — Правило говорит о порядке моментов.
  σ := история замка в моменты 0…5 — История замка охватывает моменты с 0 по 5.
  R := □(open → ●(¬open S code)) — Правило требует, чтобы перед каждым открытием код вводили заново, уже после прошлого открытия.
Frame
  ∀i ∈ 0…5: σ ⊨ code@i ↔ i = 1 — Код введён только в момент 1.
  ∀i ∈ 0…5: σ ⊨ open@i ↔ i ∈ {3, 5} — Замок открыт в моменты 3 и 5.
Solution
  σ ⊭ R — Правило нарушено: перед открытием в момент 5 код со времени открытия в момент 3 не вводили.
```

6. Witness: the history with `code` at 1 and `open` at 3 and 5 satisfies both frame formulas. Boundary: at moment 3 the rule holds (code at 1, no opening at 2); a history `open@0` breaks the rule at its first moment.
7. `x` is the five sentences of `F \ Meta`. The unknown here is `σ ⊨ R`, which no definition names, so only the dialect is left out.
8. Chat reply: translation only.

## Rung 4: probability

**P.** «Запрос проходит через два независимых сервиса с доступностью 0.99 и 0.95 и успешен, только если успешны оба. Достигает ли доступность запроса цели 0.95?»

1. Variables `p₁`, `p₂`, `q`; data 0.99, 0.95 and the target 0.95; unknown `q ≥ 0.95`.
2. `L* = 4`: «с вероятностью» is a probability, which rung 3 cannot express.
3–5.

```
Definitions
  L* := 4 — Доступность — это вероятность.
  p₁ := 0.99 — Первый сервис доступен с вероятностью 0.99.
  p₂ := 0.95 — Второй — с вероятностью 0.95.
  q := доступность запроса — Вопрос в том, какова доступность запроса.
Frame
  q = p₁ · p₂ — Сервисы независимы, и запрос успешен, только когда отвечают оба, поэтому их доступности перемножаются.
Solution
  q = 0.9405 < 0.95 — Поэтому доступность запроса 0.9405, и цели 0.95 она не достигает.
```

6. Witness: the given `p₁`, `p₂` with `q = 0.9405`. Boundary: `p₁ = 1` gives `q = p₂ = 0.95`, exactly the target: even a perfect first service only just reaches it.
7. `x` is the four sentences of `F \ Meta`.
8. Chat reply: translation only.

## Inconsistent data

**P.** «Бак вмещает 100 литров. В него налили 120 литров, и он не переполнился. Сколько литров в баке?»

1. Variables `c`, `v`; data 100, 120 and «не переполнился»; unknown `v`.
2. `L* = 2`: capacity and volume compare as numbers.
3–5.

```
Definitions
  L* := 2 — Объёмы сравниваются как числа.
  c := 100 — Бак вмещает 100 литров.
  v := 120 — В него налили 120 литров.
Frame
  v ≤ c — Бак не переполнился.
Solution
Inconsistent
  v > c ∧ v ≤ c ⊢ ⊥ — Это противоречие: 120 литров больше 100, а бак при этом не переполнился.
```

6. No witness: `v > c` follows from the data 120 and 100, `v ≤ c` is the datum «не переполнился», and the pair clashes. The fault lies in `P`; the gate passes by its last box, with the solution empty.
7. `x` is the translation of the `Inconsistent` pair, the one sentence of that part.
8. Chat reply: translation only.

## Light path

**P.** «Порт занят, если на нём слушает процесс; на 8080 слушает node — занят ли порт?»

1. Variables `l` (на 8080 слушает процесс), `b` (8080 занят); datum `l`; one unknown `b`.
2. `L* = 0`, no .md is written: `light(P)` holds.

```
(l → b) ∧ l ⊢ b — Порт 8080 занят: на нём слушает node.
```

6. Witness: `l = b = 1`, the data of `P`. Boundary: with `l = 0` the rule settles nothing about `b`, and the answer would say so.
7. `x` is the one sentence above.
8. Chat reply: translation only.

## A source of truth with a formal language

**P.** «Инструкции проекта: „Источник истины о заказах — `orders.fsm`“. В `orders.fsm` переходы `placed → paid`, `paid → shipped`. `README.md` говорит, что заказ можно отгрузить сразу после размещения. Можно ли отгрузить неоплаченный заказ?»

1. Carrier the states of `orders.fsm`; `T`, the set of its transitions; data the instruction, the transitions and the claim of `README.md`; unknown `ship`. `P` settles a fact of the project, so `truth(P) = {orders.fsm}` by its instructions, and it joins the data.
2. `orders.fsm` has a formal language of its own, so that language is the dialect, and its states go by the names it gives them. `L* = 1`: a transition is a relation over states.
3–5.

```
Definitions
  L* := 1 — Переходы `orders.fsm` — это отношение над состояниями.
  truth := {orders.fsm} — Источник истины о заказах — `orders.fsm`.
  T := {placed → paid, paid → shipped} — В `orders.fsm` заказ переходит из `placed` в `paid` и из `paid` в `shipped`.
  readme := (placed → shipped) ∈ T — `README.md` утверждает, что заказ можно отгрузить сразу после размещения.
  unpaid := placed — Неоплаченный заказ находится в состоянии `placed`.
  ship := (unpaid → shipped) ∈ T — Вопрос в том, можно ли отгрузить неоплаченный заказ.
Frame
  truth ≻ README.md — Где `README.md` расходится с источником истины, верен источник.
Solution
  ¬ship ∧ ¬readme — Поэтому неоплаченный заказ отгрузить нельзя, и `README.md` здесь неправ.
```

6. Witness: the given `T` with `unpaid = placed`, `ship = 0`, `readme = 0`, and `orders.fsm` above `README.md`. Boundary: an order in `paid` ships, by the second transition; had the instructions named no source and no file deferred to `orders.fsm`, `truth(P)` would be empty, no side would be senior, and the two claims would reach the operator as a pair.
7. `x` is the six sentences of `F \ Meta`: the dialect and the unknown stay in the model. `placed`, `paid` and `shipped` are the names the source gives its states, so `natural` keeps them.
8. Chat reply: translation only; in a spec whose executor writes the transitions, they stand in the text in the language of `orders.fsm`.

## Rethink

**P.** `--rethink release.md`. The file, beside it `adr-release.md`, which it relies on:

```
# Релиз

Правило следует ADR о релизах из `adr-release.md`.

Релиз выходит при двух условиях. Первое: ∀r ∈ Rel: tagged(r). Релиз выходит в любой день недели. Это правило помогает всей команде. Без выполненных условий релиз откладывается.
```

`adr-release.md`: «Релиз выходит только по вторникам и только из помеченного тега, когда сборка зелёная.»

1. Files: `S = R = {release.md}`, `C = {adr-release.md}`, linked from `release.md`; `adr-release.md` is senior.
2. Data: the claims of `release.md` and the ADR. `L* = 1`: the conditions quantify over releases.
3–5. The model from scratch, from what the file must tell its reader — when a release comes out. The claims of the file are data, its reliance on the ADR among them:

```
Definitions
  L* := 1 — Условия говорят обо всех релизах.
  ground := adr-release.md — Правило следует ADR о релизах из `adr-release.md`.
  tagged(r) := r выпускается из помеченного тега — Первое: релиз выходит из помеченного тега.
  green(r) := сборка r зелёная — Второе: сборка зелёная.
  tuesday(r) := r выходит во вторник — Третье: сегодня вторник.
  out(r) := релиз r выходит — Вопрос в том, когда релиз выходит.
Frame
  |{tagged, green, tuesday}| = 3 — Релиз выходит при трёх условиях.
  ∀r: ¬(tagged(r) ∧ green(r) ∧ tuesday(r)) → ¬out(r) — Без любого из них релиз откладывается.
Solution
  ∀r: out(r) ↔ tagged(r) ∧ green(r) ∧ tuesday(r) — Значит, релиз выходит ровно тогда, когда все три условия выполнены.
```

6. Witness: a tagged release with a green build on a Tuesday comes out; boundary: the same release on a Wednesday waits. The defects of the old text against `F*`:

```
[
  { "file": "release.md", "kind": "unnatural", "sentence": "Первое: ∀r ∈ Rel: tagged(r).", "fix": "Первое: релиз выходит из помеченного тега." },
  { "file": "release.md", "kind": "incomplete", "sentence": "Второе: сборка зелёная.", "fix": "дописано: ADR требует зелёной сборки, а текст её не называл" },
  { "file": "release.md", "kind": "inconsistent", "sentence": "Релиз выходит в любой день недели.", "fix": "ADR старше: релиз выходит только по вторникам" },
  { "file": "release.md", "kind": "inconsistent", "sentence": "Релиз выходит при двух условиях.", "fix": "ADR называет три условия: тег, зелёную сборку и вторник" },
  { "file": "release.md", "kind": "water", "sentence": "Это правило помогает всей команде.", "fix": "вычеркнуто: ни одной формулы" },
  { "file": "release.md", "kind": "incomplete", "sentence": "Без выполненных условий релиз откладывается.", "fix": "Без любого из них релиз откладывается: старая фраза не говорила, хватает ли одного невыполненного условия" }
]
```

7. The new text, `τ(F* \ Meta)` in the format of the file — every sentence is the sentence of one formula above, in output order, and the definition of `out` stays in the model:

```
# Релиз

Правило следует ADR о релизах из `adr-release.md`.

Первое: релиз выходит из помеченного тега. Второе: сборка зелёная. Третье: сегодня вторник. Релиз выходит при трёх условиях. Без любого из них релиз откладывается. Значит, релиз выходит ровно тогда, когда все три условия выполнены.
```

A second rethink of the new text finds no defect and writes nothing. Had the ADR been silent about the day, «в любой день» would have clashed with nothing and stayed; had two claims of the file clashed with no senior side, both would have stayed, and the reply would carry the pair for the operator.

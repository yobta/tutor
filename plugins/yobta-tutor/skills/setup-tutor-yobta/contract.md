# Project corrections

Write only the change the operator needs. The hook injects one Markdown file. Use the project's vocabulary and keep the file self-contained, without frontmatter, links, URLs or companion files.

- **Pre** lists actions required before starting.
- **Run** states goals for the call. Use only the applicable KAOS modalities.
- **Post** states what can be checked when the call returns.

Write each goal as one predicate in ordinary language. Identify the subject, any trigger and the time by which or during which the predicate must hold.

| Modality | Meaning |
| --- | --- |
| Achieve | After each trigger, the target state holds at least once by the deadline. |
| Maintain | The required state holds throughout the interval. |
| Cease | An existing unwanted state ends by the deadline. |
| Avoid | The prohibited state never arises during the interval. |

State each rule once in Run or Post. Omit empty sections. The following sections are optional and independent. Use one only for a concrete problem that Run and Post leave unresolved.

- **Done looks like** gives one observable predicate that disambiguates the intended result.
- **Failure signals** gives one independently observable predicate of failure in this skill's actions or output. It must be possible for the signal to occur while every postcondition holds. Omit it if it merely repeats a Run violation or negates Post or Done looks like.

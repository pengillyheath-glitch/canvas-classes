# Study Studio — Business Statistics

An interactive, responsive study website prototype for BUSN 230 (Business Statistics).

## Run locally

No build step or dependencies are required. Open `index.html` in a browser, or serve the folder with any static web server.

For example:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Current features

- Business Statistics course dashboard and chapter roadmap.
- Integrated overview-first lessons for Chapters 7–8, aligned to the Fall 2026 final review objectives and professor-provided materials.
- Chapter 7: five-step hypothesis-testing procedure, tail selection, one-sample Z and t tests, Type I/II errors, and five professor-provided worked examples with calculations and decisions.
- Chapter 8: independent versus paired samples, independent two-sample Z test, two-proportion Z test, pooled independent-samples t procedure and its equal-variance assumption, paired-sample logic, and F-distribution overview.\n- Chapters 9–10: clearly labeled previews of ANOVA, correlation, and regression using the syllabus topics and final formula sheet.
- Theory-first explanations: what a method does, why it exists, and when to use it.
- Hypothesis types: two-tailed, right-tailed, and left-tailed.
- Interactive Z-test lab with controls for sample mean, sample size, known population standard deviation, alternative-tail direction, and significance level; calculates standard error, Z, approximate p-value, and the corresponding decision.
- Dynamic standard error, Z statistic, and visual marker.
- Eight-question sequential challenge spanning Chapters 3–10, with immediate explanations, answer states, and XP that persists in the browser.\n- Interactive method selector for one-sample, independent two-sample, paired-sample, and proportion test scenarios, with assumption warnings.
- Separate Chapter 7 and Chapter 8 formula desks with use cases and interpretation, including independent two-sample Z and two-proportion Z formulas shown on the final exam formula sheet.\n- Consistent answer-card interaction patterns and keyboard focus indicators.
- Responsive layout for desktop and mobile.

## Course alignment and limitations

The course roadmap follows the BUSN 230 Fall 2026 syllabus:
- Chapter 7: Testing Hypotheses — One-Sample Tests.
- Chapter 8: Testing Hypotheses — Two-Sample Tests.
- Chapter 9: Testing Three or More Groups.
- Chapter 10: Correlation and Regression Analysis.

The uploaded Midterm Exam Formula Sheet covers the midterm's Chapters 1–6. It does not establish the exact Chapter 7 or Chapter 8 formula sheet. The Z-test simulator is explicitly supplemental and demonstrates the one-sample Z statistic for a population mean when the population standard deviation is known and test conditions are satisfied. The course's exact procedures should be checked against lecture notes and assigned material when available.

## Next development priorities

1. Add more Chapter 8 worked numerical examples if the course materials provide complete data and solutions.
2. Build an interactive test-selection simulator that asks about parameter, number of groups, paired/independent design, and known population variability.
3. Expand Chapters 9–10 as those units are covered, using the course slides and worked examples.
4. Add persistent progress storage and cumulative exam mode.
5. Add later courses as independent modules.

## Design principle

Every topic should teach:
1. Theory: what it means and why it exists.
2. Recognition: when the method is appropriate.
3. Visual intuition: what the math represents.
4. Formula: what each term means and why it is structured that way.
5. Worked example: calculation with reasoning.
6. Practice: active problem solving with feedback.
7. Interpretation: what the result means in context.


## Sources used for the Chapters 7–8 guide

- Fall 2026 BUSN 230 syllabus and final review objectives.
- Chapter 8 two-sample hypothesis-testing lecture slides.
- Final exam formula sheet.
- Professor-provided Z-distribution practice solutions (Boeing employee efficiency, restaurant tips, and pineapple can fill).
- Professor-provided t-distribution practice solutions (golf-cart assembly and furniture delivery delays).
- Quiz #3 review questions.

The two uploaded MP4 lecture videos were intentionally not used to add content. Their spoken explanations were not verified with a complete transcript, so no video-derived material has been attributed to the instructor or incorporated into the guide.


## Current maintenance notes

- The overview page is the primary learning interface and source of truth for Chapters 7–8. The former standalone guide page is retired to avoid duplicate content.
- Chapters 1–6 include a syllabus-aligned topic map and formula-based refresher, but are not yet full guided lessons. Chapters 9–10 are previews, not full guided lessons.
- Chapter 9–10 roadmap cards are informational until source-aligned lessons are developed; they do not link to empty anchors.
- Interactive knowledge checks should share the same answer-card component and feedback behavior across the site.
- Before submission, verify the site in desktop and mobile browsers, test every visible control, and confirm the deployed GitHub Pages URL.


## Interactive feature behavior

- The Z lab calculates a standard normal tail probability using a numerical approximation. Treat displayed p-values as approximate and verify borderline results with the course tables or approved calculator.
- The method selector provides a study recommendation, not an automatic statistical validity check. It flags cases where the pooled equal-variance method should not be assumed and directs paired-proportion questions back to course materials.
- XP is stored locally in the browser. It is not synchronized across devices or accounts.


## Automated quality checks

GitHub Actions runs a lightweight validation workflow on pushes and pull requests to `main`. It checks JavaScript syntax and runs dependency-free smoke tests for duplicate HTML IDs, broken in-page links, required interactive controls, and key accessibility/usability hooks. These checks do not replace desktop/mobile browser testing.

Run the same checks locally with:

```bash
node --check app.js
node scripts/smoke-test.mjs
```

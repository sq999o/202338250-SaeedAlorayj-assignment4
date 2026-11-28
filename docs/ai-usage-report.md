# AI usage report — Assignment 4

**Student:** Saeed ALORAYJ · **ID:** 202338250 · **Preparation date:** 28 November 2026

## Tools used and use cases

ChatGPT (Codex, GPT-6) assisted with the workbench design and code, visual polish, tests, documentation, deployment, and slide, script and video production. A delegated ChatGPT presentation task produced the deck and demo within the same request. Local Flite synthesized the disclosed English narration from the generated script. FFmpeg assembled the media. No student voice or likeness was generated.

## Usage log

| ID | Tool (model) | Date | Purpose | Files affected | What changed and how it was verified |
| --- | --- | --- | --- | --- | --- |
| C01 | ChatGPT (Codex, GPT-6) | 2026-11-28 | Continue Assignment 3, implement and publish the final site, coordinate tests and evidence | Application, docs, presentation | Built from Assignment 3 commit 145f300, checked independent browser engines and verified deployment status. Full user-facing conversation belongs in the private evidence ZIP. |
| A01 | ChatGPT (Codex, GPT-6) | 2026-11-28 | Interactive processor workbench | index.html, css/styles.css, js/workbench.js | Draft used two unsigned operands. Shift-count validation and fixed-width masking were checked at numerical boundaries. During presentation review, retry text was found difficult to read and its contrast was corrected. |
| A02 | ChatGPT (GPT-6), Flite | 2026-11-28 | Slide layout, demo sequence, voice-over and editing | presentation/ | Recorded real interface states, replayed GitHub data and simulated failure and empty states. Rebuilt the capture after improving the retry control, checked PDF page bounds, duration and full video decode. |
| A03 | ChatGPT (Codex, GPT-6) | 2026-11-28 | User guide, technical explanations and verification | README.md, docs/ | Cross-checked paths, public URL, control names and expected results against the implementation. Browser observations and environment limits are identified separately. |
| A04 | ChatGPT (GPT-6.2) | 2026-11-28 | Personal description and documentation revisions | index.html, README.md, docs/ai-usage-report.md | Suggested updated wording for the processor description, learning outcomes and AI usage disclosure. Personal implementation and verification are the student's responsibility. |

## Benefits and challenges

AI accelerated the test design by proposing boundary cases for unsigned arithmetic and a repeatable API failure. Visual review caught a retry-button contrast issue that functional tests alone missed. A check of one browser does not establish compatibility everywhere. The report names the tested engines, emulated screen widths and unverified environments. Synthetic narration makes the demo reproducible, but the student's own delivery and understanding still require personal review.

## Learning outcomes for student review

This assignment helped me understand how HTML, CSS, and JavaScript work together to create an interactive website. I improved my understanding of API integration, input validation, localStorage, and website testing.

I also learned how 16-bit arithmetic can be demonstrated through a web interface. For example, adding 1 to 65535 produces zero because the result is limited to 16 bits. This assignment helped me connect my previous processor project with web development.

## Responsible use and student modifications

ChatGPT assisted with the code, testing, documentation, presentation, script, and video production. The English narration was generated using Flite.

My personal modification focuses on updating the processor project description in index.html to reflect my experience working with a teammate to design and test a 16-bit processor using Logisim Evolution.

I also revised the README.md and AI usage report to include learning outcomes and a clearer explanation of AI assistance. ChatGPT helped me prepare the wording for these additional modifications.

To verify the modifications, I need to open the website in my browser, check the updated description, and test the ALU workbench to ensure that its functionality remains unchanged.

The complete and unedited conversations, including the additional AI interactions, must be included in the separate evidence ZIP submitted on Blackboard.

## Declaration for personal confirmation

**Status: pending student confirmation.**

Saeed ALORAYJ · 202338250 · Date of confirmation: pending

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

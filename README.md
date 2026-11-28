# Saeed Alorayj · Personal Web Application

A computer science portfolio for SWE 363 at KFUPM. It extends the Assignment 3 website with an interactive, 16-bit arithmetic logic unit inspired by a team processor project in Logisim. The earlier featured-project search, repository browser, theme preference, local contact demo and visit timer are available on the same page.

**[Open the live portfolio](https://saeed-alorayj-systems-portfolio.bronzepersimmon128.chatgpt.site)**

## Run locally

Install Python 3, download or clone this repository, then open a terminal in the folder containing `index.html`.

```sh
python -m http.server 8000
```

On Windows, use `py -m http.server 8000` if your Python launcher is named `py`. Open http://localhost:8000 and stop the server with Ctrl+C. No build, secret keys, or package installation is needed. The live repository list requires internet.

## Visitor guide

1. Select **Try the 16-bit workbench**. Try ADD with 65535 and 1. The output wraps to zero. Try SUB with 0 and 1 for 65535, shown as 0xFFFF. Enter an invalid shift count to see the input rule.
2. Under **Projects**, type Campus to narrow the featured examples. Clear the search to restore both.
3. Under **GitHub repositories**, choose a language, then sort by name or recent update. Refresh the page to restore those preferences. Select a repository name to inspect its source. If GitHub is temporarily unavailable, use **Try again**.
4. Select **Dark Mode** to change and remember the theme. Under **Contact Me**, try submitting an empty or malformed field, then a valid form. This local demo validates input without transmitting the message.
5. Expand **Time on this page** in the footer to see elapsed time for this visit.

## Project files

| Path | Contents |
| --- | --- |
| index.html, css/, assets/images/ | Page, responsive styling and local illustrations |
| js/workbench.js | Input validation and fixed-width arithmetic |
| js/repositories.js | External API, retry, filtering, sorting and preference storage |
| js/script.js | Theme, search, form validation and timer |
| [Technical documentation](docs/technical-documentation.md) | Architecture, constraints, performance, compatibility and test scenarios |
| [AI usage report](docs/ai-usage-report.md) | Assistance, evidence log and declaration for student review |
| [Slides](presentation/slides.pdf) · [Demo video](presentation/demo-video.mp4) · [Speaking notes](presentation/speaker-notes.md) | English presentation and demonstration |

## Learning outcomes

I learned how HTML, CSS, and JavaScript work together to create an interactive website. I also improved my understanding of API integration, input validation, and website testing. This assignment helped me connect my previous processor project with web development and understand how ALU operations can be demonstrated through a web interface.

## Responsible use and student modifications

ChatGPT (Codex) assisted with programming, testing, documentation, slides, script and video production. The demo uses synthetic English narration. AI evidence is submitted separately on Blackboard.

I personally updated the processor project description in `index.html` to reflect my experience working on the 16-bit processor with my teammate. I used ChatGPT to suggest the wording of the updated description and assist with writing the learning outcomes and this disclosure.

I verified my changes by opening the website in my browser, checking the updated description, and testing the ALU workbench to make sure it still worked correctly.

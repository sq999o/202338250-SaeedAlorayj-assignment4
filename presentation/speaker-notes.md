# Presentation notes

Saeed ALORAYJ · SWE 363 · Assignment 4

The MP4 uses an AI-assisted script and a synthetic English voice. These notes follow the recorded demonstration. Rehearse in your own words before presenting to peers.

## 0:00–0:46 · A portfolio you can try

Welcome to Saeed Alorayj's personal portfolio. Saeed studies computer science at King Fahd University of Petroleum and Minerals. This final web engineering assignment connects two sides of his coursework. One is building websites that visitors can use on a phone or laptop. The other is understanding what happens inside a processor. A portfolio can describe both in a paragraph, but the more interesting question is what a visitor could actually try. Here, a visitor can discover the projects, explore public repositories, and run a calculation inside a small model of a sixteen bit arithmetic and logic unit. This presentation uses a synthetic English voice. Let's start on the site.

## 0:46–1:20 · Find a project

The home page introduces the owner and leads to the featured projects. Think of a classmate who remembers seeing a campus dashboard, but cannot remember its full title. Typing a distinctive word narrows the project cards as the visitor types. The count shows what is visible, and clearing the search brings the other cards back. This part uses content shipped with the page. The next part, public repositories, has a different source. That distinction becomes important when an external service is slow or unavailable.

## 1:20–2:02 · Explore public repositories

The repository browser requests public data from GitHub. A visitor can narrow the list to a language, then decide whether names or recent updates matter more. First choose a language. Next, sort the matching repositories by name. Only that subset is sorted and displayed. The list and its count update together. A second network request is unnecessary because the fetched repository data is already in memory. The browser saves these two preferences locally. Refreshing the page requests fresh project data and reapplies selections that still exist in the response. A repository link opens the actual project for a closer look.

## 2:02–2:43 · Recover from a failed request

This demonstration temporarily makes the repository request fail. The GitHub section explains the problem and offers a retry action. The rest of the portfolio stays usable because this section manages its own request state. Once a working response is available, retry rebuilds the list. Temporary service failures are different from a successful response with no public repositories. In that case, the visitor should see an empty list message and should not have to keep retrying. This same principle applies to the contact form. An invalid field should receive useful feedback while the visitor's other input remains available.

## 2:43–3:33 · Try the 16-bit ALU

The arithmetic and logic unit, or A L U, turns a computer architecture project into something a visitor can operate. It models four operations on sixteen bit words. Start with addition. The greatest unsigned sixteen bit number is sixty five thousand five hundred thirty five. Add one to it. A mathematical calculator would return sixty five thousand five hundred thirty six, but the workbench only keeps sixteen bits, so all the visible result bits become zero. The hexadecimal, decimal and binary views describe the same stored word. Now try exclusive or. A result bit is one exactly where the two corresponding input bits are different. Moving between these views makes the operation easier to explain than a static project description.

## 3:33–4:17 · Three kinds of state

The site has a static architecture. A web server delivers HTML for the page, CSS for its layout, and JavaScript for the interactions. No application server or account is required to use the workbench. Its current values only need to exist while the visitor experiments. GitHub's response also lives in memory, so sorting and filtering are quick. Preferences such as theme and repository sorting survive a refresh in local storage. Chat G P T assisted with the implementation, the edge case checks, the documentation, and the presentation materials. The usage report explains those contributions so the code and the evidence can be reviewed together.

## 4:17–5:10 · The boundary is one bit away

The most interesting arithmetic challenge was keeping a fixed word size. JavaScript can represent values above the maximum for sixteen bits. The workbench therefore has to restrict the result before formatting it. For example, zero minus one leaves a word of sixteen ones. Its unsigned decimal interpretation is sixty five thousand five hundred thirty five. Writing down the expected bit pattern first gives an independent way to check the result. Just reading the decimal display could hide a mistake in how the other views are generated. Another boundary is architectural. This interaction models selected A L U operations. It does not fetch instructions or model the pipeline, forwarding, or stalls in a full processor. An instruction trace with a register view would be a possible extension.

## 5:10–5:58 · What a visitor can take away

The final portfolio combines three different ways of presenting work. Featured project cards give a quick introduction. The GitHub section leads to source repositories and adapts to a visitor's preferences. The workbench lets someone test a hardware idea immediately and compare the result across number systems. A practical lesson from this project is that a useful test starts with a concrete prediction. Which card should remain? Which preference should survive a refresh? Which bits should remain after an addition? Those questions also make the demonstration easier to follow. A next improvement would connect a worked instruction example to the workbench, showing how a calculation changes a register in a larger processor. Thank you for watching.

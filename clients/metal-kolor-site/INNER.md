# Inner pages: how to finish one

Read `BUILDERS.md` first (unit, kit, motion, quality). The raw version of every inner page was made from the approved Figma source by a converter:
`src/pages/<url>.astro` + `src/components/<page>/<Section>.astro`. Position, size, colour and words are right in most places. What a page still needs is below.
The approved Figma is final: **no changed, added or dropped text, no moved things, no new look.** The pictures (left = approved): `node scripts/inner.cjs <page> desk|phone [Section] /tmp/inner-<you>`.

## 1. Same as the design
Compare every section, desktop and phone, and fix what differs (converter slips: nested groups, headlines with words in different places, line breaks, a button that is a plain link in the design, icon next to a number).
Then `--w=768` and `--w=1024`: nothing cut, nothing on top of other text, backgrounds reach both edges. The joins between sections (`<Join>`) stay where they are. The section keeps the design height; if it can grow (questions, results) it gets the class `flow` and `min-height`, with content in the normal flow, so nothing is cut when it grows.

## 2. Real structure
- The converter puts everything flat and absolute. Give it meaning: `<ul>/<li>`, `<ol>` for steps, `<dl>` or `<table>` for comparisons, `<figure><blockquote><figcaption>` for reviews, `<h3>` for the names inside a section. Reading order = the order a person looks at it, also in the source.
- `class="g"` (global.css) is an invisible box over the whole stage: `<ul class="g"><li class="g">...` keeps every position and still makes a list. Use it to hold together what belongs together (card + its text). Or build the card as one box with children inside, when that is simpler.
- The same words once in the page. Two versions only where the design really has other words on the phone.
- A card that leads somewhere is one link (`<a>` around or stretched with `::after`), not five. Every "#TODO" link gets its real target or becomes a button that does something. Links to `/bager-usluge-ruma/`, `/hidroizolacija/`, `/kamena-vuna-i-zvucna-izolacija/`, `/keramika-i-sanitarije/` and Viber only inside `{SHOW.x && ...}`; the section must still look right without them.
- `#upit` = the form at the end of the page. A button that hands over a choice or a result uses `addToAsk(key, line)` + `goToAsk()` from `scripts/ask.ts`.
- Pictures that say something get a short Serbian `alt` (what is on it, no sales words). Decoration `alt=""`. Doubled classes or rules that do nothing: delete. A one-line comment at the top says what the section is and what it does.
- Generated class names (`t3`, `x7`) may stay. Double SVG ids: rename.

## 3. It works
What looks like a control is one: tabs, swatches, choices, sliders, plus/minus, tick boxes, arrows. Meaning and texts: `WIREFRAME.md` of that page (the Figma wins where they differ), `faq.md` of the page. Rules:
- Every state is designed with the same parts as the approved one. **Never invent facts, product names, amounts or prices for the other states.** Words for them come from the wireframe, faq.md or from what already stands on the page. If there is no approved text for a state, do not make the control: leave it as still design and report it.
- Sums: the formula stands on the page, inputs have sane limits, results are rounded up as the page says, comma as decimal sign.
- Questions: `<ul data-acc>`, see `scripts/acc.ts` and `global.css`. All answers from `faq.md` are in the HTML. Put questions and answers in `src/data/faq-<page>.ts` (`export const FAQ = [{ q, a }]`), use it in the section and in the page file: `jsonld={[faqLd(FAQ, Astro.url.pathname, Astro.site!)]}` (`src/lib.ts`). The section has `id="pitanja"`. The open row in the design is the one that starts open. Where the design shows every answer openly, leave it so.
- Keyboard, focus, `aria-*`, 44 px on phones. Without JavaScript everything is readable.

## 4. It moves (motion-rich, but controlled)
Inner pages have no door; header is simply there. Order and hierarchy first: one thing leads, support follows, details last.
- **Hero:** headline first (`data-enter="1" data-fx="lines"`), then text (2), button (3), small proof (4). The hero picture is simply there from the first moment and never fades (`now` stays on it; `data-fx="settle"` allowed on a photo that fills the hero).
- **Sections:** 3 to 6 reveals each (`data-reveal`, `data-fx`), the headline leads. Groups as one (`.g`), items of a row 1, 2, 3 or a stagger. Do not reveal every small text. Neighbour sections use different kinds. Not every section needs it: a calm section may just stand.
- **One or two scroll moments per page** (`scrollMoment`, own file `src/scripts/<page>.ts`): the idea of that section made visible: a wall that gets painted, a layer that closes, a ruler that opens, water that runs down the gutter. Ideas: `MOTION`/"Moves" column of `COMPONENT-MAP.md`. Take the behaviour of the named 21st.dev component (tool `mcp__21st_dev__find` with its id, if you have it), never its look. Must look right at every point of the scroll, done before the section leaves, and be the approved picture at the end.
- **Answers to the hand:** hover on everything clickable, choices change with one smooth curve (.35 to .7 s).
- **Physics:** heavy, standing and hanging things do not fly in. Paint is rolled, paper is unrolled, tape is pulled, drawers slide, water falls. Nothing overlaps something else that is still moving. Nothing bounces for fun. No endless loops except a reason (marquee: with a pause button and stops off-screen).
- Without `html.motion` everything is visible and finished.

## 5. Check before you say done
`node scripts/inner.cjs <page> desk` and `phone`: no messages, every section looked at. `--motion` too (the finished state after real scrolling is the same as the design). `--film=<Section>` for each scroll moment, desktop and phone, and look at the frames. `--w=768`. Click through every control with a small Playwright script. `npx astro check` is not installed; read your TypeScript twice.

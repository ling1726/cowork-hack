# MCP apps deck

> Snapshot of the deck at https://claude.ai/artifact/9V6MYstNtAxfqJbZeniJr3. The published deck is the source of truth. When it changes, refresh this copy.

Six slides for the CTO. The ask: bless the MCP apps approach, reduce the friction to build MCP connectors, and keep security review robust. The demo video plays after slide 4.

## Open the deck

Open `index.html` in a browser. It works offline, except for the web fonts.

| Key                | Action                  |
| ------------------ | ----------------------- |
| Right arrow, Space | Next slide              |
| Left arrow         | Previous slide          |
| N                  | Show the speaker notes  |
| Home, End          | First slide, last slide |

The standalone page does not show the icons on slide 5. The published deck shows them, and it can export to PowerPoint and PDF.

## Files

```
source/deck.json      Title, slide order and fonts
source/deck.css       Shared styles
source/slides/*.html  One file per slide, with speaker notes in <aside>
build.mjs             Makes index.html from source/
index.html            The standalone deck
```

## Rebuild

After you change a file in `source/`, run:

```bash
node docs/deck/build.mjs docs/deck/source docs/deck/index.html
```

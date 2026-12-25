// The public demo's placeholder content: written for the demo, with photos from Unsplash (Unsplash License),
// served by Lorem Picsum. Posts are in a small Markdown-like format that md() turns into the HTML Ghost imports.

const PHOTOS = {
    2: ['Alejandro Escamilla', 'N7XodRrbzS0'], 3: ['Alejandro Escamilla', 'Dl6jeyfihLk'],
    4: ['Alejandro Escamilla', 'y83Je1OC6Wc'], 8: ['Alejandro Escamilla', 'xII7efH1G6o'],
    9: ['Alejandro Escamilla', 'ABDTiLqDhJA'], 10: ['Paul Jarvis', '6J--NXulQCs'], 11: ['Paul Jarvis', 'Cm7oKel-X2Q'],
    12: ['Paul Jarvis', 'I_9ILwtsl_k'], 13: ['Paul Jarvis', '3MtiSMdnoCo'], 14: ['Paul Jarvis', 'IQ1kOQTJrOQ'],
    17: ['Paul Jarvis', 'Ven2CV8IJ5A'], 19: ['Paul Jarvis', 'P7Lh0usGcuk'],
    24: ['Alejandro Escamilla', 'cZhUxIQjILg'], 25: ['Alejandro Escamilla', 'Iuq0EL4EINY'],
    30: ['Shyamanta Baruah', 'aeVA-j1y2BY'], 36: ['Vadim Sherbakov', 'osSryggkso4'],
    37: ['Austin Neill', 'erTjj730fMk'], 38: ['Allyson Souza', 'JabLtzJl8bc'],
    41: ['Nithya Ramanujam', 'fTKetYpEKNQ'], 43: ['Oleg Chursin', 'IoCWq07GaG4'], 46: ['Jeffrey Kam', 'Nzw3HHsNHYU'],
    47: ['Christopher Sardegna', 'uDUiRS8YroY'], 50: ['Tyler Wanlass', 'L7MpmBGpM94'],
    51: ['Ireneuilia', 'knYQ6arClBE'], 52: ['Cierra', '57vHdjeZ0yg'], 53: ['J Duclos', '6qORI5j_6n8'],
    54: ['Nicholas Swanson', 'd19by2PLaPc'], 56: ['Sebastian Muller', 'VLdaxYyXJvw'],
    57: ['Nicholas Swanson', 'SyBYM8R6VU4'], 58: ['Tony Naccarato', '-kEr-QltARg'], 59: ['Art Wave', 'algEQavPY4M'],
    60: ['Vadim Sherbakov', 'Hi9GSwWkCJk'], 61: ['Alex', 'zMz14hsbpuU'], 62: ['Daniel Genser', 'PzPbh-faPgU'],
    63: ['Justin Leibow', 'ZJsseAxEcqM'], 66: ['Nicholas Swanson', 'agnhLQWqr1Q'], 67: ['Rula Sibai', 'QbkGwv3xtmQ'],
    68: ['Cristian Moscoso', '2SfRAWkinpU'], 69: ['Alexander Shustov', 'SITaCHf7jjg'],
    70: ['Dorothy Lin', 'OokBLPrkCNk'], 74: ['Isaak Dury', 'YhZbnxqtooM'], 134: ['Charlie Foster', 'Osl4I3IS9Cw'],
    155: ['Christopher Sardegna', '4f7r1LuPYj8'], 171: ['Riley Briggs', 'cSe3oKQ03OQ'],
    182: ['Andrea Boldizsar', 'BwgKUh9tN84'], 189: ['Buzo Jesús', 'pHM4a_RZSLE'],
    194: ['Aleksi Tappura', 'hVOv8me9ue8'], 196: ['Dyaa Eldin Moustafa', 'mR_HR8NZwg8'],
    201: ['Craig Garner', 'YoadQb46v6k'], 231: ['Aleksandra Boguslawska', 'XeCvtUX-AE0'],
    250: ['Nicola Perantoni', 'irUQaBK3ydI'], 252: ['Florian Klauer', '-K6JMRMj4x4']
};

// Ghost resizes only its own uploads and images.unsplash.com, so this size serves cards and posts alike.
export const photo = (id, w = 1200, h = 800) => `https://picsum.photos/id/${id}/${w}/${h}.webp`;
export const credit = (id) => `Photo by <a href="https://unsplash.com/photos/${PHOTOS[id][1]}">${PHOTOS[id][0]}</a> on <a href="https://unsplash.com">Unsplash</a>`;

const REPO = 'https://github.com/decoded-cipher/nova';
const RELEASE = `${REPO}/releases/latest`;

export const site = {
    title: 'Nova',
    description: 'A clean, quietly expressive Ghost theme for writing communities. This is its demo, with placeholder posts.',
    accent_color: '#2F6FEB',
    navigation: [
        { label: 'Home', url: '/' },
        { label: 'Tags', url: '/tags/' },
        { label: 'Authors', url: '/authors/' },
        { label: 'About', url: '/about/' }
    ],
    secondary_navigation: [
        { label: 'Style guide', url: '/everything-nova-can-show/' },
        { label: 'Get Nova', url: RELEASE },
        { label: 'Source on GitHub', url: REPO }
    ],
    announcement_content: `<p>Nova is a free, open-source Ghost theme. <a href="${RELEASE}">Get it on GitHub</a></p>`,
    announcement_background: 'dark',
    announcement_visibility: '["visitors","free_members","paid_members"]',
    comments_enabled: 'off',
    // A new Ghost links to Ghost's own X and Facebook accounts.
    twitter: null,
    facebook: null
};

export const themeSettings = {
    subscribe_heading: 'Get new posts by email',
    subscribe_text: 'Subscribe for free, and each new post arrives in your inbox.',
    notifications: 'Popup and bell',
    push_url: '/push',
    browse_tags: 'tutorials, projects, malayalam',
    copyright: 'Nova',
    copyright_link: REPO,
    footer_note: 'Theme by Inovus Labs, licensed CC BY 4.0.'
};

// avatar: a Picsum photo for the profile picture; authors without one show Nova's initials.
export const authors = [
    { slug: 'maya', name: 'Maya Lindqvist', location: 'Stockholm', website: 'https://example.com', avatar: 55,
        bio: 'Writes about type, layout and the small details that make reading easy.' },
    { slug: 'daniel', name: 'Daniel Okafor', location: 'Lagos',
        bio: 'Builds tools for the web and writes down how they work.' },
    { slug: 'priya', name: 'Priya Raman', location: 'Bengaluru', avatar: 35,
        bio: 'Explains the science behind everyday things, one question at a time.' },
    { slug: 'tomas', name: 'Tomás Herrera', location: 'Valparaíso', avatar: 33,
        bio: 'Photographs coastlines, quiet towns and long train rides.' },
    { slug: 'anjali', name: 'Anjali Menon', location: 'Kochi',
        bio: 'Writes essays in English and Malayalam, mostly about reading.' },
    { slug: 'leo', name: 'Leo Fischer', location: 'Berlin',
        bio: 'Makes small useful things with wood, wire and a little code.' }
];

export const tags = [
    { slug: 'design', name: 'Design', accent_color: '#D9486B', image: 32, description: 'Type, layout, colour and the details that make pages easy to read.' },
    { slug: 'engineering', name: 'Engineering', accent_color: '#3F6FD8', image: 181, description: 'How things are built, from websites to weather stations, and how to make them last.' },
    { slug: 'writing', name: 'Writing', accent_color: '#9A6B4F', image: 42, description: 'The craft of putting words in order, and keeping at it.' },
    { slug: 'science', name: 'Science', accent_color: '#1E9E8A', image: 159, description: 'Everyday questions, answered with care.' },
    { slug: 'photography', name: 'Photography', accent_color: '#C98A1B', image: 47, description: 'Light, patience and the pictures that come out of both.' },
    { slug: 'travel', name: 'Travel', accent_color: '#2F8FCE', image: 49, description: 'Slow journeys and the places along the way.' },
    { slug: 'essays', name: 'Essays', accent_color: '#7A5CC2', image: 213, description: 'Longer thoughts that take their time.' },
    { slug: 'tutorials', name: 'Tutorials', accent_color: '#4E8F3A', image: 6, description: 'Step-by-step guides you can follow along with.' },
    { slug: 'projects', name: 'Projects', accent_color: '#E07A2F', image: 39, description: 'Build logs of things made by hand.' },
    { slug: 'malayalam', name: 'Malayalam', accent_color: '#B07D18', image: 108, description: 'മലയാളത്തിലുള്ള എഴുത്തുകൾ. Posts written in Malayalam.' },
    { slug: 'hash-series-reading-lamp', name: '#series-reading-lamp', visibility: 'internal' }
];

// ---------- Markdown-like posts ----------

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

export function md(text) {
    const out = [];
    const blocks = text.trim().split(/\n```(\w*)\n([\s\S]*?)\n```\n?/);
    for (let i = 0; i < blocks.length; i += 3) {
        for (const block of blocks[i].split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)) {
            if (block.startsWith('<')) out.push(block);
            else if (block.startsWith('### ')) out.push(`<h3>${inline(block.slice(4))}</h3>`);
            else if (block.startsWith('## ')) out.push(`<h2>${inline(block.slice(3))}</h2>`);
            else if (block.startsWith('>> ')) out.push(`<blockquote class="kg-blockquote-alt">${inline(block.slice(3))}</blockquote>`);
            else if (block.startsWith('> ')) out.push(`<blockquote>${inline(block.replace(/^> /gm, ''))}</blockquote>`);
            else if (block.startsWith('- ')) out.push(`<ul>${block.split('\n').map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`);
            else if (/^\d+\. /.test(block)) out.push(`<ol>${block.split('\n').map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`);
            else if (block === '---') out.push('<hr>');
            else out.push(`<p>${inline(block.replace(/\n/g, ' '))}</p>`);
        }
        if (i + 2 < blocks.length) out.push(`<pre><code class="language-${blocks[i + 1]}">${esc(blocks[i + 2])}</code></pre>`);
    }
    return out.join('\n');
}

export const figure = (id, caption, width = '', w = 1200, h = 800) =>
    `<figure class="kg-card kg-image-card${width ? ` kg-width-${width}` : ''} kg-card-hascaption"><img src="${photo(id, w, h)}" class="kg-image" alt="" loading="lazy" width="${w}" height="${h}"><figcaption>${caption}</figcaption></figure>`;
export const galleryImage = (id, w, h) => `<div class="kg-gallery-image"><img src="${photo(id, w, h)}" width="${w}" height="${h}" loading="lazy" alt=""></div>`;

// ---------- Posts ----------
// Newest first; published_at counts back from the newest.

export const posts = [
    {
        slug: 'everything-nova-can-show', title: 'Everything Nova can show', author: 'maya', tags: ['design', 'tutorials'], image: 201, featured: true,
        excerpt: 'A tour of the cards and styles the Ghost editor offers, as Nova draws them: images, galleries, quotes, code, diagrams, embeds and more.',
        body: md(`
Nova is a theme for writing communities, so it cares most about text. But posts are more than paragraphs, and this page shows most of what the Ghost editor can put in one, the way Nova draws it. Switch between light and dark with the button in the header: every card follows.

## Text

Paragraphs are set in a reading face at a comfortable size and line length. You can use **bold**, *italics*, \`inline code\` and [links](${REPO}). Headings come in two sizes.

### A smaller heading

Lists work as you would expect:

- Short items stay on one line
- Longer items wrap neatly, with the text lining up under the first word rather than under the bullet
- Lists can be as long as they need to be

1. Ordered lists count for you
2. So you never have to renumber them
3. Even when you add one in the middle

## Quotes

> A plain quote sits in the flow of the text, with a line beside it. Use it for a passage you are quoting.

>> The alternative quote is large and centred, for the one line you want readers to remember.

## Images

An image can sit in the text column, go wide, or fill the screen. Click any image to see it full screen, and pinch or double-tap to zoom.

${figure(62, `A wide image. ${credit(62)}`, 'wide', 1800, 1200)}

${figure(231, `A full-width image. ${credit(231)}`, 'full', 2400, 1200)}

A gallery lays out several images in rows and pages through them full screen:

<figure class="kg-card kg-gallery-card kg-width-wide"><div class="kg-gallery-container"><div class="kg-gallery-row">${galleryImage(14, 900, 600)}${galleryImage(15, 900, 600)}${galleryImage(16, 900, 600)}</div><div class="kg-gallery-row">${galleryImage(28, 900, 600)}${galleryImage(29, 900, 600)}</div></div></figure>

## Code

Code blocks show their language and a Copy button, and are coloured for about 40 languages.

\`\`\`javascript
// Count the words in a post, ignoring markup.
function wordCount(html) {
    const text = html.replace(/<[^>]+>/g, ' ');
    return text.split(/\\s+/).filter(Boolean).length;
}
\`\`\`

\`\`\`python
def reading_time(words, per_minute=230):
    """Minutes to read, rounded up, never less than one."""
    return max(1, -(-words // per_minute))
\`\`\`

\`\`\`bash
# Pack a Ghost theme for upload
git archive --format zip -o nova.zip HEAD
\`\`\`

## Diagrams

A code block in the \`mermaid\` language is drawn as a diagram, in the theme's fonts and colours:

\`\`\`mermaid
flowchart LR
    A[Write a draft] --> B{Ready?}
    B -- Not yet --> A
    B -- Yes --> C[Publish]
    C --> D[Readers get a notification]
\`\`\`

## Cards

<div class="kg-card kg-callout-card kg-callout-card-blue"><div class="kg-callout-emoji">💡</div><div class="kg-callout-text">A callout draws attention to a note, a tip or a warning. It comes in several colours.</div></div>

<div class="kg-card kg-callout-card kg-callout-card-yellow"><div class="kg-callout-emoji">⚠️</div><div class="kg-callout-text">This one is yellow, for things readers should not miss.</div></div>

<div class="kg-card kg-toggle-card" data-kg-toggle-state="close"><div class="kg-toggle-heading"><h4 class="kg-toggle-heading-text">What is a toggle card for?</h4><button class="kg-toggle-card-icon" aria-label="Expand toggle to read content"><svg id="Regular" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path class="cls-1" d="M23.25,7.311,12.53,18.03a.749.749,0,0,1-1.06,0L.75,7.311"></path></svg></button></div><div class="kg-toggle-content"><p>Questions and answers, mostly. The answer stays folded away until a reader opens it, so a long list of them stays easy to scan.</p></div></div>

<div class="kg-card kg-button-card kg-align-center"><a href="${RELEASE}" class="kg-btn kg-btn-accent">Download Nova</a></div>

<figure class="kg-card kg-bookmark-card"><a class="kg-bookmark-container" href="https://ghost.org/"><div class="kg-bookmark-content"><div class="kg-bookmark-title">Ghost: The best open source blog &amp; newsletter platform</div><div class="kg-bookmark-description">Beautiful, modern publishing with newsletters and memberships built in.</div><div class="kg-bookmark-metadata"><span class="kg-bookmark-author">Ghost</span><span class="kg-bookmark-publisher">ghost.org</span></div></div></a></figure>

<div class="kg-card kg-product-card"><div class="kg-product-card-container"><img src="${photo(26, 900, 540)}" width="900" height="540" class="kg-product-card-image" loading="lazy" alt=""><div class="kg-product-card-title-container"><h4 class="kg-product-card-title">A notebook for field notes</h4></div><div class="kg-product-card-description"><p>A product card, for recommending a book, a tool or anything else, with a button that links to it.</p></div><a href="${REPO}" class="kg-product-card-button kg-product-card-btn-accent" target="_blank" rel="noopener noreferrer"><span>Have a look</span></a></div></div>

<div class="kg-card kg-file-card"><a class="kg-file-card-container" href="${REPO}/raw/master/LICENSE" title="Download"><div class="kg-file-card-contents"><div class="kg-file-card-title">Nova's licence</div><div class="kg-file-card-caption">The full text of CC BY 4.0, the licence Nova is shared under.</div><div class="kg-file-card-metadata"><div class="kg-file-card-filename">LICENSE</div><div class="kg-file-card-filesize">18 KB</div></div></div><div class="kg-file-card-icon"><svg viewBox="0 0 24 24"><defs><style>.a{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.5px;}</style></defs><title>download-circle</title><polyline class="a" points="8.25 14.25 12 18 15.75 14.25"></polyline><line class="a" x1="12" y1="6.75" x2="12" y2="18"></line><circle class="a" cx="12" cy="12" r="11.25"></circle></svg></div></a></div>

<div class="kg-card kg-cta-card kg-cta-bg-blue" data-layout="minimal" data-alignment="left"><div class="kg-cta-text"><p>A call-to-action card points readers at one thing: a newsletter, an event or, here, the theme itself.</p></div><a href="${RELEASE}" class="kg-cta-button kg-style-accent">Get Nova</a></div>

<div class="kg-card kg-signup-card kg-width-regular kg-style-accent" data-lexical-signup-form style="display: none;"><div class="kg-signup-card-content"><div class="kg-signup-card-text kg-align-center"><h2 class="kg-signup-card-heading">A sign-up card</h2><h3 class="kg-signup-card-subheading">Lets readers subscribe without leaving the post.</h3><form class="kg-signup-card-form" data-members-form="signup"><div class="kg-signup-card-fields"><input class="kg-signup-card-input" type="email" required placeholder="Your email"><button class="kg-signup-card-button kg-style-accent" style="color: #FFFFFF;" type="submit"><span class="kg-signup-card-button-default">Subscribe</span></button></div><div class="kg-signup-card-success">Thanks. Check your inbox to confirm.</div></form><p class="kg-signup-card-disclaimer">No spam. Unsubscribe any time.</p></div></div></div>

<div class="kg-card kg-header-card kg-v2 kg-width-full kg-content-wide" style="background-color: #15171C;" data-background-color="#15171C"><div class="kg-header-card-content"><div class="kg-header-card-text kg-align-center"><h2 id="a-header-card" class="kg-header-card-heading" style="color: #FFFFFF;" data-text-color="#FFFFFF">A header card</h2><p id="for-a-new-section" class="kg-header-card-subheading" style="color: #FFFFFF;" data-text-color="#FFFFFF">For starting a new section with a bang.</p><a href="${RELEASE}" class="kg-header-card-button " style="background-color: #FFFFFF;color: #15171C;" data-button-color="#FFFFFF" data-button-text-color="#15171C">Get Nova</a></div></div></div>

## Embeds

Videos from YouTube and other sites fill the text column:

<figure class="kg-card kg-embed-card kg-card-hascaption"><iframe width="200" height="113" src="https://www.youtube.com/embed/aqz-KE-bpKQ?feature=oembed" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Big Buck Bunny"></iframe><figcaption>Big Buck Bunny, © Blender Foundation, CC BY 3.0.</figcaption></figure>

## Tables

<!--kg-card-begin: html-->
<table><thead><tr><th>Card</th><th>What it is for</th></tr></thead><tbody><tr><td>Callout</td><td>A note, tip or warning</td></tr><tr><td>Toggle</td><td>Questions and answers</td></tr><tr><td>Bookmark</td><td>A link with a preview</td></tr><tr><td>Product</td><td>A recommendation with a button</td></tr></tbody></table>
<!--kg-card-end: html-->

---

That's the tour. Nova also styles audio and video cards, Ghost's comments, and its sign-up and member screens. Comments and sign-up are switched off in this demo.
`)
    },
    {
        slug: 'the-quiet-power-of-white-space', title: 'The quiet power of white space', author: 'maya', tags: ['design', 'essays'], image: 194,
        excerpt: 'Empty space is not wasted space. It is what lets everything else on the page be seen.',
        body: md(`
When people first start designing pages, they fill them. Every gap looks like a missed chance to say something more. It takes a while to learn that the gaps are doing work too.

White space tells the reader what belongs together. A heading close to its paragraph and far from the one above reads as the start of something new, without a single line or box. Space groups, separates and sets a pace.

I learned this the slow way. My first newsletter layout had a border around every section, a rule under every heading and a tinted background behind every quote. A friend looked at it for a few seconds and asked which part they were supposed to read first. I had no answer. Everything was marked as important, so nothing was.

## Space is rhythm

Read a page with even, generous spacing and you move through it at an easy walk. Cram the same words together and you start to skim, then to skip. The words did not change; the rhythm did.

Rhythm comes from repetition. If every paragraph is followed by the same gap, and every section by a larger one, the reader learns the pattern within a screen or two and stops thinking about it. They feel the end of a thought before they reach it. Break the pattern at random, with a big gap here and a cramped one there, and every gap becomes a small question: is this a new section, or did something go wrong?

>> Give the words room, and readers will give them time.

## Space groups things

The simplest rule in layout is also the most useful: things that are close together look related. Designers call it proximity, but you do not need the word to feel it. Put a caption close under a photo and it belongs to the photo. Leave the same gap above and below it, and the caption floats, unsure whether it belongs to the picture or to the paragraph that follows.

Most of the layout problems friends ask me to look at come down to this. A form label sits exactly halfway between two fields. A heading has as much space below it as above, so it seems to belong to neither section. A date in a list of posts sits closer to the next title than to its own. None of these need a line, a box or a colour to fix. They need the gaps moved.

### A small before and after

Here is a spacing scheme I see often, where everything gets the same gap:

- Space above a heading: 24 pixels.
- Space below a heading: 24 pixels.
- Space between paragraphs: 24 pixels.

No single number is wrong. The trouble is that they are all equal, so the page has no shape. Changing only the proportions fixes it:

- Space above a heading: 48 pixels.
- Space below a heading: 12 pixels.
- Space between paragraphs: 24 pixels.

The heading now clearly opens the section below it and closes the one above. The page uses only a little more space than before. What changed is where the space went.

## Space lets things be seen

Empty space is not wasted space. It is what lets everything else on the page be seen. A single photo with room around it looks chosen. The same photo squeezed between a sidebar and a banner looks as if it was put there to fill a hole.

${figure(53, `A pale blue sky with a single wisp of cloud. With nothing else competing, the eye goes straight to it. ${credit(53)}`)}

The same is true of a sentence. A short line set on its own, with a little air above and below, carries more weight than the same line buried in the middle of a long paragraph. That is why pull quotes work, and why a well-placed one-line paragraph can land harder than a page of argument. Emphasis does not always need bold type or a bigger font. Sometimes it only needs room.

This is also why adding white space often feels like adding contrast. With fewer things competing, each one stands out more. Before reaching for a heavier weight or a brighter colour to make something noticeable, ask whether clearing the space around it would do the job.

## Where to start

You do not need a design system to use space well. A few habits go a long way:

- Add more space between sections than inside them.
- Let line height grow with line length.
- Leave margins wide enough that the text never feels pressed against an edge.
- Pick a small set of spacing values, four or five, and reuse them everywhere.
- When two things look wrongly related, move the gap before you add a line.

## When space goes too far

It is possible to overdo it. Spread a page out too much and the reader loses the thread: a paragraph ends, and the next one starts so far below that it feels like a different page. On a phone, huge margins steal width the text badly needs. Generous is not the same as empty. The aim is a page where every gap means something, not a page with as many gaps as possible.

None of this is new. Printers knew it centuries ago. But it is easy to forget on a screen, where space feels free and attention does not.
`)
    },
    {
        slug: 'notes-from-a-slow-train-along-the-coast', title: 'Notes from a slow train along the coast', author: 'tomas', tags: ['travel', 'photography'], image: 155, featured: true,
        excerpt: 'Six hours, forty stops and one window seat. A journey that was never about getting there.',
        body: md(`
The fast train would have taken two hours. I took the slow one, which stops at every town with a platform and a few without, and gave the day to the window: six hours, forty stops and one seat on the sea side.

The line follows the coast so closely that at high tide the spray reaches the glass. Fishing boats sit on the sand waiting for the water to come back. Every few minutes the train slows for a station no bigger than a bus shelter, a door opens, nobody gets on, and we roll on.

## Before the train

The train left a little after noon. I had bought my ticket the evening before, at a window rather than a machine, because I wanted to ask one question: which side is the sea? The man behind the glass did not even look up. "Left going out, right coming back," he said, as if people asked him every day. They probably do.

A few things are worth sorting out before a long, slow ride:

- **Pick your side.** On a coast line, one side gets the sea and the other gets cuttings and back gardens. Ask, or look at a map and work out which way the line curves.
- **Think about the sun.** A side window in full sun glares and reflects the inside of the carriage. If you can, travel when the sun is ahead of the train or behind it, not beside your seat.
- **Get a ticket you can break.** Some tickets let you step off and catch a later train the same day. Mine did, though in the end I stayed in my seat.
- **Bring food.** Slow trains rarely have a buffet car, and the small stations have nothing to sell.

## Leaving the city

For the first half hour the line runs behind things: warehouses, allotments, the backs of houses with washing out. Then it turns inland for a few miles through woods, as if it were shy of the sea, and comes out on the far side with the water right there beside the rails.

${figure(69, `Where the line leaves the coast for a while and runs through the woods under its wires. ${credit(69)}`)}

## What a slow train is good for

You cannot hurry, so you stop trying. I read a little, slept a little and watched a lot. By the third hour I had started noticing things: the way each town paints its station a different colour, the same dog waiting at two different stops, the light turning from white to gold.

${figure(47, credit(47))}

The stops have a rhythm of their own. Brakes, a long sigh, doors. A smell of salt and diesel drifts in while the doors are open. A whistle, and we are moving again. After a while I stopped looking up at each one and started feeling them coming, the way you know a song you have heard too many times.

### Stations no bigger than a bus shelter

Some of the halts have no building at all: a short platform, a bench, a lamp and a sign. One had a single flower bed, carefully weeded, with a hand-painted board asking passengers not to pick anything. Somebody looks after that bed. In the time we stood there, nobody used the station.

### The people who do get on

It is not all empty platforms. Over the day I shared the carriage with schoolchildren heading home in a loud, happy crowd, a fisherman who kept his feet on a cool box the whole way, and an old woman who knitted most of a sleeve between two towns and got off without once looking out of the window. She had seen it all before. I had not.

## Taking pictures through the glass

Train windows are hard work for a camera: reflections, dirt, tinted glass and a foreground that will not keep still. These are the things that helped:

1. **Put the lens against the glass.** A soft rubber lens hood pressed to the window blocks almost every reflection. Without one, cup your hand around the lens.
2. **Wear something dark.** A white shirt shows up in the glass in every frame.
3. **Find a clean patch.** A cloth in your pocket saves a lot of pictures. Some of the grime is on the outside, though, so choose your window before you sit down.
4. **Look far, not near.** Close things blur whatever you do. A headland a kilometre away barely moves.
5. **Use a fast shutter speed,** 1/1000 s or quicker, to keep the middle distance sharp. Or go the other way, with something like 1/15 s, and let the fence posts streak.
6. **Focus by hand.** Autofocus likes to lock onto raindrops and smears. Set focus on the far distance and leave it there.
7. **Leave the polariser in the bag.** Through a polariser, some train windows show odd rainbow patches where the glass is under stress.

On the electrified stretch, the masts that carry the wires flash past every few seconds. I learned to wait for one to go by and press the shutter straight after it.

## The middle hours

Halfway along, the train waited twenty minutes in a small harbour town, where the single track has a loop for trains to pass each other. The guard told us we could step off if we stayed close. I walked to the end of the platform, which stops at the harbour wall, and found the quietest water I saw all day.

${figure(50, `A boat tied up in the harbour during the twenty-minute wait, with a seabird drying its wings on the mooring rope. ${credit(50)}`)}

Then the other train rattled through, we climbed back aboard, and the slow afternoon began.

### From my notebook

I kept a notebook on my knee all day and wrote down whatever caught my eye, with the time. A few of the entries:

- 13:15. Sea on the left at last. Grey and flat, like a sheet of metal.
- 14:05. A boy on a platform waving at the train. The driver sounds the horn for him.
- 14:40. The same dog again, two stops on. I am sure of it.
- 15:30. Harbour stop. Ate the bread I had brought, sitting on the harbour wall.
- 16:20. Tide coming in. The boats on the sand lift and float, one by one.
- 17:00. Fell asleep. Woke up beside a different sea.
- 17:45. Gold on everything. Stopped writing.

## The light, hour by hour

The window changed more than the view did. In the first hours, under a thin haze, the sea was hard and white and the colours on land looked washed out. By mid-afternoon the haze had burned off and the water turned a deep, clear blue, so blue it looked painted.

${figure(74, `Mid-afternoon: across the bay, the city I had set out from at lunchtime, with one small boat in between. ${credit(74)}`)}

By the last hour the sun was low over the sea and everything on that side of the carriage turned gold: the rails, the sand, the faces of the people opposite me. That is when I took most of my pictures, when the glass was hardest to shoot through, and when I most wanted to put the camera down and just look.

>> The fast train gets you there. The slow one shows you where you are.

I came home two days later on the fast train. It was clean, quiet and exactly on time, with three stops and tinted windows, and I could not tell you one thing I saw through them. I spent most of it looking through the pictures from the slow one.

## What I would pack next time

- A thin cushion, because six hours on a slow-train seat is a long time
- More food than seems sensible
- A paper list of the stops, so I know which town I am passing
- A book I do not mind not reading
- A spare camera battery, since a day at the window uses more than you would think

## Getting off

The line ends at a pair of buffers in a small town, and beyond them a boardwalk runs down to the beach, its planks still warm from the day.

${figure(52, `The boardwalk from the last station down to the water. ${credit(52)}`)}

I got off at the last stop with a full camera and no plans. That, I have decided, is the right way to arrive anywhere.
`)
    },
    {
        slug: 'why-line-length-matters-more-than-font-size', title: 'Why line length matters more than font size', author: 'maya', tags: ['design'], image: 8,
        excerpt: 'Readers forgive a font that is a little small. They do not forgive lines that are too long.',
        body: md(`
Ask people what makes text easy to read and most will say size. Size matters, but line length matters more, and it is the one we get wrong most often.

Typographers call line length the measure. It rarely gets talked about outside design circles, partly because nobody chooses it on purpose. It is usually whatever width the screen or the layout happens to leave over.

## The magic range

The classic advice, from printed books, is 60 to 75 characters a line. Screens are a little looser, and many well-made sites run into the 90s. Much shorter, and the eye jumps back too often. Much longer, and it loses its place on the way back to the start of the next line.

On a wide screen, a single column of text stretched edge to edge can run to 200 characters. It looks clean in a screenshot and is exhausting to read.

Very short lines have their own trouble. Phrases get split across lines, the eye spends more of its effort jumping back than moving forward, and the right edge turns ragged and jumpy. Narrow sidebars and text squeezed beside a large image are where this usually happens on the web.

I once read a long report on a wide monitor and kept finding myself reading the same line twice. Eventually I dragged the browser window narrower, and the problem went away. The font had not changed at all. Only the measure had.

## Why it beats font size

Reading is not a smooth slide along a line. The eye moves in small jumps, resting on a word or two at a time, and at the end of each line it makes one long sweep back to the left and down. That return sweep is where readers get lost. On a long line it is a long trip, and it is easy to land on the line you just finished, or to skip one.

A font that is a little small asks readers to lean in. Most do it without noticing, or zoom the page, and carry on. A line that is too long cannot be fixed by leaning in. Zooming does not always help either: if the column has a fixed width, it is magnified along with the text, and each line still holds just as many characters.

### Size and measure are tied together

In a column of fixed width, a bigger font means fewer characters on each line, and a smaller font means more. This is why tiny text in a wide column feels so tiring. It is not only small, it is also long, and the second problem is the worse one. When someone says a page has text that is too small, it is worth counting the characters per line before reaching for a bigger size. Often the honest fix is a narrower column.

## How to measure your own

You do not need special tools. Pick a typical paragraph and count the characters in three or four full lines, spaces included, then take the average. Between 60 and 75 is the classic range, and on a screen up to about 95 is still fine. Past 100, readers are working harder than they should.

### Setting it in CSS

Put the limit on the text column, not on the whole page. A maximum width in \`ch\` units is a good start, because it scales with the font: if a reader raises their default text size, the column grows with it and the character count stays roughly the same.

One catch: a \`ch\` is the width of the zero in the current font, and in most typefaces that is wider than an average letter. So \`max-width: 65ch\` usually fits more than 65 real characters. Set a value, then count, then adjust.

## Phones turn it around

On a phone held upright, the problem flips. At a comfortable reading size, a line often holds fewer than 50 characters. That is shorter than ideal, and that is all right. The temptation is to shrink the font so more words fit, but small text on a small screen is worse than short lines.

A few things help on narrow screens:

- Keep side margins modest, so the text gets most of the width.
- Avoid justified text. In a narrow column it opens up uneven gaps between words.
- Keep paragraphs fairly short, since each one takes up more height on a phone.

## How Nova handles it

Nova keeps its text in a column 720 pixels wide, which at its default size holds about 90 to 95 characters a line: the generous end of the range, and nowhere near the 200 of an edge-to-edge page. Images, galleries and headers go wider when they need the room. The text stays easy; the pictures get to be big.

That split matters. A common mistake is to widen the whole column so a photo can be large, and the text gets dragged out with it. Letting wide things break out of the column, while the words stay put, gives you both.

## Where the range does not apply

The 60 to 75 range is for running text: paragraphs you read line after line, sweeping back to the left edge each time. Plenty of things on a page are not like that.

- **Headings** are usually a line or two long, so the return sweep barely matters. They can run a little wider than the body text.
- **Captions and notes** are read once and briefly. A narrow caption under a photo is fine, as long as it is not broken into lines of two or three words.
- **Code** should keep its own line breaks. Wrapping a long line of code can change how it reads, so a block that scrolls sideways is often kinder than one that wraps.
- **Tables** are read across a row and down a column, not as prose. Give them the width they need, and keep each cell's text short.

Finally, count again whenever you change typeface. A wider face fits fewer characters into the same column and a narrower one fits more, so a measure that was right last month can quietly drift.

> The best typography is invisible. You only notice it when it is wrong.
`)
    },
    {
        slug: 'why-rain-smells-the-way-it-does', title: 'Why rain smells the way it does', author: 'priya', tags: ['science'], image: 41, featured: true,
        excerpt: 'That earthy smell after a shower has a name, a source and a surprisingly precise way of reaching your nose.',
        body: md(`
That smell when rain falls on dry ground has a name: petrichor. It was coined in the 1960s by two Australian scientists, from the Greek for stone and for the fluid that flows in the veins of the gods.

Behind that one word sit several ingredients, some very small creatures and a neat bit of physics that happens every time a drop lands. Here is how they fit together.

## Where it comes from

Much of the smell comes from geosmin, a compound made by bacteria that live in soil. When the ground is dry, it builds up. Our noses are remarkably sensitive to it: we can pick it up at a few parts per trillion.

### The bacteria behind it

The name geosmin simply means earth smell. Most of it comes from soil bacteria that grow in fine, branching threads, rather like a fungus. When conditions turn dry and difficult, they make spores to wait out the hard times, and geosmin is released along the way.

Why make it at all? One explanation, with good evidence behind it, is that the smell attracts springtails: tiny soil animals that eat the bacteria and carry their spores off to new ground, stuck to their bodies or passed through their guts. The smell we love may be an advertisement meant for someone else entirely.

Our sensitivity to geosmin shows up at the dinner table too. It gives beetroot its earthy taste, and it is behind the muddy flavour of some freshwater fish. Geosmin breaks down in acid, which may be one reason lemon and vinegar so often turn up alongside fish.

### Oils from plants

The two scientists who named petrichor were studying something else in it: a yellowish oil they extracted from rocks and clay that had been left dry for a long time. During dry spells, oils given off by plants collect on stone and soil. When rain arrives, they are released along with the geosmin. The longer the dry spell, the more has built up, which is why the first rain after weeks of heat smells strongest of all. The same scientists later found that the oil can slow seeds from sprouting, perhaps one way plants avoid starting to grow during a brief shower in the middle of a dry season.

In a wood, the mix changes again. Wet moss, bark and fallen leaves all add their own notes, and the damp soil underneath is as busy with bacteria as any field.

${figure(19, `A moss-covered tree trunk, seen from below. ${credit(19)}`)}

### Ozone before a storm

Sometimes you can smell rain before a single drop has fallen. That sharp, clean, slightly metallic scent is often ozone. Lightning splits oxygen molecules into single atoms, and some of those join other oxygen molecules to make ozone, which has three oxygen atoms instead of the usual two. The cold downdraughts that run ahead of a thunderstorm can carry it down to the ground, sometimes well before the rain. Fittingly, the word ozone comes from the Greek for to smell.

## How it reaches you

High-speed cameras have shown what happens when a raindrop hits dusty ground. It traps tiny pockets of air, which rise through the drop and burst out of the top as a fine mist, carrying scent with them. A light rain on dry soil throws up the most, which is why the first few minutes of a shower smell strongest.

A single drop can send up hundreds of these specks, far too small to see. They are light enough to ride the breeze, which is how the smell can reach you from a field or a hillside you cannot even see. Loose, porous ground works best, because it holds the most air for each drop to trap. The same specks can carry soil bacteria with them, so rain may be one of the ways those microbes get around.

<div class="kg-card kg-callout-card kg-callout-card-green"><div class="kg-callout-emoji">🌧️</div><div class="kg-callout-text">Heavy rain smells less: big, fast drops hit too hard to form the bubbles that carry the scent.</div></div>

## Smelling it on purpose

In Bengaluru, the first real shower usually arrives in April or May, after weeks of heat and ahead of the monsoon proper. Within a minute the whole street smells of it, and people step out of doorways just to breathe in. In parts of north India, perfumers have long tried to bottle that moment, baking clay and distilling its scent into sandalwood oil.

You can make a small batch of petrichor at home, and see for yourself why gentle rain smells strongest.

1. Fill two small pots with garden soil and leave them somewhere warm and dry for a week or two.
2. Hold one close and sniff. Dry soil on its own smells of surprisingly little.
3. Flick water onto it from your fingertips, a few drops at a time, and sniff again straight away.
4. Pour a full glass of water onto the second pot in one go, and compare the two.

When I tried this on my balcony, the pot that got the gentle drops smelled far stronger. The flood simply soaked in, without the drop-by-drop bursts that throw the scent into the air.

So the next time you smell rain, you are mostly smelling the soil, launched into the air one drop at a time.
`)
    },
    {
        slug: 'a-field-guide-to-naming-things-in-code', title: 'A field guide to naming things in code', author: 'daniel', tags: ['engineering'], image: 60,
        excerpt: 'Good names are the cheapest documentation there is. A few rules that have served me well.',
        body: md(`
There is an old joke that the two hardest problems in programming are cache invalidation and naming things. The joke lasts because the second one is true.

A name is the first piece of documentation anyone reads, and often the only one. It costs nothing to improve before the code ships and very little afterwards. These are the rules I keep coming back to, roughly in the order I reach for them.

## Name what it is, not how it works

\`userList\` tells me less than \`activeMembers\`. The first describes the shape; the second describes the meaning, and meaning is what I need when I come back in six months.

The shape is usually visible anyway: the editor can show it, and the code around it makes it obvious. What nothing else can tell me is why this particular list exists, so that is where the words should go.

\`\`\`javascript
// Says how it is stored
const stringArray = ['design', 'science'];

// Says what it holds
const featuredTags = ['design', 'science'];
\`\`\`

## Functions do, values are

A function does something, so give it a verb: \`sendInvite\`, \`formatDate\`, \`countWords\`. A value is something, so give it a noun: \`invite\`, \`publishedAt\`, \`wordCount\`. When the grammar of the names matches what the code does, lines read almost like sentences.

\`\`\`javascript
function countWords(text) {
    return text.split(' ').filter(Boolean).length;
}

const wordCount = countWords('Good names are cheap documentation');
console.log(wordCount); // 5
\`\`\`

### Booleans should read as questions

A true-or-false value reads best as a yes-or-no question: \`isPublished\`, \`hasAvatar\`, \`canEdit\`. Avoid negative names, because they turn into double negatives the moment you check them.

\`\`\`javascript
const post = { title: 'Hello', isDraft: false };

// Hard to read: "if not not visible"
const isNotVisible = post.isDraft;
if (!isNotVisible) console.log('Show it');

// Easy to read
const isVisible = !post.isDraft;
if (isVisible) console.log('Show it');
\`\`\`

## Put the unit in the name

A number without a unit is a bug waiting to happen. Is a timeout of 30 in seconds or milliseconds? Different libraries expect different ones, and the mistake fails quietly: your retry fires a thousand times too early, or a thousand times too late.

\`\`\`javascript
// Is that seconds or milliseconds?
const timeout = 30;

// No guessing needed
const retryDelaySeconds = 30;
const retryDelayMs = retryDelaySeconds * 1000;
setTimeout(() => console.log('Retrying'), retryDelayMs);
\`\`\`

The same goes for sizes (\`widthPx\`, \`fileSizeBytes\`) and money. Here in Lagos I store prices as whole numbers in kobo, the smallest unit of the naira, and the name says so: \`priceKobo\`. For time, I use \`createdAt\` for a moment and \`createdOn\` for a calendar date.

## Let the length match the scope

A loop counter can be \`i\`. A value that lives across a whole module deserves a full name. The wider something is seen, the more its name has to carry.

\`\`\`javascript
const items = [{ s: 1 }, { s: 0 }];
const posts = [{ status: 'published' }, { status: 'draft' }];

// Hard to follow
const d = items.filter((x) => x.s === 1);

// Easy to follow
const published = posts.filter((post) => post.status === 'published');
\`\`\`

Short names are fine where the context does the explaining: \`a\` and \`b\` in a sort comparison, \`x\` and \`y\` for coordinates, \`i\` and \`j\` for loop indexes. The trouble starts when a short name escapes its few lines and turns up somewhere else.

### Spell it out

Abbreviations save a few keystrokes once and cost a moment of decoding every time after. \`usrCnt\` and \`calcTtl\` make the reader stop; \`memberCount\` and \`calculateTotal\` do not. I make exceptions only for abbreviations everyone already says out loud, like \`id\`, \`url\` and \`html\`.

## One word per idea

Pick one word for each concept and stick with it. If fetching a member from the server is \`fetchMember\`, do not make the next one \`getPost\` and the one after \`loadComments\`. A reader will assume three different words mean three different behaviours, and go looking for the difference. My own rough vocabulary:

- \`get\` for something cheap and local, like reading a value already in memory.
- \`fetch\` for anything that crosses the network and might be slow or fail.
- \`find\` for a search that might come back empty.
- \`create\`, \`update\` and \`remove\` for changes.

The same applies to words from the problem you are solving. If the community calls them members, call them members in the code, not users in one file and subscribers in another.

## Names that lie

The worst name is not a vague one but a wrong one. A function called \`getUser\` that quietly creates a user when none exists will surprise everyone who calls it. Rename it to say what it does, even if the new name is longer.

\`\`\`javascript
const users = new Map();

// Surprising: "get" should not create anything
function getUser(email) {
    if (!users.has(email)) users.set(email, { email });
    return users.get(email);
}

// Honest
function findOrCreateUser(email) {
    if (!users.has(email)) users.set(email, { email });
    return users.get(email);
}
\`\`\`

If an honest name comes out as \`validateAndSaveAndNotify\`, that is a hint the function is doing three jobs. Split it, and each piece gets a short, true name.

## Collections and lookups

Use a plural for a collection and the singular for one item from it: \`posts\` and \`post\`. For a lookup table, name both sides, so the code says what goes in and what comes out.

\`\`\`javascript
const authors = [
    { id: 1, name: 'Maya' },
    { id: 2, name: 'Priya' }
];
const post = { title: 'Why rain smells the way it does', authorId: 2 };

const authorById = new Map(authors.map((author) => [author.id, author]));
console.log(authorById.get(post.authorId).name); // Priya
\`\`\`

## Words that say nothing

Some words fit everywhere, which is exactly why they explain nothing: \`data\`, \`info\`, \`item\`, \`manager\`, \`helper\`, \`utils\`, \`temp\`. Each is sometimes fine. But when I see one, I ask what the thing actually is, and there is usually a better word waiting: \`data\` becomes \`draftPost\`, and \`utils.js\` splits into \`dates.js\` and \`slugs.js\`.

## A quick test before you commit

When I review my own changes, I run each new name through a few questions:

1. Read the line aloud. Does it sound like a sentence?
2. Could someone guess what it holds, and in what unit, without scrolling?
3. Is it still true if you only see the place it is used?
4. Is there an empty word in it, like data or manager, that could go?
5. Does it use the same word as the rest of the code for the same idea?

## Rename without fear

A name that was right last year may be wrong now. Modern editors rename safely across a whole project. Use that. The cost of a confusing name is paid every time someone reads it.

One last habit: if you find yourself writing a comment to explain what a variable holds, try moving that explanation into the name.

\`\`\`javascript
// Before: the comment does the work
const t = 15; // minutes until a session expires

// After: the name does the work
const sessionLifetimeMinutes = 15;
\`\`\`

None of this needs a tool or a meeting. It needs a moment's thought each time you type a new name, and the willingness to change it when you learn more.
`)
    },
    {
        slug: 'what-tides-teach-us-about-the-moon', title: 'What tides teach us about the moon', author: 'priya', tags: ['science'], image: 13,
        excerpt: 'Twice a day the sea rises and falls. The reason is a gentle tug-of-war across the whole planet.',
        body: md(`
Stand on a beach long enough and the sea will come to you, then leave again. Most coasts see two high tides a day, about 12 hours and 25 minutes apart. That odd extra 25 minutes is the first clue to what causes them.

## A stretch, not a pull

The moon's gravity pulls on the whole Earth, but not evenly. The side facing the moon is pulled a little more, and the far side a little less. The result is that the oceans stretch into two bulges, one towards the moon and one away from it. As the Earth turns, each coast passes through both.

### Why there is a bulge on the far side

The near-side bulge makes sense straight away. The far-side one puzzles almost everyone at first. The trick is to think about the Earth's centre too.

Gravity weakens with distance. So the moon pulls hardest on the near-side ocean, a little less on the Earth's centre, and least of all on the far-side ocean. Seen from the centre, the near-side water is pulled slightly ahead, towards the moon, while the far-side water is left slightly behind. Both end up a little further from the centre than they would otherwise be. That is the stretch: not one pull, but the difference in pull from one side of the planet to the other.

### Why the moon beats the sun

What raises a tide is not how strong a pull is, but how much it changes across the width of the Earth, and that difference falls away very quickly with distance, with the cube of it rather than the square. The sun's pull on the Earth is around 180 times stronger than the moon's. But the sun is almost 400 times further away, so its pull barely changes from one side of the planet to the other. That is why the moon, not the sun, sets the rhythm of the tides.

## Where the 25 minutes come from

The moon also moves along its orbit, so it takes the Earth a little longer than a day to catch up with it. Hence the 25 minutes.

You can see this without a tide table. On average, the moon rises about 50 minutes later each day, because in the time the Earth takes to turn once, the moon has moved on along its orbit. The tides keep the same schedule as the moon. Two high tides share that 24 hours and 50 minutes, so each comes about 12 hours and 25 minutes after the last.

## When the sun joins in

The sun raises tides too, about half as strong. When sun and moon line up, at new and full moon, their pulls add up into higher high tides, called spring tides. When they pull at right angles, the tides are gentler: neap tides.

Spring tides have nothing to do with the season. They come twice a month, all year round, and the name is about the water springing up. In many places the biggest tides arrive a day or two after the new or full moon, because the oceans take time to respond. The moon's orbit is also slightly oval, so when a spring tide falls near its closest approach, the tide is higher still.

## Why real coasts are messier

The two neat bulges are an idealisation. The Earth spins too fast, and the continents are in the way, for the oceans to simply follow the moon around. Instead, the tide travels as enormous, slow waves that slosh around each ocean basin, circling points where the water barely rises or falls at all. So the shape of a coast matters as much as the moon above it:

- In some enclosed seas, the tide rises and falls by only a few tens of centimetres.
- In some long, funnel-shaped bays, the water can rise by more than 15 metres.
- Some coasts get only one high tide a day, and others get two of quite different heights.

That last one comes from the moon's tilted orbit. For part of each month it sits north of the equator and for part of it south, which makes the two bulges lopsided for any given coast.

## What the tides are doing to the moon

This is where tides teach us the most. The Earth spins faster than the moon goes round it, so the turning planet drags its tidal bulges slightly ahead of the moon. Friction between moving water and the sea floor slowly drains energy from the Earth's spin. Meanwhile, the bulge that runs ahead pulls the moon gently forwards along its orbit, which lifts it a little higher.

Two things follow:

1. **Our days are getting longer**, by a couple of thousandths of a second each century. Over hundreds of millions of years that adds up: growth bands in fossil corals suggest that a year once held around 400 shorter days.
2. **The moon is drifting away**, by about 3.8 centimetres a year, roughly as fast as your fingernails grow. We know because reflectors left on its surface bounce back laser pulses fired from Earth, and the echo takes a tiny bit longer each year.

The same process has already run its course on the moon. The Earth raises tides in the moon's solid rock, and long ago they slowed its spin until it turned exactly once for each trip around us. That is why we only ever see one face.

## Reading a tide table

The best time to explore a rocky shore is around low water at spring tides, when the sea pulls back furthest. A tide table gives the times and heights of each high and low water. Sailors use a simple rule of thumb, the rule of twelfths, for what happens in between. Over the roughly six hours from low to high tide, the water rises by:

1. One twelfth of the total in the first hour
2. Two twelfths in the second
3. Three twelfths in the third
4. Three twelfths in the fourth
5. Two twelfths in the fifth
6. One twelfth in the sixth

So half of the whole rise happens in the middle two hours. That is when the sea seems to race across flat sand, and when walkers get cut off. The same pattern runs in reverse as the tide goes out.

${figure(12, `A quiet beach with dark rocks, and low islands on the horizon. ${credit(12)}`)}

> Every high tide is a small reminder that we live on a planet held in a dance.
`)
    },
    {
        slug: 'writing-every-day-for-a-year', title: 'Writing every day for a year: what changed', author: 'anjali', tags: ['writing'], image: 4,
        excerpt: 'Three hundred and sixty-five mornings, some good pages and a lot of bad ones. What I learned from not skipping.',
        body: md(`
Last January I promised myself I would write every day for a year. Not well, not much: just every day. Here is what happened.

I kept two rules from the start: write every morning, and never tear out a page. To keep myself honest I pinned a paper calendar above my desk and drew a line through each day once I had written something. By the end of the year it was a grid of crossings-out, and I was more attached to it than I expected.

## The first month was easy

Novelty carries you. I wrote long, excited entries and felt very pleased with myself.

Most of those January pages are about writing itself: how it felt to have started, what I hoped the year would bring, how I would finally become the kind of person who writes. Reading them now is a little embarrassing. They are also completely sincere, and I am glad I did not tear them out.

## The second month was not

By February the novelty had gone and the habit had not yet arrived. Some days I wrote a single sentence and called it done. That turned out to be the most important rule I made: a sentence counts.

It sounds like cheating. It is not. On the worst mornings, the choice was never between a sentence and a good page. It was between a sentence and nothing, and nothing is how a streak ends. One sentence kept the line on the calendar unbroken, and the next morning I could try again with the year still intact.

## Running out of things to say

By March I had used up everything I thought I had to say. I would sit down with the notebook open and find nothing there: no opinions left, no memories I had not already turned over.

What saved me was writing about what was in front of me. The fish seller's bicycle horn at half past six. The way the neighbour's radio came on mid-sentence. The tree at the end of our lane, which dropped its leaves and then, almost overnight, covered its bare branches in pink.

${figure(25, `Pink blossom on bare branches against a pale sky, much like the tree at the end of the lane. ${credit(25)}`)}

I wrote about that tree for nine mornings in a row. By the end I had noticed things I had walked past for years: that the flowers did not open all at once but in a slow wave over a week, that the fallen petals turned brown on the road within a day, that the same pair of birds came to the same branch every afternoon. Describing something exactly turned out to be much harder than having opinions about it, and much better practice.

## The middle of the year

Somewhere around May the habit finally arrived. Writing stopped being a thing I decided to do each morning and became a thing that simply happened, like putting the kettle on.

The danger then was not stopping but going flat. My pages started to sound alike. So I began setting myself small exercises:

- Write a scene using only dialogue.
- Describe a room without a single adjective.
- Write a scene that takes exactly one minute to happen.
- Write the same paragraph three times, each shorter than the last.

Most of the results were bad. A few were the best things I wrote all year, and almost all of them taught me something about how sentences work.

### The hard days

There were mornings when the year nearly broke. In July I had a fever for most of a week, and wrote one sentence a day lying down, in handwriting I could barely read afterwards. In September we travelled for a cousin's wedding, and I wrote on the steps of my aunt's house before anyone else was up, with the notebook on my knee. Nothing I wrote on those mornings was worth keeping. Every one of them still got its line on the calendar.

## What changed

- I stopped waiting to feel like writing. The feeling usually showed up a few lines in.
- My first drafts got worse, because I stopped polishing as I went, and my finished pieces got better.
- I learned what time of day my head is clearest. For me it is before anyone else is awake.

That last one took months to find. I began the year writing after breakfast, and each month I moved it a little earlier. By October I was getting up before the house did. That hour has no messages in it and no one who needs me, and the sentences come more easily when nothing else is asking for attention.

## What did not change

- I still dislike most of what I write on the day I write it.
- Writing every day did not give me more time. It cost me the half hour I used to spend reading the news in bed, and I do not miss it.
- It never became effortless. It became familiar, which is not the same thing.

## Reading it back

On the last day of December I read the whole year from the beginning. Most of it is not worth showing anyone. But scattered through the stack of notebooks are a few dozen pages I am proud of, and two essays that started as a single sentence on a bad morning in February.

What surprised me most was how little the good pages had to do with how I felt when I wrote them. Some of the best came on mornings I had marked in the margin as tired or flat. Some of the worst came on days I had sat down feeling sure I had something to say. I have stopped trusting that feeling in either direction, and simply turn up.

I did not write a book. I wrote a year, and I am keeping going.
`)
    },
    {
        slug: 'building-a-reading-lamp-part-3', title: 'Building a reading lamp, part 3: the finished lamp', author: 'leo', tags: ['engineering', 'projects', 'hash-series-reading-lamp'], image: 24,
        excerpt: 'Oil on the wood, a dimmer on the side and a warm light that is just right for an evening with a book.',
        body: md(`
The last part of the build: finishing the wood, fitting the shade and living with the lamp for a few weeks.

## Finishing

I sanded the oak to 240 grit and gave it three thin coats of hard wax oil, a day apart. Oil soaks in rather than sitting on top, so the grain stays warm to the touch.

### Sanding

I worked up through 120, 180 and 240 grit, always with the grain, and wiped the dust off between grits. Skipping a grit saves ten minutes and leaves scratches that only show once the oil goes on. Last of all I softened every edge with a few light strokes. Sharp oak edges dent easily, and a slightly rounded edge holds the finish better.

### Oiling

Each coat went on thin with a lint-free cloth, worked into the grain, and a few minutes later I wiped off whatever had not soaked in. Hard wax oil wants to be thin: a thick coat stays tacky for days and never looks as good. The first coat changed the oak the most, deepening the colour and bringing up the grain. The second and third built a soft sheen.

### A warning about the rags

Rags soaked in oil finishes can warm up as the oil cures, and a bundled pile can get hot enough to catch fire on its own. I lay mine out flat outside to dry completely before throwing them away.

## Fitting the shade

The shade is the small metal one saved from a broken desk lamp, painted matt white inside to bounce the light down and left dark outside so it does not glow. The aluminium plate with the LED sits inside it, and the shade hangs from a small bracket at the end of the arm on a single brass bolt, tight enough to stay put and loose enough to tilt.

Getting the angle right took an evening in the armchair with a book. The right position is the one where, sitting normally, the lower edge of the shade just hides the LED from your eyes, and the pool of light covers both pages of an open book.

## A knob to match

The dimmer came with a small plastic knob that looked wrong against the oak, so I made a replacement from a short piece of oak dowel, drilled to a tight push fit on the shaft and oiled with everything else. It is the part of the lamp my hand touches most, and it is nice that it is wood.

## Living with it

The dimmer turned out to be the best decision of the whole project. At full brightness the lamp lights a whole page evenly. Turned down, it is a soft glow for the last chapter before sleep.

A few weeks in, other things stand out. The warm light really does change the evening: the room stays dim and calm, and only the page is bright. There is no flicker, even at the very bottom of the dimmer's range, which was the thing I worried about most. And the oak has already begun to deepen in colour, as oak does in daylight.

Most evenings now go the same way: lamp on at full while I find my place, turned down a little as the room gets darker, and down to a glow for the last few pages. It sounds like a small thing, but I read more than I did before, and I think the lamp is part of the reason.

People who visit notice the lamp, which is nice. Nobody has spotted the cable channel, which is nicer.

## What I would change

- A heavier base. It is stable, but a little more weight would make it feel more solid.
- A longer cable. Measure where your sockets actually are.
- A roomier pocket for the driver. It fits, but only just, and getting the cover to close over it took two attempts.
- A trial fit of the shade before oiling. I had to adjust the bracket afterwards, and re-oil the end of the arm.

## Time and effort

Roughly two weekends of woodwork, an evening of wiring and testing, and most of a week letting the oil cure. If you have built something from wood before, it is a good next project. If you have not, it is a gentle first one, as long as someone qualified looks after the mains side.

---

That's the series. Thanks for following along.
`)
    },
    {
        slug: 'building-a-reading-lamp-part-2', title: 'Building a reading lamp, part 2: wiring and light', author: 'leo', tags: ['engineering', 'projects', 'hash-series-reading-lamp'], image: 56,
        excerpt: 'Choosing a warm LED, fitting a dimmer and keeping the wiring tidy inside a narrow wooden arm.',
        body: md(`
With the frame glued up, this part is about light: which LED, how to dim it and how to hide the wires.

## Choosing the light

For reading, colour temperature matters more than brightness. I chose a 2700 K LED, the warm white of an old bulb, with a high colour rendering index so pages look like paper and not like a screen.

### Colour temperature

The number in kelvin describes how warm or cool a white light looks. The lower the number, the warmer and more yellow the light. Around 4000 K is a neutral white, and from about 5000 K upwards it starts to look bluish. In the evening I want a lamp to feel like the end of the day, not like an office, so 2700 K it was.

### Colour rendering

The colour rendering index, or CRI, measures how faithfully a light shows colours, on a scale up to 100. Many cheap LEDs sit around 80, and under them paper looks slightly grey and skin looks flat. I looked for a module rated 90 or more. Side by side the difference is easy to see: the pages of an old paperback look cream instead of dull.

### Brightness

I aimed for about 400 lumens, roughly what an old 40 W bulb gave. That is not much for a room, but this lamp is not lighting a room. With the shade pointing it, nearly all of it lands on the page.

## Keeping it cool

LEDs are efficient, but they still make heat, and heat shortens their life. Wood is a poor conductor, so the module must not be screwed straight onto the oak. Mine is mounted on the small aluminium plate from the parts list, which will sit inside the shade with a gap all round for air. After an hour at full brightness on the bench, the plate was warm, not hot, which is how it should be.

## Dimming

A small rotary dimmer sits in the side of the base. LEDs need a dimmer made for them, or they flicker at low settings.

Mine sits on the low-voltage side, between the driver and the LED module. That way the mains side stops at the driver, and the only cable in the arm is a thin two-core low-voltage one. This kind of dimmer switches the LED on and off very quickly and varies how long it stays on in each cycle. A good one does it fast enough that you never notice; a cheap one can flicker on camera or at the bottom of its range. It only works if the dimmer, the driver and the module all expect the same voltage, so check that before you buy. My dimmer also clicks off at the end of its travel, so it doubles as the switch.

<div class="kg-card kg-callout-card kg-callout-card-red"><div class="kg-callout-emoji">⚡</div><div class="kg-callout-text">If any of your lamp runs on mains power, have the wiring checked by someone qualified before you plug it in.</div></div>

## Inside the base

The driver lives in the pocket routed into the underside of the base, closed by a thin oak cover held with four brass screws, so I can get back in without breaking anything. I drilled a row of small holes in the cover and glued on four felt feet, which lift the base just enough for warm air to escape.

The mains lead, a 1.5 m length that seemed plenty on the bench, comes in through the strain relief, so a tug on the cable pulls on the base and not on the connections. I am not going to describe the mains side: I followed the driver maker's instructions, kept it as short as possible, and had it checked, as the warning above says.

## Hiding the wires

Before gluing the arm into the base, I routed a 6 mm channel down the back of it. The cable sits in the channel, and a thin strip of oak covers it. From the front you would never know it was there.

### Matching the strip

The cable is about 4 mm across, and the channel is cut deep enough for the cable with the strip on top, so nothing presses on it. I cut the cover strip from the edge of the same board as the arm, so the grain and colour match. Planed to a snug fit, glued in and sanded flush, it almost disappears. Once the oil goes on, you have to know where to look.

### Test before you glue

Once the strip is glued in, the cable is there for good. So before gluing, I ran the LED and the dimmer from a low-voltage bench supply for an evening, turning the knob up and down far more often than anyone needs to. I also left some slack at both ends, and drilled the hole through the tenon into the base pocket wide enough to feed the cable through without forcing it.

Next time: finishing the oak, fitting the shade and living with the lamp.
`)
    },
    {
        slug: 'building-a-reading-lamp-part-1', title: 'Building a reading lamp, part 1: the plan', author: 'leo', tags: ['engineering', 'projects', 'hash-series-reading-lamp'], image: 252,
        excerpt: 'Why I wanted to make a lamp instead of buying one, and the sketches, wood and parts it started with.',
        body: md(`
Every lamp I tried for reading was either too bright, too blue or too ugly. So I decided to make one. This is the first of three posts on how it went.

## Why make one at all

I read most evenings in the same armchair, and for years I lit it with whatever lamp was nearest. The good-looking ones gave a dim, scattered glow. The bright ones lit the whole room and shone straight into my eyes. Most had a cold, bluish light that made paper look grey.

A reading lamp has a simple job: put a pool of warm, even light on the page and keep it out of your eyes. That seemed like something I could make, and I had a pile of wood waiting for a reason.

## What I wanted

- Warm light that falls on the page, not in my eyes
- A dimmer, for late evenings
- Something made of wood that I would be happy to look at

## The plan

I sketched a simple shape: a heavy base, one angled arm and a small shade. Oak for the wood, because I had offcuts from an old table. A single LED module for the light.

The first sketches were more ambitious: two jointed arms, a spring, a counterweight on a rod. Every extra joint was another place to wobble and another awkward path for the cable, so I kept crossing things out until one fixed arm was left. A reading chair does not move, so the lamp does not need to either.

### From sketch to cardboard

Drawings lie about size, so before cutting anything I made a mock-up from cardboard and tape, with a torch taped where the shade would go. I sat in the armchair with a book and moved it about until the light landed where I wanted it. The answer was an arm 40 cm long, leaning about 30 degrees from upright, which puts the shade roughly 35 cm above the table and about 20 cm out from the base.

The mock-up taught me the most important thing about a reading lamp: when you are sitting down, the shade has to hide the light itself. If you can see the LED, the lamp is in the wrong place.

### A heavy base

A long arm leaning out to one side wants to tip the lamp over. The answer is weight, low down. I planned a base of two layers of oak glued together, with a pocket underneath for the electronics, and a short angled tenon on the arm that glues into a mortise in the top. Two layers felt like plenty at the time. Part 3 has more to say about that.

## Why oak

The offcuts were the first reason, but oak earns its place. It is hard and stable, it takes an oil finish beautifully, and in a base its weight is an advantage. Its open grain looks good even in small pieces.

One warning if you work with oak: it is full of tannins, which react with plain steel and leave black stains, especially where the wood gets damp. I used brass screws throughout.

## Parts list

1. Oak offcuts, enough for a base and a 40 cm arm
2. A warm white LED module and its driver
3. A rotary dimmer made for LEDs
4. Cable, a plug and a strain relief
5. A small aluminium plate to carry the heat away from the LED
6. A small metal shade, about 12 cm across, saved from a broken desk lamp
7. Brass screws, wood glue and hard wax oil

The driver is a sealed, ready-made unit: mains goes in, low voltage comes out. Choosing one like that was the most important electrical decision in the whole project, and part 2 explains why.

## Tools

Nothing special:

- A saw and a hand plane
- A router with a 6 mm bit, for a channel to hide the cable
- A drill, with a bit large enough for the dimmer shaft
- Clamps, a chisel for the mortise, and sandpaper from 120 up to 240 grit

## A word on safety

The lamp plugs into the wall, so part of it runs on mains power. I am happy with wood and low-voltage electronics, but I am not an electrician, so I planned from the start to keep the mains part as small as possible and to have it checked before the lamp was ever switched on.

Next time: the wiring, and choosing the right light.
`)
    },
    {
        slug: 'drawing-diagrams-with-mermaid', title: 'Drawing diagrams in a post with Mermaid', author: 'daniel', tags: ['engineering', 'tutorials'], image: 36,
        excerpt: 'Write a few lines of text, get a clean diagram that follows light and dark mode. No image editor required.',
        body: md(`
Diagrams explain things words struggle with: a sequence, a flow, how parts connect. But making them as images is slow, and they never match your theme. Mermaid lets you write them as text instead.

A diagram written as text is easy to change: fixing a label is a one-line edit, not a trip back to a drawing app and a fresh upload. It stays sharp at any size, and its source lives inside the post, with no separate image file to keep track of. And because the theme draws it, it always looks like it belongs on the page.

## How it works in Nova

Add a code card, set its language to \`mermaid\` and write your diagram. Nova draws it in the theme's fonts and colours, and redraws it when the reader switches between light and dark.

1. In the editor, add a code card from the card menu.
2. Type \`mermaid\` into the card's language box.
3. Write the diagram, starting with its type, such as \`flowchart LR\` or \`sequenceDiagram\`.
4. Preview the post. The editor shows your diagram as plain text; the drawing appears on the page itself.

Here is a small sequence diagram, showing what happens when a post goes out:

\`\`\`mermaid
sequenceDiagram
    participant Reader
    participant Site
    participant Author
    Author->>Site: Publish a post
    Site-->>Reader: Send a notification
    Reader->>Site: Open the post
\`\`\`

Each participant gets a line running down the page, and messages are drawn between them in order, from top to bottom. A solid arrow, \`->>\`, is a message. A dashed one, \`-->>\`, is usually a reply, or something that happens in response.

### What Nova handles for you

Mermaid is a large script, so it is only loaded on pages that actually have a diagram. On a phone, a wide diagram keeps a readable size and scrolls sideways instead of shrinking until the labels are unreadable. And if you already have a diagram in an HTML card, wrapped in \`<div class="mermaid">\`, Nova draws that too.

## Your first flowchart

Flowcharts are the type I reach for most. This is the source of a tiny one, about deciding when a draft is ready:

\`\`\`text
flowchart LR
    A[Draft] --> B{Ready?}
    B -->|Yes| C[Publish]
    B -->|No| D[Edit again]
    D --> B
\`\`\`

And this is what Nova makes of it:

\`\`\`mermaid
flowchart LR
    A[Draft] --> B{Ready?}
    B -->|Yes| C[Publish]
    B -->|No| D[Edit again]
    D --> B
\`\`\`

### Shapes and arrows

The first line names the type and the direction: \`LR\` for left to right, \`TD\` for top down. Each box gets a short ID, like \`A\`, and a label. The brackets around the label set the shape: square brackets for a box, curly braces for a diamond and round brackets for rounded corners. An arrow is \`-->\`, and text between two bars, like \`|Yes|\`, labels it.

Once a box has been defined, you can refer to it by its ID alone, which is how \`D --> B\` loops back to the question without drawing a second diamond. For a weaker link, \`-.->\` draws a dotted arrow, and \`==>\` draws a thick one for the main path. To group related boxes, wrap them in a \`subgraph\` with a title, closed by a line that says \`end\`.

## A few diagram types worth knowing

- **Flowcharts** for decisions and processes
- **Sequence diagrams** for who talks to whom, in order
- **State diagrams** for things that move between a few fixed states
- **Pie charts** for simple shares of a whole

A pie chart takes a title and a list of labels with values. Mermaid works out the percentages:

\`\`\`mermaid
pie title Where the time goes
    "Writing" : 50
    "Editing" : 35
    "Choosing a title" : 15
\`\`\`

Keep pies to three to five slices. Beyond that, the small ones turn into slivers nobody can compare, and a simple list does the job better.

A state diagram suits anything with a life cycle, such as a post moving from draft to published. The starred brackets mark where it begins, and the text after each colon labels the change. Each line is one possible move, so the diagram doubles as a list of everything a post can go through:

\`\`\`mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Scheduled: Pick a time
    Draft --> Published: Publish now
    Scheduled --> Published: Time arrives
    Published --> Draft: Unpublish
\`\`\`

## Tips for diagrams that read well

- Keep it small. Around seven boxes is plenty; if it needs more, it probably wants to be two diagrams.
- Keep labels short. A diagram is not the place for sentences.
- Choose the direction for the page. A post's column is narrow, so long chains read better top down.
- Put labels with punctuation in double quotes, like \`A["Draft (private)"]\`, so brackets inside them do not confuse Mermaid.
- Never call a box \`end\` in lowercase. It is a reserved word in flowcharts and breaks the diagram. \`End\` or \`Finish\` works fine.
- Start a line with \`%%\` to leave yourself a note. Mermaid ignores it.
- Say what the diagram shows in a sentence just before it, so the point reaches every reader, including people using a screen reader.

One more for Nova in particular. If you colour boxes yourself with \`style\` or \`classDef\`, set a text colour as well as the fill. Without one, Nova keeps that diagram in its light colours when the reader switches to dark mode, so your text stays readable on your chosen fill.

Diagrams are drawn by the theme in the reader's browser, so anywhere the theme does not run, such as an email newsletter or a feed reader, shows the diagram's source instead. If a post goes out by email, that sentence before the diagram matters twice over.

## When something goes wrong

If a diagram has a mistake in it, Nova shows its source instead of a blank space, so you can see what to fix. Most mistakes are small: a missing arrow, an unclosed bracket, a stray reserved word. Read down from the first line, because the first broken line is usually the culprit. For a big diagram, I write a few lines at a time and preview as I go, so a mistake never has far to hide.
`)
    },
    {
        slug: 'seven-days-of-fog', title: 'Seven days of fog', author: 'tomas', tags: ['photography'], image: 11,
        excerpt: 'A week when the world shrank to fifty metres, and every photograph became a study in grey.',
        body: md(`
I had planned a week of landscapes. The fog had other plans. It came in on the first evening and did not leave.

I was staying in a small cottage above a bay, chosen for its view: a curve of beach, a few moored boats, a line of hills on the far shore. For seven days I saw almost none of it. Most mornings the world ended about fifty metres from the door.

At first I was frustrated. Then I started to see what fog does: it removes everything you do not need. A tree becomes a shape. A boat becomes a line. The far shore disappears and the near one becomes the whole picture.

## How the week went

### The first two days

I waited. I checked the forecast every hour, read on the sofa and told myself it would burn off by lunch. It did not. On the second afternoon I went out anyway, mostly from boredom, and came back with three frames I liked: a fence post, a gate and a single gull on a rock, each one floating in grey.

### The middle of the week

By the third day I had stopped waiting and started walking. Fog changes how far you go. With no view to aim for, I walked slowly and looked at what was close: wet grass, rope coiled on the slipway, the hull of an upturned dinghy. I took more pictures in those two days than I usually take in a fortnight.

Fog changes how a place sounds, too. Voices from the beach carried strangely, a barking dog seemed to be everywhere at once, and the only steady sound was the sea, which I could hear long before I could see it.

### The last days

On the fifth afternoon the fog lifted for an hour, not into sunshine but into low cloud, and the hills behind the cottage came back in layers. Then it closed in again, and I was almost relieved.

${figure(67, `The hour on the fifth afternoon when the fog rose into low cloud and the hills came back, one dark band of forest behind another. ${credit(67)}`)}

## Shooting in fog

- Expose a little brighter than the camera suggests, or the grey turns muddy.
- Look for one strong subject close to you. Everything further away fades.
- Go out early. Fog is thickest at dawn and thins as the sun climbs.
- Try shooting towards the light. When the sun is behind the fog, the whole scene glows. With the sun behind you, the same fog looks flat.
- Keep a cloth in your pocket. Fine droplets settle on the front of the lens and soften everything, and not in a good way.
- Shoot raw if you can. The histogram sits squeezed in the middle, and you will want room to add contrast later.

### What to point the camera at

The subjects that worked best were simple and dark: fence posts, a gate, a lone tree, a moored boat, a person in a dark coat walking away along the beach. Anything pale disappears into the fog. Anything busy turns into a smudge. I also learned to look for lines that lead into the grey, like a path, a jetty or a row of posts, because they give the eye somewhere to go.

### Looking after the camera

Fog is water, and a week of it gets everywhere. Before going back indoors I sealed the camera in a plastic bag, then left it there for an hour, so that condensation formed on the bag rather than inside the lens. Everything dried overnight at room temperature: a radiator is no place for a camera.

### Thinking in black and white

Fog drains most of the colour from a scene anyway, so I shot the week with black and white in mind. Sometimes a little colour survives, a red buoy or a yellow coat, and then it is the brightest thing in the frame. But most of the time the pictures were already grey, and the only question was which greys.

## What fog teaches

Layers, first of all. In clear air a near hill and a far one look much the same. In fog, every step back is a step paler, so a row of trees becomes a scale from almost black to almost white. Painters have used that fading for centuries to show depth. Fog does it for you, so strongly that you cannot miss it.

Patience, too. My best frame of the week came on the sixth morning, after I had stood by the same gate for twenty minutes, waiting for the fog to thin just enough to show a second fence behind the first.

And restraint. With so little in front of the lens, every element has to earn its place. I took plenty of frames that week, but the ones I kept are the simplest: one shape, one tone, a lot of quiet.

By the last day I was hoping it would stay.
`)
    },
    {
        slug: 'getting-started-with-container-queries', title: 'Getting started with CSS container queries', author: 'daniel', tags: ['engineering', 'tutorials'], image: 9,
        excerpt: 'Media queries ask how big the screen is. Container queries ask how big the box is, which is usually what you meant.',
        body: md(`
For years, responsive design meant media queries: change the layout when the screen gets narrow. But a card in a sidebar and the same card in a wide grid live on the same screen, at very different sizes. Container queries fix that.

Instead of asking how wide the viewport is, a component asks how wide its container is. In this post we will build a card that rearranges itself to fit whatever slot it lands in, then go through the details that tripped me up the first time.

## The problem with media queries

Picture a card with an image and a little text. In a narrow space, the image should sit on top. With more room, it should sit beside the text. With a media query, you might say: when the screen is wider than 800 pixels, put the image beside the text.

That works until the card turns up somewhere else. On a wide screen, the same card might sit in a three-column grid, where each one is only 300 pixels wide, or in a narrow sidebar. The screen is wide, so the media query fires, and the card squeezes its text into a sliver. The usual fix is a pile of extra classes, like \`.card-in-sidebar\`, one for every place the card can appear. Container queries let the card work it out for itself.

## Declare a container

Start with some ordinary markup: a list of cards, with each card inside a list item.

\`\`\`html
<ul class="card-list">
    <li class="card-slot">
        <article class="card">
            <img src="lighthouse.jpg" alt="A lighthouse on a rocky point">
            <div class="card-body">
                <h3>Lighthouses at the edge of the map</h3>
                <p>Notes from a week along the coast.</p>
            </div>
        </article>
    </li>
</ul>
\`\`\`

Then tell the browser which element to measure. Here it is each list item, so every card gets its own container:

\`\`\`css
.card-slot {
    container-type: inline-size;
}
\`\`\`

For size queries, \`container-type\` has three values to know:

- \`inline-size\` lets descendants query the element's width, or strictly its size in the inline direction. This is what you want almost every time.
- \`size\` lets them query both width and height. The element then stops taking its height from its content, so you must give it a height yourself or it collapses to nothing.
- \`normal\` is the default: the element is not a container for size queries.

## Query it

Now write the card's default layout, and a rule for when its container has room:

\`\`\`css
.card {
    display: grid;
    gap: 12px;
}

.card img {
    width: 100%;
    height: auto;
}

@container (min-width: 480px) {
    .card {
        grid-template-columns: 160px 1fr;
    }
}
\`\`\`

Now each card lays itself out according to the space it actually has, wherever you put it. An \`@container\` rule without a name checks the nearest ancestor that is a container, which here is the card's own list item. Put the list in a three-column grid and every card stacks. Put the same list in one wide column and every card sits side by side. The markup never changes.

Container queries also accept the newer range syntax, which I find easier to read. \`(min-width: 480px)\` can be written \`(width >= 480px)\`, and you can test a band in one go:

\`\`\`css
@container (400px <= width < 700px) {
    .card img {
        aspect-ratio: 1;
        object-fit: cover;
    }
}
\`\`\`

Conditions can also be combined with \`and\`, \`or\` and \`not\`, just as in media queries.

### Picking breakpoints

With media queries, breakpoints tend to drift towards popular screen sizes. With container queries that habit makes even less sense, because the component has no idea what device it is on. I pick them by watching the component instead. Put the card in a slot you can resize, start narrow, widen it slowly, and note the width where the layout starts to look cramped or stretched. That width is the breakpoint. My card only looked right side by side once there was room for a 160 pixel image and around 40 characters of text, which landed close to 480 pixels.

## Name your containers

Containers nest. A card slot might sit inside a sidebar that is itself a container. An unnamed query always matches the nearest one, which is usually right. When you want a particular ancestor instead, give it a name and use that name in the query:

\`\`\`css
.sidebar {
    container-type: inline-size;
    container-name: sidebar;
}

@container sidebar (width < 300px) {
    .card img {
        display: none;
    }
}
\`\`\`

The query skips past the nearer card slot and measures the sidebar. Most of the time I write both properties at once with the \`container\` shorthand: the name first, then a slash, then the type.

\`\`\`css
.sidebar {
    container: sidebar / inline-size;
}
\`\`\`

An element can carry more than one name, separated by spaces, if different queries need to find it in different ways.

I now name even the nearest container when a component depends on it, such as \`container: card / inline-size\` on the slot and \`@container card\` in the query. If someone later adds another container in between, the query still measures the element it was written for.

## Container query units

Container queries come with their own units, measured against the container rather than the viewport:

- \`cqw\` and \`cqh\` are 1% of the container's width and height.
- \`cqi\` and \`cqb\` are 1% of its inline and block size.
- \`cqmin\` and \`cqmax\` are the smaller and the larger of those two.

\`cqi\` is the one I use most, for type and spacing that grow with the component instead of the screen. Wrapping it in \`clamp()\` keeps it from getting silly at either extreme:

\`\`\`css
.card h3 {
    font-size: clamp(1.1rem, 4cqi, 1.6rem);
}

.card-body {
    padding: clamp(12px, 4cqi, 24px);
}
\`\`\`

These resolve against the nearest suitable container, here the card slot. If there is none at all, they fall back to the size of the viewport.

## Seeing it all together

Here is how that one card behaves on a page 1,200 pixels wide, with no change to its markup:

- In a three-column grid, each slot is under 400 pixels wide, so the card stacks, and its heading sits at the small end of the \`clamp()\`.
- In a two-column grid, each slot is nearer 600 pixels, so the image moves beside the text, the band rule crops it square, and the heading grows.
- In a 280 pixel sidebar, the card stacks again, and the named sidebar query hides the image altogether.

On a phone, every slot is narrow, so every card stacks. Not one of those rules mentions the screen.

## Things that tripped me up

### A container cannot query itself

An \`@container\` rule never measures the element it is styling; it measures that element's container. So you cannot make \`.card\` a container and then rearrange \`.card\` itself based on its own width. The query would look past it to the next container up. Container units behave the same way: \`cqi\` used on the container itself resolves against its ancestor. That is why the example uses a separate slot element as the container, with the card inside it doing the responding.

### Containers stop sizing to their content

With \`inline-size\` containment, an element's width can no longer depend on what is inside it. That rule prevents a loop: content changes the width, the width changes the query, and the query changes the content. In ordinary block layout you never notice, because a block simply fills the width it is given. But an element that normally shrinks to fit its content can collapse to nothing once it becomes a container: a flex item with no set width, say, or a grid item in a column sized by its content.

<div class="kg-card kg-callout-card kg-callout-card-blue"><div class="kg-callout-emoji">💡</div><div class="kg-callout-text">If a container suddenly shrinks to nothing, check whether it was sizing itself from its content. Give it a width, let it grow with <code>flex: 1</code>, or put it in a <code>1fr</code> grid column.</div></div>

## Supporting older browsers

Every major browser engine has supported size container queries since early 2023, so most readers will get the full layout. For the rest, three habits keep things usable:

1. Write the narrow layout as the default, outside any query. A browser that does not understand \`@container\` skips those rules and keeps the stacked card, which works at any width.
2. Put a plain value before any value that uses container units. A browser that does not know \`cqi\` drops that declaration and keeps the one before it.
3. When the narrow layout is not enough, use \`@supports\` to give older browsers a screen-based layout, much like the one you had before.

\`\`\`css
.card h3 {
    font-size: 1.25rem;
    font-size: clamp(1.1rem, 4cqi, 1.6rem);
}

@supports not (container-type: inline-size) {
    @media (min-width: 900px) {
        .card {
            grid-template-columns: 160px 1fr;
        }
    }
}
\`\`\`

## When to reach for them

Use media queries for the page's overall layout, and container queries for components that get reused in different places. Most modern browsers support both.

Media queries are still the right tool for the page grid, for deciding when the navigation collapses into a menu button, and for anything about the device or the reader, like \`prefers-reduced-motion\` or \`prefers-color-scheme\`. Container queries are for the pieces inside: cards, author boxes, sign-up forms, anything that turns up in more than one place. A good test is to ask whether the component cares how big the screen is, or only how much room it has been given. It is nearly always the second. You do not have to pick one or the other, either: most layouts I build now use a handful of media queries for the page and container queries everywhere inside it.
`)
    },
    {
        slug: 'lighthouses-at-the-edge-of-the-map', title: 'Lighthouses at the edge of the map', author: 'tomas', tags: ['travel', 'photography'], image: 58,
        excerpt: 'Built to be seen and then left alone, lighthouses make the best subjects on a grey afternoon.',
        body: md(`
Most lighthouses no longer need keepers. The lights are automatic now, and many of the towers stand empty, doing their one job without anybody watching.

I have spent the last few summers visiting them, usually at the end of a long road with nothing after it but the sea. Each one is different: some short and fat, some tall and striped, some barely more than a lamp on a post.

## Why they make good pictures

A lighthouse is a single clear subject against a simple background. It looks right in any weather, and better in bad weather. And there is always a story: a shipwreck that made it necessary, a family who lived in it, a storm it outlasted.

${figure(14, `Rocks below the tower. ${credit(14)}`)}

## Getting there

The roads to lighthouses get narrower as they go, and the last stretch is often a track or a footpath. These are the things I check before setting off:

- **Tides.** Some lights stand on rocks or islands you can only walk to at low water. Know when the tide turns, and leave far more time than you need to get back.
- **Access.** Many towers sit on private or protected land, and only a few open their doors. The grounds are often open even when the tower is not.
- **Wind.** Headlands are exposed by nature. A breeze in town can be a gale at the point, so bring a warm layer and keep a hand on the tripod.
- **Daylight.** The best light often comes late, and the walk back in the dark is longer than the walk out. A small torch weighs nothing.

## How I photograph them

### Give it room

My first lighthouse pictures were all tower: tight, centred and dull. Now I step back until the tower is small, and let the sea, the sky and the rocks do the talking. A small white tower in a big grey frame says more about the edge of the map than any close-up.

It helps to walk all the way round before taking a single picture. From one side a tower stands against open sea; from another it has a cottage at its feet or a line of cliffs behind it. The best angle is rarely the one nearest the car park.

### Use the grey afternoons

Sunshine is overrated here. Cloud spreads the light evenly, so a white tower keeps its detail instead of burning out, and a heavy sky makes it stand out even more. Rough water helps as well: waves breaking on the rocks show what the tower is there for.

${figure(51, `Waves breaking on the beach below one of the lights. Grey days suit black and white. ${credit(51)}`, 'wide', 1800, 1200)}

When colour adds nothing, I convert to black and white later. The tower, the surf and the clouds are all about tone anyway, and a grey afternoon has a hundred greys in it.

### Wait for the lamp

Most lights switch themselves on at dusk. The twenty minutes after sunset, when the sky turns deep blue and the lamp is the brightest thing for miles, are my favourite of the whole day. Each light along a stretch of coast flashes in its own pattern, so that ships can tell one from another at night. Count the flashes before you set up and you will know when to open the shutter.

On a misty evening, an exposure of several seconds turns the sweeping beam into a soft fan of light across the sky. A tripod and the camera's self-timer are all you need, and a lens hood to keep the drizzle off the glass.

## Everything around the tower

The lighthouse is rarely the only thing worth photographing. There are keepers' cottages with thick walls and small windows, built for winters nobody wants to remember. Fog signals, storerooms, a walled garden where someone once tried to grow vegetables in the salt wind. Some towers have their old lamp on display nearby: rings of glass prisms, taller than a person, that once gathered the light of an oil lamp into a beam you could see far out at sea.

The walk out has its own pictures too. Piers, jetties, boathouses and the odd weathered sign all belong to the same story of people living close to the water.

${figure(68, `A long pier on the way out to one of the lights, with lamp posts and a weathervane on a small lattice tower. ${credit(68)}`)}

## Finding the stories

Finding the story is half the fun. There is usually a plaque by the door with the year the light was first lit. The nearest café often has old photographs on the wall, and someone behind the counter whose grandfather knew a keeper. Small local museums keep logbooks, letters and brass fittings from the old lamps.

One tower I visited stands where it does because of a single bad night. The plaque says it in two lines:

> Built after the loss of a fishing boat on the reef below, in a storm that hid the old light on the point. It has been lit every night since.

I write these stories down next to the pictures, because a photograph of a white tower is just a photograph until you know why it stands there.

## At the end of the road

Lighthouses were built to be seen, by people who would never stop to look at them. Ships passed, read the flashes and sailed on. Now that the keepers have gone, the towers are left alone more than ever, and that is exactly why I keep driving to the end of those long roads. Someone should be there, on a grey afternoon, to look back.
`)
    },
    {
        slug: 'mazhakkalathe-vayana', title: 'മഴക്കാലത്തെ വായന', author: 'anjali', tags: ['writing', 'malayalam'], image: 189,
        excerpt: 'മഴ പെയ്യുമ്പോൾ ഒരു പുസ്തകവുമായി ഇരിക്കുന്നതിന്റെ സുഖം.',
        body: md(`
മഴക്കാലം വരുമ്പോൾ എനിക്ക് ആദ്യം ഓർമ്മ വരുന്നത് പഴയ പുസ്തകങ്ങളുടെ മണമാണ്. ജനലിനപ്പുറം മഴ പെയ്തുകൊണ്ടിരിക്കും, അകത്ത് ഒരു കപ്പ് ചായയും പാതി വായിച്ച ഒരു നോവലും.

വേഗത്തിൽ വായിച്ചു തീർക്കാൻ ശ്രമിക്കാതെ, ഓരോ വാക്യവും പതുക്കെ ആസ്വദിക്കാൻ മഴ നമ്മെ പഠിപ്പിക്കുന്നു. പുറത്തേക്കിറങ്ങാൻ പറ്റാത്ത ദിവസങ്ങൾ വായനയ്ക്കുള്ള ദിവസങ്ങളായി മാറുന്നു.

## ഈ മഴക്കാലത്ത്

കുട്ടിക്കാലത്ത് വായിച്ച കഥകൾ വീണ്ടും വായിക്കാനാണ് എനിക്കിഷ്ടം. അന്ന് മനസ്സിലാകാതിരുന്ന പലതും ഇന്ന് പുതിയ അർത്ഥത്തോടെ തിരിച്ചുവരുന്നു.

ഈ മഴക്കാലത്ത് നിങ്ങൾ ഏത് പുസ്തകമാണ് വായിക്കുന്നത്?
`)
    },
    {
        slug: 'why-some-clouds-float', title: 'Why clouds float when they weigh so much', author: 'priya', tags: ['science'], image: 54,
        excerpt: 'A fair-weather cloud can weigh as much as a hundred elephants. So why does it not fall?',
        body: md(`
A small, fluffy cumulus cloud holds hundreds of tonnes of water. That sounds impossible for something that drifts so lightly across the sky. The answer is in how that water is spread out.

## Weighing a cloud

You can weigh a cloud with a little arithmetic. Picture a fair-weather cumulus, roughly a kilometre long, a kilometre wide and a kilometre tall. Inside it, each cubic metre holds about half a gram of liquid water, scattered through the air as droplets.

1. A cubic kilometre is a billion cubic metres.
2. At half a gram per cubic metre, that makes 500 million grams of water.
3. That is 500,000 kilograms, or 500 tonnes.
4. An adult elephant weighs around five tonnes, so the cloud carries about a hundred elephants' worth of water.

Real clouds vary a great deal, so this is a sense of scale, not a measurement. But even a small cloud is heavy.

Now the surprising part. That same cubic kilometre is full of air too, at around a kilogram per cubic metre: roughly a million tonnes of it. The water is about one part in two thousand. The real question is not why the air stays up, but why the water does not fall out of it.

## Tiny drops, slow falls

Cloud droplets are minute, typically about a fiftieth of a millimetre across, much thinner than a human hair. Something that small falls very slowly through air, around a centimetre a second, and the rising air that builds the cloud is moving upwards faster than that, often a metre or more each second. So the drops stay up.

### Why small things fall slowly

Anything falling through air soon settles at a steady speed, where the drag pushing up on it balances its weight. For a droplet, that speed depends strongly on size. Its weight depends on its volume, which grows with the cube of its width. The drag on something this small grows only roughly in step with its width. Put the two together and, for cloud-sized drops, the falling speed rises with the square of the width.

That square makes a big difference. Halve a droplet's width and it falls four times more slowly. Shrink it to a tenth and it falls about a hundred times more slowly. The smallest droplets drift so gently that the faintest stir of air carries them along.

## Where a cloud begins

Clouds form where air rises and cools. On a sunny morning the ground warms, and so does the air touching it. Warm air is lighter than the air around it, so it rises in invisible columns called thermals. As it climbs, the pressure around it drops, the air expands, and expanding air cools, by close to ten degrees for every kilometre.

All air carries some invisible water vapour. Cool it enough and the vapour condenses, but it needs something to condense onto: specks of dust, sea salt or smoke, far too small to see. Each speck gathers a coat of water and becomes a droplet. Billions of them together scatter sunlight in every direction, which is why the cloud looks white.

This also explains the flat bottoms of fair-weather clouds. The height at which rising air has cooled enough to condense is about the same across a whole stretch of country, so a sky full of cumulus often shares one level base, like boats on a calm sea.

From my window in Bengaluru, in the weeks before the monsoon, I can watch this happen most afternoons: a clear blue morning, small white tufts by lunchtime, and tall, bulging towers by four o'clock.

${figure(38, `White cumulus clouds against a deep teal sky. ${credit(38)}`)}

### Why clouds have edges

A cloud's crisp outline is a boundary between moist air and dry air. At the edges, the cloud mixes with the drier air around it, and the droplets there evaporate back into vapour. Inside, rising air keeps supplying new ones. So a small cumulus is always forming in the middle and vanishing at the edges, which is why its shape changes while you watch.

## When clouds do fall

Rain begins when droplets bump into each other and merge. It takes around a million cloud droplets to make one raindrop. Once drops grow big enough, they fall faster than the air can lift them, and down they come. A raindrop a couple of millimetres across falls at several metres a second, hundreds of times faster than the droplets it was made from.

There are two main ways a cloud gets there:

- **By collision.** In warm clouds, like many over the tropics, slightly bigger droplets fall a little faster and sweep up smaller ones. The bigger they grow, the faster they fall and the more they collect.
- **By ice.** Droplets often stay liquid well below freezing. When ice crystals form among them, vapour leaves the droplets and freezes onto the crystals, which grow into snowflakes heavy enough to fall. Much of the rain outside the tropics starts as snow that melts on the way down.

In the evening, when the ground cools and the thermals die away, small cumulus clouds rarely turn to rain. With nothing feeding them, they evaporate and the sky clears.

So a cloud is not floating, exactly. It is falling very slowly, on a column of air that is rising faster still.
`)
    },
    {
        slug: 'what-a-well-designed-form-feels-like', title: 'What a well-designed form feels like', author: 'maya', tags: ['design'], image: 3, visibility: 'members',
        excerpt: 'Nobody remembers a good form. That is how you know it was good. A members-only look at the details.',
        body: md(`
Forms are where websites ask for something, which makes them the place people are most likely to give up. A good form feels like a short conversation. A bad one feels like an exam.

Nobody remembers a good form. You type your name and email, press a button and get on with your day. A form only becomes memorable when it goes wrong: when it rejects your phone number for having spaces in it, or wipes every answer because you missed one box. Designing a form is mostly the work of making it forgettable.

## Ask for less

Every field is a question. Cut every one you do not truly need, and the rest get answered more often.

Go through the fields one at a time and ask who uses each answer, and for what. If nobody can say, remove the field. If it is only nice to have, mark it as optional, or ask for it later, once people have a reason to trust you. A newsletter sign-up needs an email address. It rarely needs a date of birth, a job title or a phone number.

### One name field is often enough

Splitting a name into first and last assumes every name has that shape, and many do not. Some people have a single name, some have several family names, and some put the family name first. Unless you truly need the parts separately, one field labelled "Full name" works for everyone. If all you want is something to call people, ask exactly that: "What should we call you?"

## Say what you mean

Labels above the field, written in plain words, beat clever placeholders that vanish as soon as you start typing.

A placeholder looks tidy in a mock-up, but once someone starts typing the hint is gone, and if they look away halfway through, they come back to fields with no labels at all. Placeholder text is usually pale grey, too, which makes it harder to read than the label would have been. If a field needs a hint, such as the format of a date, put it under the label, where it stays put.

The same goes for the button. "Submit" describes what the form does for the website. "Create account", "Send message" or "Book a table" describes what it does for the person filling it in, and tells them what will happen before they press it.

## Let the browser help

Much of a good form is invisible, because the browser does the work. The right field type brings up the right keyboard on a phone, and the right hints let the browser fill in details people have saved before, so a long form can take seconds.

- Use \`type="email"\` for email addresses and \`type="tel"\` for phone numbers, so phones show a suitable keyboard.
- Add \`autocomplete\` values, such as \`name\`, \`email\` and \`street-address\`, so saved details land in the right fields.
- Use \`inputmode="numeric"\` for codes made only of digits, such as a one-time code sent by text message.

## Be forgiving about format

People type things in different ways. Phone numbers arrive with spaces, dashes and brackets. Card numbers arrive in groups of four. A form that rejects these is asking people to do work a computer can do in an instant. Accept what people type, tidy it behind the scenes, and only complain when the information itself is wrong.

## Be kind about mistakes

Tell people what went wrong, next to where it went wrong, and how to fix it. Never clear what they already typed.

### When to check

Checking a field while someone is still typing is like correcting a sentence before they have finished saying it. An email field that turns red at the first letter is not helping anyone. Check when they leave the field, or when they press the button. Once a field is showing an error, it is fine to check as they type, so the message disappears the moment the problem is fixed.

### What to say

Here are two messages for the same problem:

> Invalid input.

> This email address is missing an @. It should look like name@example.com.

The first tells people they failed. The second tells them what to do. A good error message names the field, says what is wrong in plain words and never blames the person reading it.

## After the button

The form is not finished when someone presses the button. Disable it while the form sends, so a second tap does not send everything twice. Then say clearly that it worked, and what happens next: "Thanks. We have sent a confirmation link to your email. It usually arrives within a few minutes."

If sending fails, keep everything they typed, explain what went wrong, and say whether it is worth trying again.

<div class="kg-card kg-callout-card kg-callout-card-blue"><div class="kg-callout-emoji">📱</div><div class="kg-callout-text">The best test is also the simplest: fill in your own form on a phone, with one thumb, on a slow connection. Every small annoyance you feel, everyone else feels too.</div></div>

A form done well asks for little, explains itself and forgives mistakes. Nobody will thank you for it. They will simply finish it, which is the whole point.
`)
    },
    {
        slug: 'a-weather-station-on-a-shelf', title: 'A weekend project: a weather station on a shelf', author: 'leo', tags: ['engineering', 'projects'], image: 182,
        excerpt: 'A small board, three sensors and a tiny screen that tells me whether to take an umbrella.',
        body: md(`
I wanted to know whether it was going to rain without looking at my phone. So I built a weather station small enough to sit on a bookshelf.

The idea came from the old barometer in my grandparents' hallway, with a needle that pointed at words like *Change* and *Fair*. My grandfather tapped the glass every morning on his way out, to see which way the needle moved. Mine does the tapping itself, every ten minutes, and draws an arrow. It took one weekend: Saturday for the electronics and the code, Sunday for the box.

## What is inside

- A small microcontroller board with wifi
- A sensor board the size of a fingernail, carrying three sensors: temperature, humidity and air pressure
- A tiny e-paper screen, which uses no power while it shows the same thing

### How it fits together

The sensor talks to the board over a simple two-wire connection, plus power and ground: four wires in all. The screen needs a few more, over a faster connection of its own. A USB phone charger supplies 5 volts, and the board steps it down to the 3.3 volts the sensor and screen use, so there is nothing dangerous anywhere in it.

The wifi does very little. Once a day the board connects to set its clock, and it can send its readings to a computer on my network if I ask it to. The rest of the time the radio stays off.

## Predicting the weather from pressure

Falling air pressure usually means weather is on its way. The station keeps the last three hours of readings, in hectopascals, and shows a simple arrow: steady, rising or falling.

\`\`\`python
def trend(readings):
    change = readings[-1] - readings[0]
    if change < -1.5:
        return "falling: rain likely"
    if change > 1.5:
        return "rising: clearing up"
    return "steady"
\`\`\`

The loop around it is just as short. It takes a reading every ten minutes, keeps the most recent nineteen, which is three hours with both ends included, and waits until it has a full three hours before it shows an arrow at all:

\`\`\`python
import time

INTERVAL = 10 * 60                      # seconds between readings
WINDOW = 3 * 60 * 60 // INTERVAL + 1    # 19 readings span three hours

readings = []

while True:
    readings.append(read_pressure_hpa())
    if len(readings) > WINDOW:
        readings.pop(0)
    if len(readings) == WINDOW:
        draw(trend(readings), readings[-1])
    else:
        draw("still learning", readings[-1])
    time.sleep(INTERVAL)
\`\`\`

\`read_pressure_hpa\` and \`draw\` stand in for the code that talks to the sensor and the screen, which depends on the exact parts you use. \`draw\` also reads the room temperature and adds it to the screen. Many pressure sensors report pascals, so divide by 100 to get hectopascals.

### Why pressure works

Air pressure is the weight of the air above you. Where pressure is low, air is drawn in and rises, and rising air cools and forms cloud, which is why lows bring wind and rain. High pressure means sinking air, which warms and dries as it descends, so skies clear. You do not need to know the pressure itself to use this. What matters is which way it is moving.

That also means the station does not care how high above the sea it sits. Near sea level, pressure drops by roughly 12 hectopascals for every 100 metres you climb, which is why forecasts quote pressure corrected to sea level, and why the number on my shelf is lower than the one on the news. The change over three hours, though, is almost the same at any height you are likely to live at.

${figure(37, `A grey morning on the coast after a night of falling pressure. The rain arrived an hour later. ${credit(37)}`)}

### Why 1.5 hectopascals

Pressure wanders a little on its own. Even on a settled day it rises and falls slightly twice a day, a slow tide in the air. A change of more than 1.5 hectopascals in three hours is bigger than that drift, and in my experience it is a fair sign that the weather is about to change.

<div class="kg-card kg-callout-card kg-callout-card-blue"><div class="kg-callout-emoji">💡</div><div class="kg-callout-text">Pressure is the same indoors and out, so a station on a shelf reads it perfectly well. Temperature and humidity are another matter: indoors, they tell you about your room, not the weather.</div></div>

## A box for the shelf

On Sunday I made the case from an offcut of an old oak table: a small box with a window in the front for the screen. The one thing that really matters is where the sensor goes. The board warms up slightly while it works, and a sensor right next to it reads a degree or two high. Mine sits at the bottom of the box behind a row of small holes, with the board above it, because warm air rises.

Placement matters for the same reason. Keep the station out of direct sun and away from radiators, or the temperature will tell you more about the shelf than about the room.

## The screen

E-paper works like the page of an e-reader: tiny particles move to show black or white, then stay put without power. It refreshes slowly and flashes when it does, which would be hopeless for a clock and is perfect for weather. Mine redraws every ten minutes and shows three things: the arrow, the pressure and the temperature in the room.

## How well does it work?

It is right more often than I expected. A falling arrow in the morning has meant rain by evening more often than not, and a rising arrow after a wet spell has been a good sign of a dry weekend.

It does miss things. Summer thunderstorms can build on a hot afternoon with hardly any change in pressure, and a passing shower can arrive with no warning at all. It is a barometer, not a forecast, and I treat it like one.

---

## What I would add next

- An outdoor sensor, so I can compare inside and out
- A small graph of the last day's pressure along the bottom of the screen
- A battery, now that I know how little power the whole thing needs

For now it sits between two rows of books and does its one job. I glance at it on my way out, the way my grandfather tapped his barometer, and I take the umbrella when it tells me to.
`)
    },
    {
        slug: 'shooting-with-one-lens-for-a-month', title: 'Shooting with one lens for a month', author: 'tomas', tags: ['photography', 'tutorials'], image: 250,
        excerpt: 'I left every lens but one at home for thirty days. My pictures got better, and I think I know why.',
        body: md(`
I own more lenses than I need. Every time I went out, I spent half the time deciding which to bring and the other half wishing I had brought a different one. So for a month I used one: a plain 35 mm.

## The rules

I wrote three rules on a card and kept it in the camera bag, where I would see it every time I reached for something that was not there:

> One lens, and the rest stay in the drawer. Take the camera out every day. No cropping to pretend.

The drawer mattered. If the other lenses had been in the bag, I would have cheated by the second afternoon. The daily outing mattered too: twenty minutes on the way to buy bread counted, as long as the camera came with me. And the cropping rule kept me honest. A little straightening was allowed; turning a wide picture into a long one was not.

## Why 35 mm

On my camera, which has a full-frame sensor, 35 mm is a little wider than what is usually called a normal lens. It is wide enough for a street or a small room, and close enough for a portrait if you step in. If your camera has a smaller sensor, a lens of about 23 mm gives a similar view.

It was also the lens I reached for least, which is why I chose it. My zoom had become a habit, and I wanted to break it.

## The first week was awkward

I kept reaching for a zoom ring that was not there. Things across the street were too small, things up close were too big, and on the second day I walked home with nothing I liked. On the fourth I missed a heron standing on a mooring post, small and grey and far too far away, and felt sure the whole idea was a mistake.

By the end of the week something had shifted. I stopped thinking about what the lens could not do and started looking for the pictures it could take.

## Moving my feet

With no zoom, the only way to change the picture is to walk. Closer, further, lower, to the side. I started seeing angles I would have zoomed past.

Walking changes more than the framing. Perspective comes from where you stand, not from the lens: step closer to a subject and it grows in the frame much faster than the background behind it. Zooming in from the same spot only crops the picture you already had. Once I felt the difference, I could not stop seeing it.

### Learning the frame

In the second and third weeks, the lens and I finally got along. After that long with the same view, I could see the edges of the frame before I lifted the camera. I knew that a doorway filled it from across a narrow street, and that a person filled it from about two metres away. I started composing while walking, and the camera came up already set.

Two photos by other photographers show the kind of frame I mean: a long street of old brick buildings, with fire escapes climbing their fronts, and the rooftops of an old town seen from the hill above it.

<figure class="kg-card kg-gallery-card kg-width-wide kg-card-hascaption"><div class="kg-gallery-container"><div class="kg-gallery-row">${galleryImage(57, 900, 600)}${galleryImage(61, 900, 600)}</div></div><figcaption>Left: ${credit(57)}. Right: ${credit(61)}.</figcaption></figure>

## Fewer decisions

One lens means one less choice before every shot. I spent that attention on the light and on waiting for the right moment.

It also made the bag lighter and the leaving quicker. A small camera with a small lens is easy to carry everywhere, and so it went everywhere. A lot of my favourite pictures from the month were taken on days I had not planned to photograph anything at all.

## What I missed

To be fair to the drawer, some pictures do need other lenses. Birds, distant headlands, the moon rising behind a hill: a 35 mm makes all of them tiny. Small details are hard too, since it will not fill the frame with a single leaf. I lost a few pictures I would have liked. I gained far more than I lost.

## Why my pictures got better

At the end of the thirty days I laid out my favourite pictures from the month beside my favourites from the month before. The new ones were better, and I think I know why:

- **They look like a set.** Every frame has the same field of view, so the pictures sit together like chapters of one story.
- **I got closer.** Without a long lens to hide behind, I had to step into scenes, and the pictures feel more involved because of it.
- **My attention went to the light.** With the framing question mostly settled, I looked harder at what the light was doing, and waited longer for it.
- **I knew the tool.** By the end I could predict what the lens would see without looking through it. That kind of familiarity is hard to build when you change lenses every hour.

None of this is about the lens itself. A month with a 50 mm or a 28 mm would have taught me the same things. The point is the limit, not the number.

## Should you try it?

If you have more than one lens, yes. Pick the one you use least, if you are brave, or the one you love most, if you are not.

A few things that made it easier for me:

1. Start with a week if a month sounds like too much. You will know by day five whether to carry on.
2. If you only own a zoom, set it to one focal length and put a strip of tape over the ring.
3. Walk the same short route on the first day and the last, and compare the pictures. The difference is the best argument for doing it again.
`)
    },
    {
        slug: 'small-habits-that-make-writing-easier', title: 'Small habits that make writing easier', author: 'anjali', tags: ['writing'], image: 30,
        excerpt: 'None of these will make you a better writer overnight. All of them make it easier to keep going.',
        body: md(`
Writing is hard enough without making it harder. These are the small habits that have helped me most.

None of them takes much time, and none of them needs willpower. That is why they last. A habit that depends on feeling disciplined disappears the first busy week.

## The five habits

### Stop in the middle of a sentence

Tomorrow you will know exactly how to start.

The hardest part of any writing session is the first line. If you finish at a natural stopping point, with the paragraph tidied and the thought complete, the next session begins with a blank space and nothing to push against. Stop halfway through a sentence you already know how to finish, and the next session starts with an easy win. I leave a few words and a gap, sometimes with a note in the margin about where the paragraph is heading. By the time that sentence is done, I am already writing the next one.

### Keep a list of ideas

When you sit down with nothing, you will have something.

Mine lives in the last few pages of whatever notebook I am using. Anything goes on it: a title with no essay attached, a question I cannot answer, half an argument I had with myself on the bus. Most items never get used, and that does not matter. What matters is that on a morning when my head feels empty, I can open the list and find a dozen small doors. Usually one of them is open.

### Write first, edit later

Doing both at once does both badly.

Writing asks you to be generous and a little reckless. Editing asks you to be strict. When I try to do both in the same sitting, the strict voice wins, and I spend an hour rearranging the first paragraph while the rest of the piece never gets written. Now I keep them apart, often on different days. A rough draft only has to exist. It can be fixed later, but only once it is there to fix.

### Read your work aloud

Your ear catches what your eye skips.

Reading silently, I see what I meant to write. Reading aloud, I hear what I actually wrote: the sentence that runs out of breath, the same word three times in a paragraph, the rhythm that clunks. If I stumble over a sentence, a reader will too. I do it quietly at my desk, and it still feels a little silly. It works anyway.

### Leave it overnight

Everything looks different in the morning.

A piece I was sure was finished late at night nearly always has something wrong with it the next day. Sometimes it is a typo, sometimes it is the whole middle section. A night's sleep gives just enough distance to read the words as a stranger would. When there is no deadline pressing, I leave important pieces longer, for a few days or a week.

## Why small habits help

None of these will make you a better writer overnight. What they do is take away a little friction each time you sit down: the blank page, the empty head, the strict voice at your shoulder, the tired eyes that see what they expect. Each one is small. Together they make writing easier to start, and easier to keep going with on the days when it does not want to come.

## Making them stick

Do not try all five at once. Pick the one that matches the problem you actually have:

- If starting is the hard part, stop mid-sentence.
- If you never know what to write about, keep the list.
- If you never finish, separate writing from editing.
- If your drafts feel clumsy but you cannot say why, read them aloud.
- If you keep regretting what you send, leave it overnight.

Give it a couple of weeks before adding another.

None of these are mine. They have been passed between writers for as long as there have been writers. I am just passing them on.
`)
    },
    {
        slug: 'chayakkadayile-vaikunnerangal', title: 'ചായക്കടയിലെ വൈകുന്നേരങ്ങൾ', author: 'anjali', tags: ['essays', 'malayalam'], image: 63,
        excerpt: 'നാട്ടിൻപുറത്തെ ചായക്കടകളിൽ ഇന്നും കഥകൾ ബാക്കിയുണ്ട്.',
        body: md(`
വൈകുന്നേരം നാലു മണിയാകുമ്പോൾ ഗ്രാമത്തിലെ ചായക്കട ഉണരും. ചൂടുള്ള ചായയും പഴംപൊരിയും, പിന്നെ അന്നത്തെ പത്രത്തെക്കുറിച്ചുള്ള ചർച്ചകളും.

അവിടെ ആരും തിരക്കിലല്ല. ഓരോരുത്തരും ഒരു കഥ കൊണ്ടുവരുന്നു, മറ്റൊന്നുമായി മടങ്ങുന്നു.

> ഒരു ഗ്ലാസ് ചായയുടെ നേരം കൊണ്ട് ഒരു നാടിന്റെ മുഴുവൻ വിശേഷങ്ങളും അറിയാം.
`)
    },
    {
        slug: 'the-case-for-fewer-better-tools', title: 'The case for fewer, better tools', author: 'daniel', tags: ['essays', 'engineering'], image: 2,
        excerpt: 'Every tool you add is a tool you have to learn, update and eventually replace. Choose them like furniture.',
        body: md(`
It is easy to collect tools. Each one solves a problem, and each one is free to try. Then one day you look up and your project depends on forty of them, half of which you could not explain.

That is not a made-up number. Last year a routine update broke a small web app I have looked after for a few years, and while chasing the error I listed every tool the project depended on directly. There were forty. For about half of them, I could not have told you why they were there without going to look.

## The hidden cost

A tool is not just what it does. It is the time to learn it, the updates that break things, the security notices, and the day it is abandoned and you have to move off it.

### It adds up underneath

Each of those costs is small on its own, which is why they are easy to ignore. But they add up, and they tend to arrive at bad times. Most tools also bring their own dependencies, so forty direct ones can mean hundreds underneath, each with its own updates and its own notices. The update that broke my app was not in any of the forty I had chosen. It was three levels down, in something I had never heard of.

### Every tool is a small world

There is a quieter cost too. Every tool comes with its own idea of how things should be done: its own conventions, its own settings file, its own documentation. Ten tools means ten small worlds for the next person to learn, and the next person is often you, a year later, having forgotten all of them.

## What the audit found

I went through the forty one at a time and sorted them into four groups:

- **Seventeen** did real, difficult work that I understood and would not want to redo.
- **Nine** had been added for one small job, often something I could write in a few lines.
- **Six** did something the platform now handles on its own. When I added them, it did not.
- **Eight** were not used at all. The code that needed them had been deleted long ago.

The eight unused ones went that afternoon. Over the next few weeks I replaced five of the small ones with a few lines of my own and moved off the six the platform had made redundant. The project ended the month with twenty-one dependencies. Nothing changed for the people using the app. For me, updates became quiet and predictable again, and I could explain every tool on the list.

## A simple test

Before adding something, ask: could I do this with what I already have, with a little more effort? If yes, that effort is often cheaper than the tool.

Last month I nearly added a small library to copy text to the clipboard. Then I remembered that browsers have been able to do that on their own for years, in a couple of lines. The library would have saved me five minutes once and cost me a little attention every time it updated, for as long as the project lives.

### Questions to ask first

A few more questions are worth asking before anything new goes in:

- How much of it will I use? Pulling in a large library for one function means carrying the rest of it as well.
- Who looks after it? A tool that has not changed in years may be finished, or it may be abandoned. It is worth knowing which.
- What does it bring with it? A small tool with a long tail of dependencies is not really small.
- How hard would it be to remove? If it would end up woven through every file, think twice.

## When a tool is worth it

None of this means writing everything yourself. Some problems are hard in ways that only show up after you have shipped.

Cryptography is the clearest example: do not write your own. Dates and time zones are another. The rules differ from place to place, governments change them, and daylight saving creates hours that happen twice or not at all. Parsing complicated file formats, handling payments and building accessible interactive components belong on the same list.

For problems like these, a well-tested tool, looked after by people who have already made the mistakes, is worth every one of the costs above. The question is not whether you could write it. It is whether you could write it correctly and keep it correct for years.

## How to remove one safely

Taking a tool out is a change like any other, and it deserves the same care as adding a feature.

1. Find every place it is used. Search for its name and for everything it provides, since some uses will be indirect.
2. Write a small test that captures what the code does today, so you will notice if your replacement behaves differently.
3. Replace it in one place first and run the tests before going further.
4. Replace the rest, remove it from the project's list of dependencies, and build from a clean copy to make sure nothing still relies on it quietly.

<div class="kg-card kg-callout-card kg-callout-card-yellow"><div class="kg-callout-emoji">⚠️</div><div class="kg-callout-text">Ship each removal on its own, not mixed in with other work. If something you missed turns out to depend on it, you will know exactly what to undo.</div></div>

## What good tools have in common

The tools I kept share a few traits. They do one thing and do it well. They change slowly, and when they do change, they say so clearly. Their documentation is good and their own dependencies are few. And they are easy to leave: they stay at the edges of the code instead of spreading through it, so if I ever need to replace one, the work is measured in days, not months.

>> Choose your tools the way you choose furniture: few, good, and meant to last.

A project with fewer tools is not a lesser project. It is one you can still understand, years after you started it.
`)
    },
    {
        slug: 'what-i-learned-rewriting-the-same-short-story', title: 'What I learned from rewriting the same short story nine times over one long and rainy winter', author: 'anjali', tags: ['writing', 'essays'], image: 171,
        excerpt: 'Nine drafts, one story and the slow discovery of what it was actually about.',
        body: md(`
The first draft of the story was about a man who missed a train. The ninth was about his daughter, who was waiting for him at the other end. It took me a whole winter to notice she was the point.

I did not plan to write nine drafts. I planned to write one, tidy it up and send it to a magazine before the new year. Instead it rained for most of that winter, and I spent it at the same desk with the same story, pulling it apart and putting it back together. This is an account of what happened to it, and what it taught me about rewriting.

## The story as it started

Draft one ran to about seven thousand words. A man called Mathew misses the last train home by less than a minute. He spends the night at the city station. The stationmaster lets him sit in the office, a tea seller tells him about his own children, and in the small hours Mathew dozes, dreams and thinks back over his life, and especially about his father, who worked on the railway for forty years. At dawn he catches the first train home.

His daughter, Leela, appears once, in the final paragraph. She has been waiting all night at the small station at the other end of the line, and he finds her asleep on the bench under the clock, with the umbrella she promised to bring still open beside her.

I liked it. I thought it was nearly finished.

## Drafts one to three

I fixed sentences. The story got smoother and no better.

On each pass I went through line by line, tightening, trimming and swapping words. Here is the moment he misses the train, in draft one:

> He ran as fast as he could along the platform, his bag banging against his legs, but the train was already pulling away and before long it was gone.

And in draft three:

> He ran. The bag beat against his knees. The train did not wait.

I was pleased with that. I spent whole evenings on single pages, moving commas, testing three verbs for the same sentence, cutting adjectives one at a time. It felt like serious work, and in a narrow way it was.

The second version is better writing. It is not a better story, because it is the same story, and the trouble with the story was never in its sentences. I took draft three to my writing group, and the response was kind and vague. People liked particular lines. Nobody could tell me what the story was about, and when someone asked, I could not tell them either.

## Drafts four to six

I cut. Whole scenes went, and with them the parts I had liked best. The story got shorter and, slowly, clearer.

The first to go was the long passage about Mathew's father. It was the part I was proudest of: two thousand words of memory and railway detail that I had spent weeks getting right. It was also, I finally admitted, a separate story that had wandered into this one. Draft four was the same night without it, and the rest of the story missed it far less than I expected.

From then on I used one question for every scene: if this were gone, would the ending mean anything less? The tea seller's talk about his children was warm and well observed, but the ending did not need it. The dream was there to make the night feel strange, and the night was strange enough already. The stationmaster stayed, but only because Mathew needed somewhere to sit.

Draft five lost the tea seller, and a dream sequence from the small hours. Draft six cut the stationmaster's office down to a few lines. By then the story was about half its original length, and what was left was very plain: a man waits through the night, and in the morning his daughter is there.

${figure(70, `A road lined with trees, disappearing into fog. For most of that winter the story felt like this: I could see a little way ahead and no further. ${credit(70)}`)}

Something odd had happened along the way. Each time I cut, the last paragraph got stronger. The girl asleep under the clock had started to feel like the only part of the story that was alive. I did not yet understand why.

## Drafts seven to nine

I found her. A minor character in draft one became the centre of draft nine, and everything else rearranged itself around her.

### The question that changed it

At the next meeting of the group, a friend read draft six and asked one question: what was she doing all night? I had no idea. I had never thought about it. She was there at the end because the story needed someone for him to arrive to.

So draft seven was her night and nothing else. I wrote it as an exercise, never meaning to keep it. It came faster than anything else I wrote that winter: two sittings, about two thousand words. She waits on the platform after the last train comes in without him. The stationmaster at her end tries to send her home, and she will not go. She keeps the umbrella in her lap because she promised to bring it, and a promise is a promise. She falls asleep an hour before dawn.

### Two stories at once

Draft eight tried to keep both. It cut between father and daughter scene by scene, his station and hers, the same night from opposite ends of the line. It did not work. The two halves pulled against each other, and every time the story went back to Mathew it went slack. But it made the answer obvious. One half of the story was alive, and it was not the half I had started with.

### Her story

Draft nine belongs to Leela. Mathew is a voice on the stationmaster's telephone at midnight, and a figure stepping off the first train in the morning. Everything I had cut stayed cut: the father, the tea seller, the dream. The story grew back to a little over four thousand words, but every one of them was now about the same thing.

The ending changed most. In draft one, the story stops the moment Mathew sees his daughter asleep: we look at her through his eyes, for one sentence, and that is all. In draft nine she wakes on her own, to the sound of the first train, and watches the doors open. The story ends before he reaches her. I did not need to explain what either of them felt. By then the reader had spent the whole night with her and already knew.

Here is the only sentence about her in draft one:

> His daughter was asleep on the bench under the clock, the umbrella still open beside her.

And here is how draft nine begins:

> Leela had promised to bring the umbrella, so she brought it, and when the last train came in without him she stayed exactly where she was.

The umbrella, the bench and the clock were all there from the start. I had written the heart of the story in the first draft and spent five more trying to get past it.

## What I took from it

### The parts you love most deserve suspicion

Not always, but often. The passage about the father was the thing I was proudest of, and it was the thing holding the story back. Pride in a passage is often pride in the effort it took, and readers cannot see the effort. They only see whether the passage belongs.

### Smoother is not the same as better

Three drafts of line editing made every sentence cleaner and changed nothing that mattered. Polishing feels productive, which is exactly what makes it such a comfortable place to hide from the bigger questions.

### Minor characters know things

The person at the edge of a story often sees it more clearly than the person in the middle. Leela knew what the story was about long before I did. If a story feels stuck, it is worth asking who else is in the room, and what the night looked like to them.

### Say what it is about after every draft

From draft four on, I finished each draft by writing down, in one sentence, what the story was about. Draft four: a man misses a train and thinks about his life. Draft six: a man waits all night to get home. Draft nine: a girl keeps a promise her father could not. When the sentence finally matched what readers told me the story was about, I knew it was nearly done.

### Keep what you cut

I kept every cut scene in a separate file called "cuttings". None of it went back into the story. But knowing it was safe somewhere made it much easier to cut in the first place.

## How I knew it was finished

I could have written a tenth draft. There are sentences in the ninth I would still change. But the story had stopped changing shape. When I tried moving things around, they got worse, and when I read it through, I no longer wanted to stand beside the reader and explain anything. That felt like the end.

The passage about the father is still in the cuttings file. One day it might become a story of its own. For now it is a reminder that the story I set out to write and the story I needed to write were not the same, and that the only way to find the second was to write the first and keep rewriting it until it gave way.

>> Rewriting is not polishing. It is finding out what you meant.
`)
    },
    {
        slug: 'the-colours-of-a-desert-at-noon', title: 'Field notes: the colours of a desert at noon', author: 'tomas', tags: ['travel', 'photography'], image: 196,
        excerpt: 'Everyone tells you to photograph deserts at sunrise. I went at midday, to see what everyone else misses.',
        body: md(`
Every guide says the same thing: deserts are for sunrise and sunset, when the light is low and the shadows are long. At noon, they say, everything is flat and white.

They are mostly right. But not entirely.

## Why I went at midday

For the first two days I did what everyone does. I was up in the dark, standing in a row of tripods on the same ridge as a dozen other people, waiting for the sun. The pictures were lovely, and they looked like every other desert picture I have ever seen.

On the third day I slept in, had a long breakfast and was out there by eleven, mostly to see what the place looked like when nobody was photographing it. I stayed until two. These are my notes from those three hours.

## What noon shows you

With the sun overhead, the colour of the sand itself comes through: not one colour, but dozens, from pale cream to deep orange, changing with every dune. The shadows almost vanish, and the shapes become pure pattern.

### Colour without the sky's help

At sunrise everything is lit by the same warm light, so a pale slope and a red one look closer to each other than they really are. At midday the light is nearly white, and each surface shows its own colour. On one hillside I counted five: cream, ochre, rust, a dusty grey-green where a few plants were holding on, and a band of stone that was almost purple.

${figure(46, `Dry hills at the edge of the desert, under a wide blue sky. ${credit(46)}`, 'wide', 1800, 1200)}

### Pattern instead of shape

Low light shows you form: the curve of a dune, the depth of a valley. Overhead light flattens form and shows you surface instead. Ripples in the sand, cracks in a dry riverbed, the fine lines the wind leaves behind. I found myself pointing the camera down more than out, and filling the frame with texture.

## How I shot it

- A polarising filter, to deepen the sky
- Underexposure by a stop, to keep the bright sand from turning white
- A lot of water, and a hat

### The polariser

A polariser darkens the sky most at right angles to the sun. Early or late in the day that is a stripe across the sky, which looks patchy in a wide frame. With the sun high, the strongest effect lies in a band all the way round the horizon, so the sky darkens more evenly. It is one of the few things that is easier at noon than at dawn.

### The exposure

Bright sand can fool a light meter either way, depending on how much sky is in the frame. So I stopped trusting the meter and watched the highlight warning instead, taking a stop off whenever the brightest sand started to blink. Once sand clips to pure white, no amount of editing brings its colour back. When I was unsure, I took three frames a stop apart and chose later.

### Heat and sand

Midday brings its own problems. Hot ground makes the air above it shimmer, and a long lens magnifies the wobble, so I kept to wider lenses and nearer subjects. I changed lenses only inside the car, with the doors shut. And I kept the camera wrapped in a pale shirt between shots, because a dark camera body in that sun soon gets too hot to hold comfortably.

<div class="kg-card kg-callout-card kg-callout-card-yellow"><div class="kg-callout-emoji">☀️</div><div class="kg-callout-text">Midday heat in a desert is serious. Carry more water than you think you need, tell someone where you are going, and stay within easy reach of your car.</div></div>

---

## Field notes

- 11:05. Out of the car. The road ahead is already shimmering.
- 11:40. First ridge. Three different colours of ground within a single step.
- 12:15. No shadows to speak of. Mine is a small dark puddle around my boots.
- 12:50. A lizard on a rock, gone before the camera is up.
- 13:20. Second bottle of water. The sky through the polariser is a deep, even blue.
- 13:55. Back at the car. Hot hands, full card.

## What everyone else misses

At sunrise the desert is a stage set: dramatic, beautiful and lit for the camera. At noon it is simply itself, and its colours are its own, not borrowed from the sky. I still love the early mornings. But now I know there is a second desert, the one that appears when everyone else has gone back for lunch.
`)
    },
    {
        slug: 'how-bridges-carry-their-own-weight', title: 'How bridges carry their own weight', author: ['priya', 'daniel'], tags: ['science', 'engineering'], image: 134,
        excerpt: 'Arches push, cables pull and trusses do both. A short guide to the shapes that hold up our roads.',
        body: md(`
A bridge has two jobs: carry whatever crosses it, and carry itself. For long bridges, the second job is by far the bigger one. The shapes we build are all ways of moving that weight safely to the ground.

We wrote this one together. Priya brought the physics, and Daniel brought a stack of questions and, as usual, a few lines of code.

## The weight problem

Engineers split the loads on a bridge into two kinds. The **dead load** is the bridge itself: beams, deck, cables and road surface. The **live load** is everything that comes and goes: people, cars, lorries and trains. Wind, heat and earthquakes add loads of their own.

On a footbridge over a stream, the live load matters a great deal. On a long bridge, the dead load wins by a wide margin, and the reason is a simple rule about size.

### Why bigger is harder

Imagine building a bridge twice as large in every direction: twice as long, twice as wide and twice as deep. Its volume, and so its weight, goes up eight times. But the strength of a cable or strut depends on the area of its cross-section, which goes up only four times. Each part now carries twice the stress it did before. Keep scaling up and, eventually, a bridge would break under nothing but itself.

So long bridges are a constant search for two things: shapes that use material efficiently, and materials that are strong for their weight.

### Squeezing and stretching

Every part of a bridge is being squeezed, called compression, or stretched, called tension, or bent, which is both at once. Materials differ hugely in how they cope with each:

- **Stone and concrete** are very strong in compression, but crack easily when stretched.
- **Steel** is strong both ways, especially in tension. Long, thin steel parts can buckle when squeezed, though, so struts have to be stockier than ties.
- **Reinforced concrete** sets steel bars inside concrete, so the steel takes the tension and the concrete takes the compression.

## Beams bend

The simplest bridge is a plank across a stream. Stand in the middle and it sags: the top surface is squeezed, the bottom surface is stretched, and a line through the middle feels neither. This is why steel beams are usually shaped like a capital I. The flanges at the top and bottom, where the squeezing and stretching are greatest, do most of the work. The thin web between them mostly holds them apart.

Depth matters enormously, and you can feel it with a ruler. Lay it flat across two books and press the middle: it bends easily. Stand it on its edge and it barely moves. It is the same ruler, but on edge it is many times stiffer, because a beam's stiffness grows with the cube of its depth.

Beams are perfect for short spans. But the bending a beam has to resist grows with the square of its span, so for longer crossings engineers turn to shapes that avoid bending as much as possible, and rely on pure push or pure pull instead.

## Arches push

An arch turns weight into compression: every stone presses on the next, all the way down to the ends. Stone and concrete are very strong when squeezed, which is why arches have lasted thousands of years.

An arch does not only push down, though. It also pushes outwards at its feet, trying to spread apart. That sideways push, called the thrust, has to be held by solid rock or heavy abutments at each end. Take them away and the arch flattens and falls. The flatter the arch, the harder it pushes outwards.

### The upside-down chain

Here is a lovely piece of physics. Hang a chain loosely between your hands and it falls into a natural curve, with every link in pure tension. Now imagine freezing that curve and turning it upside down. Every force reverses, and the tension becomes pure compression: the ideal shape for an arch carrying its own weight. Builders have used this idea for centuries, sometimes hanging real chains and weights to find the shape of a vault before laying a single stone.

A stone arch cannot stand until it is complete, so it is built over a temporary timber frame called centring. Only once the keystone at the top is in place is the frame taken away.

## Cables pull

A suspension bridge does the opposite. The deck hangs from cables in tension, the cables pass over tall towers, and the towers press down into the ground. Steel is very strong when pulled, so the spans can be enormous.

That leaves the ends of the cables. They are held down by anchorages: huge blocks of concrete, or tunnels deep into solid rock, at each end of the bridge. In a sense, a suspension bridge is a pair of cables tied between two anchorages and propped up in the middle by its towers.

The main cables are not single ropes. Each is thousands of parallel steel wires, a few millimetres thick, spun into place one pass at a time and then squeezed together into a round bundle. They sag in a gentle curve, usually by about a tenth of the span, and that sag matters, as we will see shortly.

${figure(43, `A large suspension bridge and a city skyline at night. ${credit(43)}`)}

### When the wind joins in

A suspension deck is light and flexible, which brings its own danger. In 1940, a slender suspension bridge in the United States began twisting violently in a strong, steady wind, and within about an hour it had torn itself apart. The wind flowing past the deck was feeding its motion, so each twist made the next one bigger. Since then, decks have been made much stiffer and shaped to let the wind slip past, and designs are tested as models in wind tunnels before anything is built.

### Cable-stayed bridges

A close cousin of the suspension bridge runs its cables straight from the towers to the deck, in a fan or a row of parallel lines. These need no anchorages: the cables' sideways pull is carried through the deck itself, which is squeezed along its length. Cable-stayed bridges are stiffer and often quicker to build than suspension bridges, and they now cover many crossings that once would have needed one.

## Trusses do both

A truss is a frame of triangles. Some members are squeezed and some are stretched, and because a triangle cannot change shape without changing the length of a side, the whole frame stays rigid.

You can test this with four sticks pinned at the corners into a square. Push one corner and it folds into a diamond. Add one diagonal and it locks solid. A truss bridge resting on supports at each end behaves like a deep beam: the top edge is squeezed and the bottom edge stretched. But the material sits only in the edges and the diagonals, with empty space between, so a truss is very light for its depth.

### Why shallow shapes work harder

Daniel wanted to see how the forces change with the shape, and wrote a few lines for the simplest truss there is: a triangle with a load hanging from its top, like a small roof truss.

\`\`\`javascript
// A load hanging from the top of a simple triangle, like a small roof truss.
// The two sloping sides are squeezed and the tie along the bottom is stretched.
function triangleForces(load, angleDegrees) {
    const angle = (angleDegrees * Math.PI) / 180;
    const side = load / (2 * Math.sin(angle));
    const tie = side * Math.cos(angle);
    return { side: side.toFixed(1), tie: tie.toFixed(1) };
}

for (const angle of [60, 45, 30, 15, 5]) {
    const { side, tie } = triangleForces(10, angle);
    console.log(angle + ' degrees: each side ' + side + ' kN, tie ' + tie + ' kN');
}
\`\`\`

With a load of 10 kilonewtons, roughly the weight of a small car, it prints:

\`\`\`text
60 degrees: each side 5.8 kN, tie 2.9 kN
45 degrees: each side 7.1 kN, tie 5.0 kN
30 degrees: each side 10.0 kN, tie 8.7 kN
15 degrees: each side 19.3 kN, tie 18.7 kN
5 degrees: each side 57.4 kN, tie 57.2 kN
\`\`\`

As the triangle flattens, the forces climb steeply. At five degrees, each member carries almost six times the load itself. The same thing happens to a cable: pull it nearly straight and the tension soars. That is why suspension cables are allowed to sag, and why a flat arch pushes so hard on its ends.

## Choosing a shape

Every design answers the same question in a different way.

\`\`\`mermaid
flowchart TD
    W[Weight on the deck] --> A[Arch: compression]
    W --> S[Suspension: tension in cables]
    W --> T[Truss: both]
    A --> G[Into the ground]
    S --> G
    T --> G
\`\`\`

As a rough guide to which shape suits which crossing:

- **Beams** for short spans, usually up to a couple of hundred metres.
- **Arches and trusses** for medium spans. An arch also needs firm ground at each end to take its thrust.
- **Cable-stayed bridges** for long spans, now reaching about a kilometre.
- **Suspension bridges** for the longest, at around two kilometres between towers.

Span is only part of the choice. Engineers also weigh up the ground, the clearance ships need underneath, how the bridge can be built over deep water or a busy road, and, of course, the cost.

>> Every bridge is an answer to one question: where does the weight go?

## Movement, the hidden load

Bridges are never still. Steel grows by about 12 millionths of its length for every degree it warms. That sounds like nothing, but on a deck a kilometre long, across a 40 degree swing from a winter night to a summer afternoon, it adds up to nearly half a metre. Handily, concrete expands by almost the same amount, which is one reason steel and concrete work so well together.

That movement is what the metal teeth you drive over at the end of a bridge are for. They are expansion joints, letting the deck grow and shrink, while bearings underneath let it slide. On a hot day, a suspension bridge's cables lengthen and its deck hangs measurably lower.

Next time you cross a bridge, look for its answer. Find the feet of an arch and what holds them, the anchorages of a suspension bridge, the thick struts and slim ties of a truss, and the joint at the end where it quietly breathes with the weather.
`)
    },
    {
        slug: 'on-keeping-a-commonplace-book', title: 'On keeping a commonplace book', author: 'anjali', tags: ['writing', 'essays'],
        excerpt: 'A notebook of other people\'s words, kept for years, turns slowly into a portrait of the person who kept it.',
        body: md(`
A commonplace book is a notebook where you copy the lines that stop you: a sentence from a novel, a fact from an article, something a friend said. People have kept them for centuries.

Many of the old ones were organised under headings, so the keeper could find everything they had gathered on one subject in one place. Mine has never had headings. It is simply one entry after another, in the order I found them.

I have kept one for eleven years. Reading it back is strange. The early pages are full of things I would not choose now. The later ones are full of things I did not know I would need.

## What goes in it

Almost anything, as long as it made me stop. A few entries from the past year:

- A hand-painted sign outside a tailor's shop: "Alterations done while you wait, or while you do not."
- From an article about octopuses: they have three hearts.
- A friend, in a letter: "Most endings are one paragraph too late."
- My mother, on a recipe she has never written down: "Add salt until it is right, then take a little back next time."
- A child on a ferry, watching the wake behind the boat: "The water is following us home."

There is no theme. Some entries are funny, some are useful, and some I copied for reasons I can no longer remember. That is fine. The notebook is not meant to make sense to anyone else.

## Early pages, late pages

The first notebook is full of big sentences. When I started, I copied things that sounded wise: lines about love and time and the shape of a life, the kind of sentence that looks good painted on a wall. I think I copied them because I wanted to be the sort of person who thought in those terms.

The later notebooks are quieter. There are fewer grand sentences and more small, exact ones: the name of a plant my grandmother grew, the way a carpenter described a plank that had warped, a joke my nephew told badly and perfectly. I never decided to change what I copied. It changed because I changed, and the notebook showed it before I saw it myself.

One entry from a few years ago comes from my uncle. He was mending the fence at the edge of his land, and when I asked about the oldest post, grey and split, he said: "That one was here before me. I just keep tightening the wire."

${figure(59, `A weathered wooden fence post with wire, standing in golden grass. ${credit(59)}`)}

I copied it into the notebook there and then, standing by the fence, without quite knowing why. Reading it back now, I think it describes the notebook better than anything I could write myself: other people's words standing in a row, and me coming back every so often to tighten the wire.

## How to start

There are no rules, but a few habits help:

- Copy by hand. Writing it out makes you read it twice.
- Note where it came from, so you can find your way back.
- Do not sort it. The surprises come from things sitting next to each other by chance.

### Copy the exact words

A summary is already yours. The point of a commonplace book is to keep someone else's way of saying something, so copy the sentence as it was written or spoken, even if it is long. If you want to add your own thoughts, put them underneath, clearly separate.

### Date every entry

A date costs a few seconds and turns the notebook into a record of when things mattered to you. It also keeps the order honest. Without headings, time is the only order the book has.

### Let chance do its work

Not sorting is the part people resist most. But last month I noticed that my mother's line about salt sits directly under my friend's line about endings. Read together, they say something neither says alone: that knowing when to stop is a skill you learn by stopping too late a few times. A sorted notebook would never have put them side by side.

### Keep it small enough to carry

The lines that stop you rarely arrive when you are at your desk. A notebook that fits in a bag gets used. One that stays on a shelf gets filled with whatever you remember by evening, which is never quite the same.

## Reading it back

Whenever I fill a notebook, I read the whole collection from the very first page. It takes most of an afternoon. Some entries I would no longer copy. Some I have no memory of writing. And a surprising number turn out to be where one of my own essays began, though I had long since forgotten.

What you keep tells you who you are. What you stop keeping tells you who you were.
`)
    },
    {
        slug: 'a-beginners-map-of-the-night-sky', title: 'A beginner\'s map of the night sky', author: 'priya', tags: ['science'],
        excerpt: 'You need no telescope, only a dark place, twenty minutes and three patterns to start finding your way around the stars.',
        body: md(`
The night sky looks like a random spray of lights until you learn a few landmarks. After that, it becomes a map. You need no telescope for this, only a dark place, twenty minutes and the three patterns below.

## Find a dark place

What makes the biggest difference is not equipment but darkness. A town's glow drowns out all but the brightest stars. A few kilometres beyond the last street lights, hundreds more appear.

Check the moon, too. A full moon brightens the whole sky and hides the faint stars, so the best nights are near new moon, or early evenings before the moon has risen. A clear night after rain is often the sharpest, because the rain has washed dust out of the air.

${figure(66, `A mountain valley under low cloud. Dark places are worth the trip, once the sky clears. ${credit(66)}`)}

## Let your eyes adjust

Give yourself twenty to thirty minutes away from screens and street lights. Your eyes slowly become far more sensitive, and stars you could not see at first appear.

Your pupils widen within seconds, but the bigger change is slower. The cells in your eyes that work in dim light rebuild a pigment that bright light bleaches away, and that takes time. One glance at a bright screen undoes much of it.

<div class="kg-card kg-callout-card kg-callout-card-red"><div class="kg-callout-emoji">🔦</div><div class="kg-callout-text">A dim red light keeps your night vision. Cover a torch with red cellophane or a few layers of red paper, and turn your phone's brightness right down.</div></div>

One more trick: look slightly to one side of a faint star. The edges of your vision are better in dim light than the centre, so the star will seem to pop into view.

## Three patterns to start with

1. **The Plough**, or Big Dipper, in the northern sky. The two stars at the end of its bowl point to the Pole Star.
2. **Orion**, in winter, with three bright stars in a row for his belt.
3. **The Milky Way**, on a dark, moonless night: a pale band right across the sky.

### The Plough and the Pole Star

The Plough is seven stars, part of a much larger constellation, the Great Bear. Take the two stars at the end of the bowl furthest from the handle, draw a line through them, and carry it on for about five times the gap between them. You reach the Pole Star: not especially bright, but sitting on its own.

The Pole Star lies almost directly above the Earth's north pole, so it barely moves while the rest of the sky turns around it. Face it and you are facing north. Its height above the horizon is roughly your latitude. From much of Europe it sits about halfway up the sky. Here in Bengaluru it is only about 13 degrees up, and from south of the equator it never rises at all. There, the Southern Cross and its two bright pointer stars do a similar job, pointing the way south.

### Orion and his neighbours

Orion is the easiest constellation to recognise: a tall hourglass of bright stars with the belt across its waist. It sits on the celestial equator, so everyone on Earth can see it, at its best on evenings from December to March. Two opposite corners differ in colour: Betelgeuse is orange-red and Rigel blue-white, because the red star is far cooler.

The belt is also a pointer. Facing south from the northern hemisphere, follow it down and to the left to Sirius, the brightest star in the night sky. Follow it up and to the right to orange Aldebaran, then on to the Pleiades, a tight little cluster of stars. Below the belt hangs Orion's sword. On a dark night its middle star looks slightly fuzzy, because it is not a star at all but a vast cloud of gas where new stars are forming.

### The Milky Way

The pale band is our own galaxy, seen from inside. We live in a flat disc of stars, and looking along it, you see so many distant stars that their light blurs into a glowing river. The dark rifts along it are clouds of dust blocking the light behind. Its brightest part, towards the centre of the galaxy, is highest on evenings from about June to September. In Bengaluru that is monsoon season, so a clear night then is a rare treat.

## Measuring the sky with your hand

Star charts give distances in degrees, and your hand, held at arm's length, is a ruler you always carry:

- Your little finger is about 1 degree wide. The full moon is half that.
- Three fingers together make about 5 degrees, close to the gap between the Plough's pointers.
- A closed fist is about 10 degrees.
- An outstretched hand, thumb to little finger, is about 20 degrees.

From the pointers to the Pole Star is nearly three fists. Longer arms tend to come with bigger hands, so this works for most people.

## Stars or planets?

Stars twinkle; planets mostly do not, because they are close enough to show as tiny discs rather than points. A bright, steady light low in the evening sky is often Venus.

The twinkling comes from our own air: moving pockets of warmer and cooler air bend a star's single point of light back and forth. A planet's light comes from a tiny disc, so the wobbles average out. Near the horizon, where you look through much more air, even planets can twinkle. A few more clues:

- Planets keep to a narrow path across the sky, the same one the sun and moon follow, so they often line up roughly with the moon.
- Venus never strays far from the sun, so it appears only in the west after sunset or the east before dawn.
- Jupiter is bright and creamy white. Mars has a clear orange-red tint.
- Over weeks, planets drift slowly against the stars. The word planet comes from the Greek for wanderer.

## Your first night

Pick a clear night near new moon. Find somewhere dark, put the phone away and wait. Find the Plough or Orion, whichever the season offers, and use it to find one more thing.

Then come back a month later at the same time. Every star rises about two hours earlier, so the whole map has shifted west. Getting to know that slow turning is the next part of the map.
`)
    },
    {
        slug: 'letters-we-never-sent', title: 'Letters we never sent', author: 'maya', tags: ['essays'],
        excerpt: 'Some letters are written to be posted. Others are written to be finished, and then kept.',
        body: md(`
I found a box of them last spring: letters I had written and never sent. To friends I had fallen out with, to a teacher who had helped me, to my grandmother after she died.

I had forgotten most of them. Reading them back, I understood why I had not posted them. They were not really for the people they were addressed to. They were for me, a way of saying something out loud so I could stop carrying it.

Some things need to be said and not heard. A letter you never send can be the most honest thing you ever write.
`)
    },
    {
        slug: 'welcome-to-nova', title: 'Welcome to Nova', author: 'maya', tags: ['design'], image: 17,
        excerpt: 'This is a demo of Nova, a Ghost theme for writing communities. Every post here is placeholder content, written to show what the theme can do.',
        body: md(`
Welcome. This site is a demo of Nova, a theme for the Ghost publishing platform, made for blogs that many people write for together.

Everything here is placeholder content: the authors are invented, and the posts were written to show off the theme. Have a look around:

- The [style guide](__GHOST_URL__/everything-nova-can-show/) shows the cards and styles
- The [Tags](__GHOST_URL__/tags/) and [Authors](__GHOST_URL__/authors/) pages show how Nova lists them
- The sun and moon button in the header switches between light and dark
- Search opens from the header, or with ⌘K (Ctrl+K on Windows and Linux)

Nova is free and open source, made by Inovus Labs. [Get it on GitHub](${REPO}).
`)
    }
];

export const pages = [
    {
        slug: 'about', title: 'About this demo',
        excerpt: 'What Nova is, where to get it, and where the content on this site comes from.',
        body: md(`
This site is a demo of **Nova**, a clean, quietly expressive theme for [Ghost](https://ghost.org), made for writing communities. It was designed and built by Arjun Krishna for Inovus Labs.

## Get Nova

Nova is free and open source, under the Creative Commons Attribution 4.0 licence: use it, change it and share it, as long as you give credit. Download \`nova.zip\` from the [latest release](${RELEASE}) and upload it in Ghost Admin under Settings → Theme.

<div class="kg-card kg-button-card kg-align-left"><a href="${REPO}" class="kg-btn kg-btn-accent">Nova on GitHub</a></div>

## About the content

The authors and posts on this site are placeholders, written for this demo. The photos are from [Unsplash](https://unsplash.com), under the Unsplash License, served by [Lorem Picsum](https://picsum.photos). Each post's photographer is named under its main photo.

Subscribing, signing in and notifications are switched off in this demo, and comments are turned off.
`)
    },
    { slug: 'authors', title: 'Our authors', excerpt: 'The people who write here, with how much and since when.', body: '' },
    { slug: 'tags', title: 'Browse by tag', excerpt: 'Every tag on this site, with its latest post.', body: '' }
];

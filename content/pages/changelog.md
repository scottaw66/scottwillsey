+++
title = "Changelog"
description = "Site changelog."
date = 2024-03-04T20:00:41-08:00
path = "/changelog"
template = "changelog.html"
[extra]
display_modified = "Monday, 04 Mar 2024 20:00:41"
+++

### 2026-12-09

**Another** whole new site design. I'm SORRY!!! (I'm not sorry).

[{{<img src="posts/20261209-home-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.png" alt="20261209-home" />}}](/images/posts/20261209-home-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.jpg)

[{{<img src="posts/20261209-links-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.png" alt="20261209-links" />}}](/images/posts/20261209-links-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.jpg)

[{{<img src="posts/20261209-now-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.png" alt="20261209-now" />}}](/images/posts/20261209-now-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.jpg)

[{{<img src="posts/20261209-search-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.png" alt="20261209-search" />}}](/images/posts/20261209-search-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.jpg)

[{{<img src="posts/20261209-book-reviews-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.png" alt="20261209-book-reviews" />}}](/images/posts/20261209-book-reviews-8823c8ea-4c79-4db5-a5ec-ca2902e403ab.jpg)

### 2026-11-27

Updated podcast history scripts for Tripod app's listening history export.

### 2026-11-13

Entirely new web design, ditching the Atari theme and going with something closer to the [BlueDragonfly](https://dragonfly.blue/) theme in color palette.

Here it is!!

[{{<img src="posts/sw-new-home-5a0cad3a-ee86-4bb9-827f-387cc4062e0b.png" alt="sw-new-home" />}}](/images/posts/sw-new-home-5a0cad3a-ee86-4bb9-827f-387cc4062e0b.jpg)

[{{<img src="posts/sw-new-now-5a0cad3a-ee86-4bb9-827f-387cc4062e0b.png" alt="sw-new-now" />}}](/images/posts/sw-new-now-5a0cad3a-ee86-4bb9-827f-387cc4062e0b.jpg)

[{{<img src="posts/sw-new-post-5a0cad3a-ee86-4bb9-827f-387cc4062e0b.png" alt="sw-new-post" />}}](/images/posts/sw-new-post-5a0cad3a-ee86-4bb9-827f-387cc4062e0b.jpg)

### 2026-11-07

Lots of site script updates. Auto-tagging, better title handling, running the scripts in Safari from my Brain Control dashboard, and much more. I'm building a system here!

### 2026-10-07

Fixed some CSS overflow issues affecting code blocks, quotes, and YouTube video embeds. Fixed the new blog post script which was breaking when things weren't as expected on the post draft in Obsidian and when images were named with hyphens (what a dumb bug!).

### 2026-10-06

Randomized the 4 reviews that show up on the /reviews page. Fixed a css issue that affected site preview.

### 2026-09-04

Removed my Bluesky links because I just don't use that site anymore.

### 2026-08-07

Migrated the entire site from Astro to [Zola](https://www.getzola.org/) — goodbye npm and its ~460 packages, hello two Homebrew binaries and one pip package. Every URL, feed item, tag page, and search result survived byte-for-byte (or close enough to diff clean). Authoring stays exactly the same: YAML frontmatter markdown, all my automation scripts untouched, with a little Python converter bridging to Zola on every build. New `dev.sh`, `preview.sh`, `build.sh`, `deploy.sh` scripts wired into the dashboard, live-reload writing mode included. Full story in ZOLA-MIGRATION.md.

### 2026-02-05

Atari themes

### 2026-01-30

Created a cli dashboard for running all my site related scripts from in one place.

### 2025-12-28

Added auto-creation of link posts to my new blog post scripts, grabbing hashtags from the bottom of the post to use in the frontmatter keywords field (called tags on the website), and fixed link post indicator icons.

### 2025-12-26

Fixed footnotes (oops - broken since the big site update in November). Removed the concept of a "series" from the site. There are no organized series anymore.

### 2025-12-16

Another "technically not site code" addition is a script for pulling all my current YouTube subscriptions and updating the [YouTube section](/links/#youtube) of the [Links page](/links/). I love scripts that just rip stuff out of a page and dump in new stuff.

### 2025-11-25

Created a link pruner to cautiously prune links from [Links page](/links/). It's not auto-running yet but I will put it in as an automatic step somewhere.

### 2025-11-19

Fixed the logic for the Recent Updates page list. I broke it when I decided it was part of the home page and then part of the sidebar on all other pages.

### 2025-11-17

I changed EVERYTHING (almost). Complete Site UI refresh with new fonts, colors, and sidebar menu!

[{{<img src="posts/SwHomeDark-A5EC5CA2-7151-4239-811C-7D2CC81F662C.png" alt="Redesigned Home Page (Dark)" />}}](/images/posts/SwHomeDark-A5EC5CA2-7151-4239-811C-7D2CC81F662C.jpg)

[{{<img src="posts/SwHomeLight-A5EC5CA2-7151-4239-811C-7D2CC81F662C.png" alt="Redesigned Home Page (Light)" />}}](/images/posts/SwHomeLight-A5EC5CA2-7151-4239-811C-7D2CC81F662C.jpg)

[{{<img src="posts/SwBlogPost-A5EC5CA2-7151-4239-811C-7D2CC81F662C.png" alt="Redesigned Blog Post View" />}}](/images/posts/SwBlogPost-A5EC5CA2-7151-4239-811C-7D2CC81F662C.jpg)

[{{<img src="posts/SwReviews-A5EC5CA2-7151-4239-811C-7D2CC81F662C.png" alt="Redesigned Reviews Page (Light)" />}}](/images/posts/SwReviews-A5EC5CA2-7151-4239-811C-7D2CC81F662C.jpg)

[{{<img src="posts/SwReviewsBooks-A5EC5CA2-7151-4239-811C-7D2CC81F662C.png" alt="Redesigned Book Reviews" />}}](/images/posts/SwReviewsBooks-A5EC5CA2-7151-4239-811C-7D2CC81F662C.jpg)

[{{<img src="posts/SwSearch-A5EC5CA2-7151-4239-811C-7D2CC81F662C.png" alt="Redesigned Search Page" />}}](/images/posts/SwSearch-A5EC5CA2-7151-4239-811C-7D2CC81F662C.jpg)

[{{<img src="posts/SwTags-A5EC5CA2-7151-4239-811C-7D2CC81F662C.png" alt="Redesigned Tags Page" />}}](/images/posts/SwTags-A5EC5CA2-7151-4239-811C-7D2CC81F662C.jpg)

[{{<img src="posts/SwNow-A5EC5CA2-7151-4239-811C-7D2CC81F662C.png" alt="Redesigned /now Page" />}}](/images/posts/SwNow-A5EC5CA2-7151-4239-811C-7D2CC81F662C.jpg)

### 2025-10-30

Added thumbnails to YouTube history on [/now](/now) page.

### 2025-05-20

Added podcast artwork to Podcast episodes on [/now](/now) page.

### 2025-04-08

Added reviews to pagefind index by using hidden span with alt text inside.

### 2025-04-06

Added icons to review category links on the [reviews page](/reviews).

### 2025-04-01

Broke categories out into their own pages. Reviews index page now shows one random review from each category.

### 2025-03-25

Finally added post drafts capability so I wouldn't accidentally push a draft to the web again.

### 2025-02-23

Adds dedicated [Reviews](/reviews) page, and adds menu links to it and to [/now](/now).

### 2025-02-02

Reviews on [/now](/now) page now use images from [Quick Reviews](https://quickreviews.app/).

### 2024-12-29

Upgrades to Astro 5 Content Layer API (replacing legacy Content Collections API)

### 2024-12-07

Upgrades to Astro 5. Still needs Content Collections moved to new Content Layer API.

### 2024-11-13

Gets rid of Pins.

### 2024-10-16

Add a link in [Cool Site Spotlight](/links/#cool-site-spotlight) section to the [Cool Sites Archive](/links/#cool-sites-archive) section.

### 2024-10-04

Added link to [Weekly Reads](/reads/1) [RSS feed](/reads/rss.xml) on Weekly Reads page and added footer icon for Weekly Reads page.

[{{<img src="posts/ReadsIcon-D13602BA-2FF6-4610-A356-5704C868D75A.png" alt="Footer Icons" />}}](/images/posts/ReadsIcon-D13602BA-2FF6-4610-A356-5704C868D75A.jpg)

### 2024-09-28

Adds [Weekly Reads](/reads/1) for links that I would normally send to my dad and brother, complete with an [RSS feed](/reads/rss.xml).

### 2024-08-10

I took out the YouTube section on the [/now](/now) page because there's no good way (or any way, for that matter) to get YouTube watch history.

### 2024-06-22

A whole new redesign to clean it up, make it sleeker, and hopefully make it easier to read posts. Loses persistent side menu and reverts to header menu (icons only again!). Better colors, no gradients anywhere.

[{{<img src="posts/HomePageUpdate20240620-978203AA-FAED-428A-BCA2-2902F26640D6.png" alt="Redesigned Home Page" />}}](/images/posts/HomePageUpdate20240620-978203AA-FAED-428A-BCA2-2902F26640D6.jpg)

[{{<img src="posts/BlogPostUpdate20240620-FF065EE5-DDF1-40AC-8B5F-3A8E0CD1399D.png" alt="Redesigned Blog Page" />}}](/images/posts/BlogPostUpdate20240620-FF065EE5-DDF1-40AC-8B5F-3A8E0CD1399D.jpg)

[{{<img src="posts/HomePageUpdateLightTheme20240620-4C825BBF-63B1-4C16-B901-3126BFF0CC0D.png" alt="Redesigned Home Page Light Theme" />}}](/images/posts/HomePageUpdateLightTheme20240620-4C825BBF-63B1-4C16-B901-3126BFF0CC0D.jpg)

### 2024-06-05

Fixed an awkward image link mistake that resulted in 404s on full-sized images

### 2024-05-27

New light theme and wider body on large viewports.

### 2024-05-26

Wildly overhauls dark theme.

### 2024-05-25

Removed Fathom analytics, not because they were bad, but just because I wanted to quit paying for them. Also fixed a really dumb image overflow issue.

### 2024-05-23

Converted the full-sized images that the optimized post images link to from png to jpeg. Shout out to [Tiffany White](https://www.tiffwhite.me) for noticing some slow-loading gigantic pngs!

### 2024-04-08

Updated home page so that link posts show a link in front of the title. The post title on the home page still links to the blog post page, and then the title on the blog post page itself links to the external site. Maybe this is confusing, I don't know.

### 2024-03-28

I changed the light theme quite a bit and also revamped the [/uses](/uses) page completely.

### 2024-03-04

Added and styled this site changelog. Added Articles Worth Reading and Newsletters sections to Links page.

### 2024-02-06

Added Cool Site Spotlight to Links page.

### 2024-02-05

Changed light theme colors.

### 2024-01-09

Implemented [rehype-accessible-emojis - npm](https://www.npmjs.com/package/rehype-accessible-emojis) to make emoji accessible.

### 2024-01-07

Revamped the dark theme to make it nicer and easier on the eyes.

### 2024-01-06

Added the [/links](/links) page! Also added auto-timestamp generation for links page, now page, uses page, and pins page..

### 2024-01-05

Implemented [remarkjs/remark-toc: plugin to generate a table of contents (TOC)](https://github.com/remarkjs/remark-toc) for auto-TOC generation in blog posts if desired.

### 2024-01-04

Added a [/now](/now) page!

### 2023-12-27

Completely revamped the site menu and added font smoothing.

### 2023-12-23

Added Fathom analytics.

### 2023-12-12

Upgraded to Astro 4.

### 2023-09-07

Finished conversion to Astro 3.

### 2023-05-01

Redesign! New persistent side menu instead of header menu, some theme colors with both dark and light modes.

[{{<img src="posts/AboutMe20240619-0F4953B3-E481-40C1-8754-8B9BE3686F44.png" alt="Site with persistent side menu" />}}](/images/posts/AboutMe20240619-0F4953B3-E481-40C1-8754-8B9BE3686F44.jpg)

[{{<img src="posts/MenuNew-3E56C990-7E39-4697-A776-5214ED13CCAE.png" alt="New persistent side menu" />}}](/images/posts/MenuNew-3E56C990-7E39-4697-A776-5214ED13CCAE.jpg)

The previous menu was an iteration of a long-used header menu and looked like this:

[{{<img src="posts/MenuOld-3E56C990-7E39-4697-A776-5214ED13CCAE.png" alt="Site with persistent side menu" />}}](/images/posts/MenuOld-3E56C990-7E39-4697-A776-5214ED13CCAE.jpg)

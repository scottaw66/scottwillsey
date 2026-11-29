+++
title = "Claude brew-vetting-skill"
description = "Fear and loathing of package supply chains, now applied to Homebrew: a Claude Code skill that vets updates before you install them."
date = 2026-11-28T00:10:00-08:00
slug = "claude-brew-vetting-skill"
[taxonomies]
tags = ["ai", "automation", "mac", "terminal"]
[extra]
display_date = "Saturday, 28 Nov 2026"
rfc2822_date = "Sat, 28 Nov 2026 08:10:00 GMT"
display_title = "Claude Brew-Vetting-Skill"
+++

As I stated way back in October of this year in my post [The Great npm Purge of 2026](https://scottwillsey.com/the-great-npm-purge-of-2026/), I believe the best default attitude towards package supply chains is extreme skepticism, bordering on fear and loathing. As such, I worked actively to reduce the number of npm packages in my workflows.

I've gone even further with my bordering-on-fear-and-loathing level of skepticism and created a skill for vetting Homebrew package updates. Behold, [scottaw66/brew-vetting-skill: A Claude Code skill that vets Homebrew updates for supply-chain risk before you upgrade](https://github.com/scottaw66/brew-vetting-skill).

This version is a generic version of the skill I run on my Macs, which has several personal preference and system related references. It also leaves open the question of how to make your own github token available to it, which is needed because even when reading public repos, Github will rate limit you if it can't identify you. Personally, I have mine in a very small 1Password vault that Claude can access, separate from my other vaults.

Because this is the purposely generic version of the skill and I use my personalized version, it will require me to remember to try to give it any useful changes I make to mine. I'll do my best to.

The way it works is that you run `!brew update` inside claude code, it runs `brew update` and then loads the skill and vets available packages. It then creates a go/no-go list for you, and more detailed reasoning and findings below it.

[{{<img src="posts/BrewUpdateInsideClaudeCode-09f429be-1fc3-4241-b313-f6e69bc28a55.png" alt="BrewUpdateInsideClaudeCode" />}}](/images/posts/BrewUpdateInsideClaudeCode-09f429be-1fc3-4241-b313-f6e69bc28a55.jpg)

[{{<img src="posts/BrewUpdateVerdict-09f429be-1fc3-4241-b313-f6e69bc28a55.png" alt="BrewUpdateVerdict" />}}](/images/posts/BrewUpdateVerdict-09f429be-1fc3-4241-b313-f6e69bc28a55.jpg)

In addition, it looks for packages that seemingly nothing references and asks if you want them removed. Because my version is looking at scripts I have in specific locations, this isn't a problem for me, but you may want to ask Claude to remove that if it gets annoying to you.

[{{<img src="posts/RemoveUnused-09f429be-1fc3-4241-b313-f6e69bc28a55.png" alt="RemoveUnused" />}}](/images/posts/RemoveUnused-09f429be-1fc3-4241-b313-f6e69bc28a55.jpg)

Please use this skill as a starting point to work with Claude to tweak it for yourself, modify it heavily to apply to npm packages as well, or whatever works best for you.

Trust no one. Especially software supply chains.

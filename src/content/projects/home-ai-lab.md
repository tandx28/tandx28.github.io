---
title: Home AI Lab
seoTitle: 'Home AI Lab: a self-hosted AI tutor with RAG'
short: 'self-hosted AI tutor'
tagline: A private AI tutor on my own gaming PC. A 20-billion-parameter model runs entirely on the graphics card and answers from my university notes.
tier: featured
order: 3
year: '2026'
role: Solo, with Claude as pair programmer
status: private
stack: [Docker, Ollama, Open WebUI, Tailscale, Python, Bash, WSL 2, RAG]
accent: '#fb923c'
stats:
  - { value: '20B', label: 'parameter model, fully on one GPU' }
  - { value: '358', label: 'curated study files, five modules' }
  - { value: '0', label: 'router ports opened to the internet' }
brief:
  problem: General chatbots do not know my modules, and a tutor that hands over solutions does not teach.
  decision: Host an open model at home, let it search my own notes, and keep answer keys where it cannot see them.
  result: A working tutor that gives hints first, shows its sources and has no per-message cost.
flow:
  title: from my notes to an answer
  steps:
    - [{ name: Obsidian vault, note: Course notes on my laptop }]
    - [{ name: Clean, note: 'Python sorts, labels and removes duplicates' }]
    - [{ name: Sync, note: 'Bash checks the PC, then sends only changed files' }]
    - [{ name: Open WebUI, note: 'Docker on the PC, finds matching passages' }]
    - [{ name: Ollama, note: gpt-oss 20B answers on the GPU }]
network:
  title: how my laptop reaches the PC
  steps:
    - [{ name: Client laptop, note: 'macOS, browser and sync script' }]
    - [{ name: Tailscale, note: 'Encrypted private network, both devices signed in' }]
    - [{ name: Host PC, note: 'Windows, no router ports opened' }]
    - [{ name: Open WebUI, note: 'The only service reachable, behind a login' }]
    - [{ name: Ollama, note: Stays local to the PC }]
---

## Why I built it

I had used AI tools, but never run a model myself. In December 2026 I turned my gaming PC
(RTX 5070 Ti, 16 GB) into a private AI server to learn how language models work from the inside.
I did not train the model. The work is everything around it: hosting, data, retrieval,
automation and security.

Claude drafted most of the scripts and explained new concepts. I set the requirements, deployed
and configured the system, tested it on real data and worked through the failures.

## Clean data first

The first copy of my vault held 782 files, including old backups and automation logs. A Python
script now decides what goes in: 264 lessons and 94 practice questions. It drops duplicates and
admin files, and flags scans it cannot read instead of losing them silently.

Another 42 solution files are kept out of the tutor. **A model cannot reveal a file it cannot see**,
which is safer than asking it nicely in a prompt.

## A sync that fails safely

The sync is the last step of my [nightly study pipeline](/projects/study-vault/). It is built to do
nothing rather than do damage:

- It checks that the PC is reachable before touching anything.
- It stops if too few files were built, because syncing an empty folder would wipe the tutor's knowledge.
- It compares file hashes, so an unchanged vault uploads nothing.
- It logs every run and tells me whether it worked. If the PC is off, the tutor keeps its last good copy.

The API key it uses lives in macOS Keychain, not in the script.

## Private networking, host to client

I wanted the tutor on my laptop anywhere, without putting my home PC on the public internet. Tailscale runs
on both machines and joins them in one encrypted private network, built on WireGuard:

- **Host:** the Windows PC serves Open WebUI from a Docker container. The model runner, Ollama, is not
  exposed to the network.
- **Client:** my MacBook opens the tutor in a browser, and the sync script uses the same private address.
- **No port forwarding.** The router stays closed, so the tutor has no public address to scan or attack.
- **Two gates.** A device must be on my Tailscale network first, and Open WebUI still asks for a login.

## Problems I worked through

- **The tutor searched, then said nothing.** The model was choosing its own search tools and stopping early.
  I made the application always retrieve notes first and raised the context to 16,384 tokens. The cost is
  that every message triggers a search, even a "thanks".
- **Answers leaked into the question bank.** Two quizzes held full worked solutions that their filenames
  did not show. I corrected the rules and rebuilt the bank.

## Why not fine-tune?

My notes change every week. Re-indexing them is quick, and answers can point to the file they came from.
Fine-tuning would be slower to update and could not show its sources.

## What's next

Compare the current model with a compressed Qwen 27B, then train a small reinforcement-learning agent
of my own to play Snake.

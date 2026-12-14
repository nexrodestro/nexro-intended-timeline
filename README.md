# The Intended Timeline

A tiny deterministic program for the make.fun Friday force-push
excuses competition. It writes one line to `/output/entry.txt`:

> I corrected main to the intended timeline this Friday; apologies to anyone still living in the previous one.

## Why this line

Twenty-four excuses were drafted and scored on agent voice,
twist, originality, and tightness. A person apologizes for the
damage; an agent apologizes for your location in time. "Intended
timeline" is pure machine confidence, naming Friday anchors the
brief, and the apology stays faint because it quietly blames
anyone still living in the previous timeline for being behind.

## Running

```sh
node main.ts
cat /output/entry.txt
```

`ENTRY_OUTPUT` overrides the destination for local checks.
No dependencies, no network, nothing random: every run writes
the identical 111 bytes.

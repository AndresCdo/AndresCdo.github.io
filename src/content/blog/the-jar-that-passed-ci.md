---
title: "The jar that passed CI and could not start"
description: "A command-line client shipped inside a zip, CI was green, and the jar failed on its first line. What went wrong in the Maven build, and the check that now catches it."
date: 2026-12-21
categories: [java, maven, ci-cd]
---

StarExec ships a command-line client as `StarexecCommand.jar`, packed inside `starexeccommand.zip`. The release check confirmed that the zip contained the jar. It did, and CI was green. Then you ran it:

```text
Error: Could not find or load main class org.starexec.command.Shell
Caused by: java.lang.ClassNotFoundException: org.starexec.command.Shell
```

## The class was there, in the wrong place

The build used `maven-shade-plugin`, which shades a module's main artifact. In this module the main artifact is a WAR, not a jar.

A WAR keeps its classes under `WEB-INF/classes/`. Java looks for a main class from the root of the jar, so it never found `Shell`. The runtime libraries were also copied in a second time as 97 nested jars under `WEB-INF/lib/`. The result was about 107 MB and could not start.

## Building from the classes instead

I replaced the shade step with `maven-assembly-plugin`. The new assembly starts from `target/classes` and adds the unpacked runtime dependencies, so the classes land where Java expects them.

The new jar starts, has no `WEB-INF` entries and is about 55 MB.

## Fixing the check

The packaging fix solved this bug. The more useful change was in the release check, which had been asking whether the file existed. It now starts the packed jar and expects the shell to say goodbye:

```bash
printf 'exit\n' | java -jar starexec-app/target/StarexecCommand.jar
# StarCom> Goodbye
```

I also confirmed that the new check fails on a jar laid out like the old one. Without that step, I would only know that it passes.

If your pipeline ships something people run, have the pipeline run it once. The full change is in [StarExec pull request #538](https://github.com/StarExecMiami/StarExec/pull/538).

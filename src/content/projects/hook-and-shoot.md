---
title: Hook and Shoot
kind: game
order: 1
summary: A first-person puzzle shooter built for speed. Freeze anything with one gun, hook yourself to it with the other, and find the fastest line through each level.
status: Early prototype, gray-box levels
role: Design and programming
stack: [Godot 4, C#, .NET]
---

Hook and Shoot is a first-person puzzle shooter where speed is the point. Levels are timed, and the fastest routes come from chaining the two guns together in ways the level doesn't spell out.

## The two guns

**Stasis gun.** Fire it at an enemy or object to freeze it in place, moving or not. Fire again to launch it toward wherever you're aiming. Launched things resolve impacts by trait, so a spiked enemy thrown into a shielded one breaks the shield. Some surfaces reflect stasis shots, and a shot that bounces back into you freezes your movement while leaving your aim free, so the next shot dashes you wherever you look.

**Hook gun.** A damage shot by default. Aimed at something already frozen, it pulls you and the target together to meet in the middle. Jump right as you meet for a higher jump with no ground under you, while the object slams straight down on whatever is below.

## Moving around

Double jump, an air dash, and a sink ability: hold it to drop underground, where you can't be hurt, heal slowly, and move at half speed while the camera pulls out to third person. Sink and hook a frozen target at the same time and you swap places with it.

## Where it stands

Movement, both guns, the sink and swap, health and energy, and three enemy types are built and playable in a gray-box test range. The level timer, medals, and puzzle elements are next. The design lives in a single design doc that every mechanic is built from, so each one can be tuned or removed on its own.

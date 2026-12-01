---
title: 'Auto-Drafting Tool for Costuming Bodice'
subtitle: "An online tool to automatically draft a bodice pattern based on a person's measurements using the principles of flat pattern drafting."
date: 2026-3-20 00:00:00
description:
featured_image: '/images/bodice/bodice_thumb.webp'

created_for: 'Theater Studies 234'
status: Live!
complexity: Low
highlights:
  - 
  - 
  -
  - 
  - 

permalink: /Bodice/
layout: wider
grid_width: auto-small
grid_crop: cover
grid_crop_position: top-left

personal:
THE: true
EMB:
DSP: 
PCBD:
FAB:
CS: true
---

<h3> Project Summary </h3>

While taking a theater costume construction class at Duke I became fascinated by the delightfully analog workflow of the costume shop. It was charming how we dictated alterations to a human reporter or stored patterns in manilla envelopes in file cabinets. Despite this, during a unit on drafting a bodice block, I chose to draft my design in adobe illustrator since I was proficient with the software and it seemed more convenient to make a design on my computer and then send it to the large-format printer.

While making my initial bodice design, I found myself appreciating the connections between the drafting process and the .svg format that I was using through illustrator. The .svg format is, well, a Scaleable Vector Graphic, just a collection of vectors (and curves!) that can intelligently respond to manipulation of size, paths, and individual points. When I followed instructions (from the Costume Technician’s Handbook) to draft a bodice to my measurements, the instructions were guiding me through generating & placing points, lines, and curves based on my input measurements.

Hey! Generating lines and curves from inputs? That's just functions!!! I was just plotting functions! This inspired me to actually derive the functions underneath the instructions, then whip up a python program to try and automate the drafting process, which I could check against the bodice I made in illustrator. And the program worked great! With some help from Claude, I wrapped the tool in a nice web interface.

![](/images/bodice/screenshot_2026_12_01_at_2_41_37_pm.webp)

	The current tool, now with many patterns!

Since then, I've added many more pattern options, mostly simple utility things like skirt slopers. It's designed for my personal use, but it's freely accessible (and open source) for anyone interested. It's become a huge help in my process, as I can get a bodice made extremely quickly, often within 15 minutes of measuring someone, allowing me to measure and do the first fitting all in the same appointment.





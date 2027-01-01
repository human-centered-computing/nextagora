# Evidence references — provenance and verification limits

## Public technical sources checked for the discussion

- [Godot official license](https://godotengine.org/license/) describes the MIT license, engine copyright/notice and third-party components; the game assets' own licenses still need checking.
- [Godot stable web export docs](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html): WebAssembly/WebGL 2 Compatibility renderer, GDScript-compatible web-export route, single-thread default, mobile/iOS caveats, web audio limits and optional thread/isolation requirements. No measured compatibility or throughput.
- [Godot physics introduction](https://docs.godotengine.org/en/stable/tutorials/physics/physics_introduction.html): 2D collision facilities and distinction between physics ticks and rendering; physics is not guaranteed deterministic.
- [Godot XR setup](https://docs.godotengine.org/en/stable/tutorials/xr/setting_up_xr.html) and [WebXRInterface](https://docs.godotengine.org/en/stable/classes/class_webxrinterface.html): optional future headset path for presenting the existing 2D canvas, support and session lifecycle; not an implemented or device-tested capability.
- [NASA fact sheet mean diameters](https://nssdc.gsfc.nasa.gov/planetary/factsheet/ves.html) and [NASA JPL scale lesson](https://www.jpl.nasa.gov/edu/resources/lesson-plan/modeling-the-earth-moon-system/) use 12,742 km for Earth; [NASA notes](https://nssdc.gsfc.nasa.gov/planetary/factsheet/planetfact_notes_ves.html) distinguish mean diameter. Do not confuse with equatorial diameter.

## Biology reference candidates supplied by the specialist review

- [Australian Antarctic Program — emperor penguin](https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/)
- [Lake District wildlife educational resources](https://lakedistrict.gov.uk/learning/learning-resources/geography-resources/wildlife/)
- [NOAA Fisheries — green turtle](https://www.fisheries.noaa.gov/species/green-turtle?page=1)
- [Natural History Museum — frogspawn, tadpoles, froglets](https://www.nhm.ac.uk/discover/frogspawn-tadpoles-and-froglets.html)
- [Australian Museum — western clown anemonefish](https://australian.museum/learn/animals/fishes/western-clown-anemonefish-amphiprion-ocellaris-cuvier-1830/)

These are reference links supplied by the specialist, not an assertion that every biological number in the proposed profile table was independently checked against exact species/life stage in this archive. Ant and frog size source validation remains open. No animal simulation implementation or measured human outcome is evidenced.

## Consultation record

[Gemini observed review and limits](../../unassigned/gemini-review.md); exact public-safe question in [round input](../../INPUT.md). [Claude actual external reply](../../unassigned/claude-counter-review.md). [Actual reciprocal Gemini review of Claude](gemini-reciprocal-review.md) (observed by a separate browser assistant; model selector Automatic, serving model unverified). [Subsequent human designer-mode instruction](human-designer-followup.md), separate from AI reviews; [subsequent scene structures / future 2D headset instruction](human-structures-xr-followup.md) is also not yet AI-reviewed. [Internal review provenance](../../unassigned/README.md). No private content, local project files, personal records or credentials were transmitted.

# Internal AI opening · architecture and reliability

**Provenance:** separately gathered internal AI architecture specialist review, relayed by the coordinating assistant; no independent third-party-provider attribution. Exact common-prompt equivalence not asserted.

Use a versioned world manifest and monotonic authoritative epoch/tick. Separate seeded deterministic local ecology reducers from rendered frames. Keep device state local, and shared events narrow: validate relation, region and proximity when applicable server-side rather than trusting client coordinates or population reports. Use compare-and-set versions and idempotent bounded receipts for replay/reconnect; use sparse offline catch-up, avoid explosive simulated time steps or per-entity polling. Distinguish cached/offline world from confirmed live shared state. Server work should be proportional to relevant interactions rather than every movement. No personal child data, microphone/camera dependency or hidden telemetry for the first build.

A Godot 2D web client can implement local collisions/animation and scenes, but does not itself establish shared authoritative multiplayer or scientific ecosystem correctness. Measure CPU, memory, network, device behavior and backend load at pinned scale. Do not assert FPS or cost without reproducible hardware/load evidence.

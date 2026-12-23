# RateBeacon

Independent, read-only FX & clearing rate-card oracle conforming to the Open Agentic Web MVP specification. Serves pinned SHA-256 rate cards and optional live public reference rates over CORS for cross-origin agent workflows such as OpenClear.

- Network name: `ratebeacon`
- Read actions: `list_corridors`, `get_rate_card`, `quote_settlement_rail`, `verify_clearing_seal`
- License: MIT

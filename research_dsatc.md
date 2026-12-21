# DS-ATC (Tohoku, E5) – research notes 2026-12-21 (Sonnet agent, web text)

Sources: https://ja.wikipedia.org/wiki/DS-ATC , https://ja.wikipedia.org/wiki/デジタルATC , https://ja.wikipedia.org/wiki/東北新幹線 , https://trafficnews.jp/post/80459 , https://www.tetsudo.com/column/967/ , https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q1338046528 (anonymous)

Certain (Wikipedia):
- Station stop = two-stage pattern: line speed -> 75 km/h, then 75 -> stop. Below 75 the driver stops by hand. No confirm button (ATC-2's 確認扱い dropped). If the driver does not brake, the pattern stops the train before the end of the route (overrun protection; "50 m past" unverified).
  User 2026-12-21 says station entry is 70 -> sim uses 70 (ENTRY=70). Chiebukuro: brake to about 70, then a pattern going down 1 km/h at a time.
- Following a train: one-stage pattern from top speed to the stop point. On-board database (gradients, curves); position from pulses + transponders.
- ATC brake force varies to follow the pattern smoothly (gradual build-up and release), not a fixed step.
- Display (D-ATC): permitted speed in 5 km/h steps; pattern-approach indication before the ATC brake acts.
- Line speeds: Tokyo-Ueno 110, Ueno-Omiya 130 (since 2021; 115 near Yono-Honmachi, 125 near Kita-Yono), Omiya-Utsunomiya 275, Utsunomiya-Morioka 320, Morioka-Shin-Aomori 260.
Not found: release margin, approach lead time, ATC chime of E5, E5 screen drawing of the limit.

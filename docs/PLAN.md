# Plan — На восемь

Team choice confirmed on 4 December 2026. A dance coach can repeat a difficult eight-count while staying in front of the group.

## Parallel work

| Owner | First task | Acceptance check |
|---|---|---|
| Lead | Install local VoiceOS tool adapter, verify tool selection, integrate and deliver | A Russian command via VoiceOS changes actual playback |
| Backend | Implement the four HTTP endpoints in CONTRACT.md | Play phrase 3 at 75%, save under a name, recall at 100% |
| Frontend | Build one rehearsal screen and audio loop against sample state, then connect HTTP | The phrase and tempo are readable on a projector and the audio loops |
| Product | Supply the original track, validate the scenario, prepare and record demo | 120 BPM, six eight-counts starting at 0, simple movement sequence and Russian demo commands |

Product owns the source audio in `data/`; frontend serves a copy at `/rehearsal.wav`. Frontend can use a temporary track while waiting for the original.

## Live demo

1. Coach demonstrates the step and activates Agent Mode.
2. «Третью восьмёрку на 75 процентов, повторяй». The app highlights phrase 3 and repeats its slowed audio.
3. «Сохрани этот кусок как “поворот”». The preset appears while playback continues.
4. «Поворот в обычном темпе». The same part returns at 100%.

Stretch: wake phrase, tested after the full path works. Backup: a fresh recording of the same working VoiceOS demo.

## Checkpoints (Moscow time)

| By | Outcome |
|---|---|
| 19:25 | VoiceOS sign-in and first tool-call attempt on the lead Mac, with backend and player development in parallel |
| 19:55 | Two real agent tools complete the local scenario |
| 20:20 | Feature freeze. Fix demo failures, then capture the backup and rehearse |
| 20:50 | Code and demo links open outside the team's account and without VPN; live flow and video ready |
| 21:00 | Submit both links. Defense is 2 minutes of demo and 3 minutes of questions |

A working local player is enough to produce the backup video. For submission, use the working project URL or the video URL.

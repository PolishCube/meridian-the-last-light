export default {
  "title": "MERIDIAN",
  "tagline": "The Last Light",
  "opening": "Rae called from the Galley. Her brother Mike is stuck in the Lookout. Try the red tool in that kit!",
  "finale": "A fast clock marked Lumen aboard a minute early. The ship heard the distress call and stopped.\n\nMike taps twice on the cradle. Two knocks come back. “You came back for me.”\n\n“Of course,” says Rae. “You owe me a rematch.” Pip deals four hands of cards and one very small one. The Meridian turns for home.",
  "rooms": [
    {
      "id": "docking-bay",
      "title": "Docking Bay",
      "briefing": "A docking clamp has jammed Mike’s hatch. Through the glass, a tiny light blinks twice. Then twice more.",
      "objective": "Free Mike’s hatch.",
      "entryDialogue": "The manual crank is under that service cover. A tool with a red handle should open it.",
      "requiredRooms": [],
      "activationId": "clamp-crank",
      "hotspots": [
        {
          "id": "clamp-crank",
          "title": "Manual crank",
          "description": "A stiff service cover protects the crank. Its counter already shows 3 marks. A narrow slot will take the multitool.",
          "kind": "device",
          "x": 48,
          "y": 112,
          "width": 180,
          "height": 210,
          "requiredItemId": "multitool",
          "activationText": "The cover clicks free. Each crank click adds one mark. We can work with that.",
          "afterText": "Start at 3 marks. Each click adds one. The clamps release at 8 marks.",
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "linkage-plate",
          "title": "Linkage plate",
          "description": "An engraved drawing links the crank to the clamps. One click adds one mark. Someone has written 'manual release' beneath it.",
          "kind": "detail",
          "x": 286,
          "y": 130,
          "width": 185,
          "height": 195,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "hatch-marker",
          "title": "Release marker",
          "description": "A clean line cuts through the dust at 8 marks. This is where the clamps release.",
          "kind": "detail",
          "x": 512,
          "y": 142,
          "width": 155,
          "height": 180,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "toolkit",
          "title": "Service toolkit",
          "description": "Most of the kit is empty. A red multitool is still clipped inside. Pip nudges it toward you.",
          "kind": "pickup",
          "x": 110,
          "y": 337,
          "width": 170,
          "height": 76,
          "itemId": "multitool",
          "afterText": "An empty clip marks where the multitool sat. It is in your inventory now.",
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "docking-exit",
          "title": "Lookout",
          "description": "Mike taps on the other side. The docking clamps are pinning his hatch shut.",
          "kind": "exit",
          "x": 690,
          "y": 98,
          "width": 88,
          "height": 172,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "lookout"
        },
        {
          "id": "dock-lift",
          "title": "Galley",
          "description": "The crew lift runs on its own battery.",
          "kind": "exit",
          "x": 322,
          "y": 336,
          "width": 152,
          "height": 77,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "galley"
        }
      ],
      "puzzle": {
        "name": "Manual docking crank",
        "question": "How many clicks release the clamps?",
        "units": "clicks",
        "actionLabel": "Turn crank",
        "hints": [
          "Three marks are already lit. Count how many more you need to reach eight.",
          "Let x be the clicks. In 3 + x = 8, subtract 3 from both sides to find x."
        ],
        "solution": "x = 5",
        "resolution": "The clamps fold away. Three starting marks plus five clicks reach eight (3 + 5 = 8). Mike’s hatch swings open. He’s waving us into the Lookout.",
        "workbench": [
          {
            "equation": "3 + x = 8",
            "caption": "The counter starts at 3. The x tile stands for the marks added by your clicks.",
            "leftLabel": "Counter reading",
            "left": [
              {
                "label": "Start",
                "unknowns": 0,
                "counters": 3
              },
              {
                "label": "Clicks",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "Release target",
            "right": [
              {
                "label": "Release mark",
                "unknowns": 0,
                "counters": 8
              }
            ],
            "review": {
              "dialogue": "The first 3 dots are the marks we started with. Each click added one mark. How many clicks (x) got us to 8?",
              "explanation": "The equals sign (=) means both sides have the same value. If we take 3 away from both sides, they’ll still be equal.",
              "action": "Take away 3"
            }
          },
          {
            "equation": "x = ?",
            "caption": "Take away 3 dots from both sides. Count the dots left to find the clicks.",
            "leftLabel": "Counter reading",
            "left": [
              {
                "label": "Clicks",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "Release target",
            "right": [
              {
                "label": "Count the dots",
                "unknowns": 0,
                "counters": 5
              }
            ],
            "review": {
              "dialogue": "Taking away the 3 starting marks leaves just x on the left. On the right, 8 − 3 = 5. So you needed 5 clicks.",
              "explanation": "Let’s put 5 in place of x to check. 3 + 5 = 8. That’s exactly when Mike’s hatch opened!"
            }
          }
        ],
        "companionReaction": "I’m free! Come up to the Lookout. You’ve got to see what’s knocking back.",
        "reactionSpeaker": "Mike"
      },
      "setupHint": "Try the low service toolkit. Someone left us one useful thing."
    },
    {
      "id": "coolant-lab",
      "title": "Coolant Lab",
      "briefing": "Frost creeps over the pipes. A brass key is frozen inside the pump's service case.",
      "objective": "Restart the coolant pump.",
      "entryDialogue": "The radio cable is frozen solid. Get warm coolant moving so we can hear who’s calling.",
      "requiredRooms": [
        "docking-bay"
      ],
      "activationId": "blue-pump",
      "hotspots": [
        {
          "id": "blue-pump",
          "title": "Blue pump",
          "description": "Blue has 5 litres left. A loose hose clip keeps the pump offline. Its reset asks how much coolant Blue held before the transfer.",
          "kind": "device",
          "x": 48,
          "y": 112,
          "width": 180,
          "height": 210,
          "requiredItemId": "multitool",
          "activationText": "The clip grips the hose. No leaks. Now tell the reset how much Blue started with.",
          "afterText": "Blue has 5 litres left after sending 3 litres to Amber. Nothing spilled.",
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "batch-log",
          "title": "Transfer log",
          "description": "Before the shutdown, all the coolant was in Blue. Amber caught everything that left Blue. Nothing was spilled.",
          "kind": "detail",
          "x": 286,
          "y": 130,
          "width": 185,
          "height": 195,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "amber-meter",
          "title": "Amber tank",
          "description": "Amber's glass tube holds 3 litres. The transfer arrow points here from Blue.",
          "kind": "detail",
          "x": 512,
          "y": 142,
          "width": 155,
          "height": 180,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "key-case",
          "title": "Pump service case",
          "description": "The thawed case slides open. A brass calibration key carries the shield rack's three-notch symbol.",
          "kind": "pickup",
          "x": 110,
          "y": 337,
          "width": 170,
          "height": 76,
          "itemId": "calibration-key",
          "afterText": "The service case is empty. You picked up the calibration key.",
          "consumeItem": false,
          "availableAfterSolved": true,
          "lockedText": "Ice seals the service case. The brass key is visible through the lid. Warm coolant should free it."
        },
        {
          "id": "coolant-exit",
          "title": "Workshop passage",
          "description": "A short passage leads to the shield workshop. The radio's power cable runs that way.",
          "kind": "exit",
          "x": 690,
          "y": 98,
          "width": 88,
          "height": 172,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "shield-workshop"
        }
      ],
      "puzzle": {
        "name": "Blue pump reset",
        "question": "How many litres did Blue start with?",
        "units": "litres",
        "actionLabel": "Restart pump",
        "hints": [
          "Imagine pouring the coolant in Amber back into Blue.",
          "Let x be the starting litres. In x − 3 = 5, add 3 to both sides to undo the transfer."
        ],
        "solution": "x = 8",
        "resolution": "Warmth returns to the pipes. Eight starting litres minus three transferred leaves five (8 − 3 = 5). The service case thaws. A shutdown report flashes RECOVERY HOLD. 'Someone stopped us on purpose,' Pip says.",
        "workbench": [
          {
            "equation": "x = 5 + 3",
            "caption": "To undo the transfer, add the 3 moved litres back to the 5 left in Blue.",
            "leftLabel": "Before transfer",
            "left": [
              {
                "label": "Starting volume",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "After transfer",
            "right": [
              {
                "label": "Blue",
                "unknowns": 0,
                "counters": 5
              },
              {
                "label": "Amber",
                "unknowns": 0,
                "counters": 3
              }
            ]
          },
          {
            "equation": "x = ?",
            "caption": "Put the two piles together. Count the litres Blue started with.",
            "leftLabel": "Before transfer",
            "left": [
              {
                "label": "Starting volume",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "Litres together",
            "right": [
              {
                "label": "Count the dots",
                "unknowns": 0,
                "counters": 8
              }
            ]
          }
        ],
        "companionReaction": "The ship stopped for a rescue! Grab the brass key. It fits the radio’s battery rack in the workshop.",
        "reactionSpeaker": "Rae"
      },
      "pickupHint": "The service case has thawed. Take the brass key before you go.",
      "entrySpeaker": "Rae"
    },
    {
      "id": "shield-workshop",
      "title": "Shield Workshop",
      "briefing": "The radio draws power from this rack. Three empty trays wait behind a brass calibration socket.",
      "objective": "Power the radio.",
      "entryDialogue": "I can see the flashes, but the radio’s dead. Can you get those three battery trays working?",
      "requiredRooms": [
        "docking-bay"
      ],
      "activationId": "battery-rack",
      "hotspots": [
        {
          "id": "battery-rack",
          "title": "Battery rack",
          "description": "Three empty battery trays feed the radio. A three-notch key socket locks the loader. Every tray must receive the same number of cells.",
          "kind": "device",
          "x": 48,
          "y": 112,
          "width": 180,
          "height": 210,
          "requiredItemId": "calibration-key",
          "activationText": "The key fits. The loader wakes up and waits for a cell count per tray.",
          "afterText": "The loader is unlocked. Share all 12 reserve cells equally across the three trays.",
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "tray-schematic",
          "title": "Tray schematic",
          "description": "The drawing shows three identical trays. A note says to fill each one equally, using every reserve cell.",
          "kind": "detail",
          "x": 286,
          "y": 130,
          "width": 185,
          "height": 195,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "reserve-cells",
          "title": "Reserve cells",
          "description": "Twelve battery cells sit in a tidy reserve rack. The glass cover is connected to the loader.",
          "kind": "detail",
          "x": 512,
          "y": 142,
          "width": 155,
          "height": 180,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "shield-exit",
          "title": "Array passage",
          "description": "The receiver is beyond this door. Its status strip is waiting for power.",
          "kind": "exit",
          "x": 690,
          "y": 98,
          "width": 88,
          "height": 172,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "signal-array"
        }
      ],
      "puzzle": {
        "name": "Battery tray loader",
        "question": "How many cells go in each tray?",
        "units": "cells per tray",
        "actionLabel": "Load trays",
        "hints": [
          "Picture sharing the cells one at a time across the three trays.",
          "Let x be the cells in one tray. Since 3x = 12, divide both sides by 3."
        ],
        "solution": "x = 4",
        "resolution": "Four cells slide into each tray. All twelve are used (3 × 4 = 12). The radio crackles awake. Under the static, a small voice repeats the same broken phrase. Pip turns toward the array.",
        "workbench": [
          {
            "equation": "3x = 12",
            "caption": "Each x tile stands for the cells in one tray. The trays share all 12 cells evenly.",
            "leftLabel": "Battery trays",
            "left": [
              {
                "label": "Tray 1",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Tray 2",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Tray 3",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "Reserve rack",
            "right": [
              {
                "label": "Battery cells",
                "unknowns": 0,
                "counters": 12
              }
            ],
            "review": {
              "dialogue": "To power the radio, you shared 12 cells equally among 3 trays. This time, x stands for the number of cells in one tray.",
              "explanation": "Each dot is one cell. The trays hold x + x + x cells in all. We write that as 3x, which means 3 times x.",
              "action": "Share the 12 cells equally"
            }
          },
          {
            "equation": "3x = 12",
            "caption": "Make three equal piles on the right, one for each tray.",
            "leftLabel": "Battery trays",
            "left": [
              {
                "label": "Tray 1",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Tray 2",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Tray 3",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "Equal shares",
            "right": [
              {
                "label": "Pile 1",
                "unknowns": 0,
                "counters": 4
              },
              {
                "label": "Pile 2",
                "unknowns": 0,
                "counters": 4
              },
              {
                "label": "Pile 3",
                "unknowns": 0,
                "counters": 4
              }
            ],
            "review": {
              "dialogue": "Match each tray to a pile of cells. If we know how many cells are in one pile, we know x.",
              "explanation": "Divide both sides by 3. That gives us one tray on the left and one pile of cells on the right.",
              "action": "Look at one tray"
            }
          },
          {
            "equation": "x = ?",
            "caption": "Keep one tray and its matching share. Count the cells in that share.",
            "leftLabel": "One tray",
            "left": [
              {
                "label": "Cells per tray",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "One share",
            "right": [
              {
                "label": "Count the dots",
                "unknowns": 0,
                "counters": 4
              }
            ],
            "review": {
              "dialogue": "Count the dots in one pile. 12 ÷ 3 = 4, so you put 4 cells in each tray. Let’s check all three trays. 4 + 4 + 4 = 12.",
              "explanation": "Five clicks and four cells per tray. Each time, you found the number that made both sides equal. That’s algebra!"
            }
          }
        ],
        "companionReaction": "I heard a voice! Tune the receiver in the Signal Array. I think I know who it is.",
        "reactionSpeaker": "Mike"
      },
      "setupHint": "The rack needs the brass key from Coolant's service case. It has the matching three-notch symbol.",
      "entrySpeaker": "Mike"
    },
    {
      "id": "signal-array",
      "title": "Signal Array",
      "briefing": "The radio is alive. Under the static, a repeating signal sounds almost like a knock.",
      "objective": "Decode the unknown beacon.",
      "entryDialogue": "Two matching bursts, then a pause. It’s like the game we play with the lights at bedtime.",
      "requiredRooms": [
        "shield-workshop"
      ],
      "hotspots": [
        {
          "id": "burst-trace",
          "title": "Burst trace",
          "description": "The beacon sends two bursts. Both contain the same number of pulses. The receiver needs the length of one burst.",
          "kind": "detail",
          "x": 48,
          "y": 112,
          "width": 180,
          "height": 210,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "receiver",
          "title": "Beacon receiver",
          "description": "Two starter pulses and two equal bursts make 14 pulses in all.",
          "kind": "device",
          "x": 286,
          "y": 130,
          "width": 185,
          "height": 195,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "pulse-recorder",
          "title": "Pulse recorder",
          "description": "Fourteen lights mark the whole signal. The first two are labelled START. The rest belong to the two matching bursts.",
          "kind": "detail",
          "x": 512,
          "y": 142,
          "width": 155,
          "height": 180,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "signal-exit",
          "title": "Cargo passage",
          "description": "The cargo hold keeps the ship's survey equipment and its launch records.",
          "kind": "exit",
          "x": 690,
          "y": 98,
          "width": 88,
          "height": 172,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "cargo-hold"
        }
      ],
      "puzzle": {
        "name": "Beacon receiver",
        "question": "How many pulses are in one burst?",
        "units": "pulses per burst",
        "actionLabel": "Tune receiver",
        "hints": [
          "Take away the two starter pulses. Split the remaining pulses into two equal bursts.",
          "Let x be the pulses in one burst. From 2x + 2 = 14, subtract 2 from both sides, then divide by 2."
        ],
        "solution": "x = 6",
        "resolution": "Two bursts of six and two starter pulses match fourteen (2 × 6 + 2 = 14). The receiver clears. 'LUMEN. REQUEST RECOVERY. PLEASE DON'T LEAVE.' Pip goes very still. 'That's one of ours.'",
        "workbench": [
          {
            "equation": "2x + 2 = 14",
            "caption": "The signal has two equal bursts and two starter pulses.",
            "leftLabel": "Beacon signal",
            "left": [
              {
                "label": "Burst 1",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Burst 2",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Starter",
                "unknowns": 0,
                "counters": 2
              }
            ],
            "rightLabel": "Recorded pulses",
            "right": [
              {
                "label": "All pulses",
                "unknowns": 0,
                "counters": 14
              }
            ]
          },
          {
            "equation": "2x = 12",
            "caption": "Remove the two starter pulses from both sides. The remaining pulses belong to the bursts.",
            "leftLabel": "Beacon signal",
            "left": [
              {
                "label": "Burst 1",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Burst 2",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "Recorded pulses",
            "right": [
              {
                "label": "Burst pulses",
                "unknowns": 0,
                "counters": 12
              }
            ]
          },
          {
            "equation": "x = ?",
            "caption": "Split both sides into two equal parts. Count the pulses in one burst.",
            "leftLabel": "One burst",
            "left": [
              {
                "label": "Pulses per burst",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "One share",
            "right": [
              {
                "label": "Count the dots",
                "unknowns": 0,
                "counters": 6
              }
            ]
          }
        ],
        "companionReaction": "That’s Lumen! But the log says everyone’s aboard. Check the cradle in Cargo.",
        "reactionSpeaker": "Rae"
      },
      "entrySpeaker": "Mike"
    },
    {
      "id": "cargo-hold",
      "title": "Cargo Hold",
      "briefing": "Lumen should be in its cradle. Two smudged berth numbers are the last legible entries in the cargo list.",
      "objective": "Find Lumen's cradle.",
      "entryDialogue": "I saved Lumen a seat for our rematch. Check the cradle. Our little survey buoy should be in there!",
      "requiredRooms": [
        "signal-array"
      ],
      "hotspots": [
        {
          "id": "manifest",
          "title": "Cargo manifest",
          "description": "Two berth numbers have rubbed away. Their sum is still readable. Together, they make 15.",
          "kind": "detail",
          "x": 48,
          "y": 112,
          "width": 180,
          "height": 210,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "berth-selector",
          "title": "Berth selector",
          "description": "Two consecutive berth numbers add to 15. Lumen’s cradle is in the lower berth.",
          "kind": "device",
          "x": 286,
          "y": 130,
          "width": 185,
          "height": 195,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "storage-map",
          "title": "Storage map",
          "description": "LUMEN CRADLE comes first. RECEIVER is in the next berth, one number higher. Pip's tiny paint mark sits beside Lumen's name.",
          "kind": "detail",
          "x": 512,
          "y": 142,
          "width": 155,
          "height": 180,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "tether-locker",
          "title": "Cradle locker",
          "description": "The cradle is empty. Its locker holds a recovery tether and an automatic launch slip. The slip's clock runs a minute fast. The return box says ABOARD, but nobody signed it.",
          "kind": "pickup",
          "x": 110,
          "y": 337,
          "width": 170,
          "height": 76,
          "itemId": "tether",
          "afterText": "The tether has been taken. The copied launch slip records an automatic release. Its clock runs a minute fast. The ABOARD entry has no signature.",
          "consumeItem": false,
          "availableAfterSolved": true,
          "lockedText": "The cradle locker is sealed. Its faded label points you to the berth selector."
        },
        {
          "id": "cargo-exit",
          "title": "Reactor passage",
          "description": "The recovery winch runs from the reactor's reserve circuit. Take the tether with you.",
          "kind": "exit",
          "x": 690,
          "y": 98,
          "width": 88,
          "height": 172,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "reactor-core"
        }
      ],
      "puzzle": {
        "name": "Cradle berth selector",
        "question": "Which berth holds the buoy cradle?",
        "units": "berth number",
        "actionLabel": "Open cradle locker",
        "hints": [
          "The receiver's number is one more than the cradle's. Take away that extra one and split the rest in two.",
          "Let x be the cradle's number. In x + (x + 1) = 15, subtract 1 from both sides, then divide by 2."
        ],
        "solution": "x = 7",
        "resolution": "The selector opens berth 7. Its neighbour is 8, and 7 + 8 = 15. Lumen's cradle is empty. A recovery tether waits in the locker. Pip touches the unsigned return slip. 'The list says aboard. The light outside says otherwise.'",
        "workbench": [
          {
            "equation": "x + (x + 1) = 15",
            "caption": "The cradle's berth number is x. The next berth is x plus one extra dot.",
            "leftLabel": "Two neighbours",
            "left": [
              {
                "label": "Cradle berth",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Receiver berth",
                "unknowns": 1,
                "counters": 1
              }
            ],
            "rightLabel": "Manifest total",
            "right": [
              {
                "label": "Both numbers",
                "unknowns": 0,
                "counters": 15
              }
            ]
          },
          {
            "equation": "2x = 14",
            "caption": "Take away the extra dot from both sides. The two berth groups now match.",
            "leftLabel": "Equal groups",
            "left": [
              {
                "label": "Cradle berth",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Receiver − 1",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "Remaining total",
            "right": [
              {
                "label": "Matching groups",
                "unknowns": 0,
                "counters": 14
              }
            ]
          },
          {
            "equation": "x = ?",
            "caption": "Split both sides in half. Count the dots for the cradle's berth number.",
            "leftLabel": "Lower number",
            "left": [
              {
                "label": "Cradle berth",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "One share",
            "right": [
              {
                "label": "Count the dots",
                "unknowns": 0,
                "counters": 7
              }
            ]
          }
        ],
        "companionReaction": "The light’s drifting under the wing. Get the tether from the locker. We’ll need the winch in the Reactor Core.",
        "reactionSpeaker": "Mike"
      },
      "pickupHint": "Take the tether from Lumen's locker. The winch has the same locking hook.",
      "entrySpeaker": "Rae"
    },
    {
      "id": "reactor-core",
      "title": "Reactor Core",
      "briefing": "Beyond the window, Lumen's little lamp is still blinking. The recovery winch needs a tether and balanced power.",
      "objective": "Bring Lumen home.",
      "entryDialogue": "We need a spotter, a pilot and someone at the winch. That last one’s you.",
      "requiredRooms": [
        "cargo-hold"
      ],
      "activationId": "recovery-winch",
      "hotspots": [
        {
          "id": "ignition-blueprint",
          "title": "Ignition circuit",
          "description": "Ignition uses two matching power modules and 2 extra power units. Each module provides the same unknown amount.",
          "kind": "detail",
          "x": 48,
          "y": 112,
          "width": 180,
          "height": 210,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "recovery-winch",
          "title": "Recovery winch",
          "description": "An empty hook socket waits for the recovery tether. The winch runs when ignition and reserve supply equal total power.",
          "kind": "device",
          "x": 286,
          "y": 130,
          "width": 185,
          "height": 195,
          "requiredItemId": "tether",
          "activationText": "The tether locks in. Lumen has a way home. Now match the circuit readings.",
          "afterText": "Match two modules plus 2 units to one identical module plus 11 units.",
          "consumeItem": true,
          "availableAfterSolved": false
        },
        {
          "id": "reserve-meter",
          "title": "Reserve circuit",
          "description": "Reserve uses one power module and 11 extra units. Its module is identical to the two on ignition. The totals must match.",
          "kind": "detail",
          "x": 512,
          "y": 142,
          "width": 155,
          "height": 180,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "reactor-exit",
          "title": "Service passage",
          "description": "This passage leads back to the cargo hold.",
          "kind": "exit",
          "x": 690,
          "y": 98,
          "width": 88,
          "height": 172,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "cargo-hold"
        }
      ],
      "puzzle": {
        "name": "Recovery winch circuits",
        "question": "How many units must each module give?",
        "units": "units per module",
        "actionLabel": "Start recovery winch",
        "hints": [
          "Picture taking one matching module away from each side. Then take two dots away from each side.",
          "Let x be the power per module. In 2x + 2 = x + 11, subtract x from both sides to get x + 2 = 11."
        ],
        "solution": "x = 9",
        "resolution": "Both circuits reach twenty units (2 × 9 + 2 = 9 + 11 = 20). Mike calls the distance. Rae matches Lumen’s drift. Your tether catches and the winch brings Lumen home.",
        "workbench": [
          {
            "equation": "2x + 2 = x + 11",
            "caption": "Each x tile stands for the power from one module. The dots are extra power units.",
            "leftLabel": "Ignition",
            "left": [
              {
                "label": "Modules",
                "unknowns": 2,
                "counters": 0
              },
              {
                "label": "Extra power",
                "unknowns": 0,
                "counters": 2
              }
            ],
            "rightLabel": "Reserve",
            "right": [
              {
                "label": "Module",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Extra power",
                "unknowns": 0,
                "counters": 11
              }
            ]
          },
          {
            "equation": "x + 2 = 11",
            "caption": "Take away one matching module from both sides.",
            "leftLabel": "Ignition",
            "left": [
              {
                "label": "Module",
                "unknowns": 1,
                "counters": 0
              },
              {
                "label": "Extra power",
                "unknowns": 0,
                "counters": 2
              }
            ],
            "rightLabel": "Reserve",
            "right": [
              {
                "label": "Extra power",
                "unknowns": 0,
                "counters": 11
              }
            ]
          },
          {
            "equation": "x = ?",
            "caption": "Take away two dots from both sides. Count the units for one module.",
            "leftLabel": "Ignition",
            "left": [
              {
                "label": "Module",
                "unknowns": 1,
                "counters": 0
              }
            ],
            "rightLabel": "Reserve",
            "right": [
              {
                "label": "Count the dots",
                "unknowns": 0,
                "counters": 9
              }
            ]
          }
        ],
        "companionReaction": "Lumen is back in its cradle. The bridge has released the flight record.",
        "requiredCrew": [
          "mike",
          "rae"
        ]
      },
      "setupHint": "The recovery tether is in Lumen's cradle locker. We can go back for it."
    },
    {
      "id": "lookout",
      "title": "Lookout",
      "briefing": "Mike is tapping two fingers against the glass. Far below the ship, a pinprick of gold answers him.",
      "objective": "Talk to Mike.",
      "entryDialogue": "That’s Mike by the telescope. An extra pair of eyes would help us track that light.",
      "requiredRooms": [
        "docking-bay"
      ],
      "hotspots": [
        {
          "id": "mike",
          "title": "Mike",
          "description": "You got the hatch open! I’ll track that light. Tell my sister Rae I’m safe. She’s in the Galley.",
          "kind": "character",
          "x": 276,
          "y": 82,
          "width": 185,
          "height": 248,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "scope",
          "title": "Telescope",
          "description": "The lens is trained on a tiny glint below the port wing. Every time it drifts, Mike nudges the scope to follow it.",
          "kind": "detail",
          "x": 57,
          "y": 111,
          "width": 194,
          "height": 202,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "knocks",
          "title": "Signal strip",
          "description": "Two taps, a pause, two taps. An old strip of tape under the display reads “Anyone there?” in Mike’s handwriting.",
          "kind": "detail",
          "x": 494,
          "y": 165,
          "width": 167,
          "height": 154,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "lookout-exit",
          "title": "Galley",
          "description": "Rae is in the Galley.",
          "kind": "exit",
          "x": 690,
          "y": 98,
          "width": 88,
          "height": 172,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "galley"
        },
        {
          "id": "lookout-lift",
          "title": "Docking Bay",
          "description": "The crew lift runs on its own battery.",
          "kind": "exit",
          "x": 322,
          "y": 336,
          "width": 152,
          "height": 77,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "docking-bay"
        }
      ]
    },
    {
      "id": "galley",
      "title": "Galley",
      "briefing": "A game of cards lies abandoned. Rae, the pilot, has pulled the emergency steering controls out of the table.",
      "objective": "Check on Rae.",
      "entryDialogue": "Rae can hold the ship steady from here. Let’s see what she needs.",
      "requiredRooms": [],
      "activationId": "rae",
      "hotspots": [
        {
          "id": "rae",
          "title": "Rae",
          "description": "I can steer from here. Could you fetch my blue space inhaler? I left it in the lit cabinet in Med Bay.",
          "kind": "character",
          "x": 283,
          "y": 79,
          "width": 180,
          "height": 254,
          "requiredItemId": "inhaler",
          "activationText": "Thanks! I’ve got the helm. I’ll keep us steady when you reel in that light.",
          "afterText": "I’ve got my inhaler and both hands on the helm. I’ll hold us steady for the winch.",
          "consumeItem": true,
          "availableAfterSolved": false
        },
        {
          "id": "cards",
          "title": "Card game",
          "description": "Five hands of cards. One is the size of a postage stamp. A score sheet reads “Rae 3, Lumen 19”.",
          "kind": "detail",
          "x": 59,
          "y": 180,
          "width": 200,
          "height": 147,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "helm",
          "title": "Spare helm",
          "description": "The emergency controls fold out of the breakfast bar. Someone has wedged a biscuit in the cup holder.",
          "kind": "detail",
          "x": 486,
          "y": 136,
          "width": 176,
          "height": 180,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "galley-exit",
          "title": "Med Bay",
          "description": "A green cross marks Med Bay.",
          "kind": "exit",
          "x": 690,
          "y": 98,
          "width": 88,
          "height": 172,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "med-bay"
        },
        {
          "id": "galley-lift",
          "title": "Docking Bay",
          "description": "The crew lift runs on its own battery.",
          "kind": "exit",
          "x": 322,
          "y": 336,
          "width": 152,
          "height": 77,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "docking-bay"
        },
        {
          "id": "galley-lab",
          "title": "Coolant Lab",
          "description": "The service lift is clamped shut. Free Mike’s hatch in the Docking Bay first.",
          "kind": "exit",
          "x": 99,
          "y": 336,
          "width": 160,
          "height": 77,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "coolant-lab"
        }
      ]
    },
    {
      "id": "med-bay",
      "title": "Med Bay",
      "briefing": "The beds are neatly made. A green cross glows above a row of personal lockers.",
      "objective": "Find Rae’s inhaler.",
      "entryDialogue": "Rae puts a little yellow star on everything she owns. Look for one in the cabinet.",
      "requiredRooms": [],
      "hotspots": [
        {
          "id": "cabinet",
          "title": "Lit cabinet",
          "description": "A yellow star! The clip on this blue space inhaler is engraved RAE.",
          "kind": "pickup",
          "x": 282,
          "y": 92,
          "width": 206,
          "height": 217,
          "itemId": "inhaler",
          "activationText": "Got it. Take it back through the hatch to Rae in the Galley.",
          "afterText": "An empty clip with a yellow star marks Rae’s spot.",
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "bed",
          "title": "Bunk",
          "description": "A blanket is tucked around a stuffed moon. Its tag says “For anyone far from home”.",
          "kind": "detail",
          "x": 49,
          "y": 163,
          "width": 209,
          "height": 160,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "monitor",
          "title": "Crew monitor",
          "description": "All three human wristbands are aboard. There are no wristbands for the little machines.",
          "kind": "detail",
          "x": 502,
          "y": 117,
          "width": 162,
          "height": 194,
          "consumeItem": false,
          "availableAfterSolved": false
        },
        {
          "id": "med-exit",
          "title": "Galley",
          "description": "The Galley is next door.",
          "kind": "exit",
          "x": 690,
          "y": 98,
          "width": 88,
          "height": 172,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "galley"
        },
        {
          "id": "med-lift",
          "title": "Docking Bay",
          "description": "The crew lift runs on its own battery.",
          "kind": "exit",
          "x": 322,
          "y": 336,
          "width": 152,
          "height": 77,
          "consumeItem": false,
          "availableAfterSolved": false,
          "targetRoomId": "docking-bay"
        }
      ]
    }
  ],
  "items": [
    {
      "id": "multitool",
      "name": "Multitool",
      "description": "A folding driver with a broad red handle. It fits the service covers and hose clips around the ship.",
      "icon": "tool"
    },
    {
      "id": "calibration-key",
      "name": "Calibration key",
      "description": "A small brass key with three notches. The same symbol appears on the shield battery rack.",
      "icon": "key"
    },
    {
      "id": "tether",
      "name": "Recovery tether",
      "description": "A coiled line with a locking hook. The recovery winch has a matching socket.",
      "icon": "tether"
    },
    {
      "id": "inhaler",
      "name": "Space inhaler",
      "description": "A blue inhaler with Rae’s name on the clip. Bring it to her in the Galley.",
      "icon": "inhaler"
    }
  ],
  "completeDialogue": "Lumen is home, and the crew is safe. We can finally set a course of our own.",
  "reviewIntro": "You freed Mike in 5 clicks! In algebra we can write that puzzle as 3 + x = 8. The letter x stands for the number of clicks."
};

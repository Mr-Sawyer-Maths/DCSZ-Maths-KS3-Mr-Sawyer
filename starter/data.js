/* Starter section settings (the teacher's page at starter/).
   How to change this file: open starter/ on the laptop, tap ⚙, make the changes, tap "Copy data.js",
   then paste it over this file on GitHub (or ask a chat to). No student information goes in here.

   classes:  id, name, rotation (Plenty in 20 levels in order; a level can appear twice),
             wheel (ids of the games on this class's wheel), training ({game, from: "YYYY-MM-DD", weeks: 1-4} or null)
   pinHash:  the light PIN on this page, scrambled (the same one as Challenges)
   games:    id, quest (the game's quest in Maths Challenges, if it has one: the class sees it there while it's their training game),
             name, url (optional), rules (shown on the board), print (true if it needs a printed sheet),
             keen (for Keen/KenKen: the puzzle type, e.g. "4de" = 4x4 Easy), train (the training plan: one line per week,
             each with the step and, for Keen, the puzzle types to open that week)
   Plenty in 20 levels are Barton's: Quartz, Opal, Amber, Jade, Topaz, Ruby, Sapphire, Emerald, Pearl, Amethyst, Onyx, Garnet, Diamond. */
window.STARTER_DATA = {
  "pinHash": "98432c45",
  "classes": [
    {
      "id": "y7",
      "name": "Year 7",
      "rotation": [
        "Ruby",
        "Sapphire"
      ],
      "wheel": [
        "clumeral"
      ],
      "training": {
        "game": "kenken",
        "from": "2027-01-04",
        "weeks": 4
      }
    }
  ],
  "games": [
    {
      "id": "clumeral",
      "quest": "clumeral",
      "name": "Clumeral",
      "url": "https://clumeral.com/",
      "rules": "Find the hidden number from 100 to 999.\nRead each clue and cross out digits that can't work.\nWork in your book. One number left in each box? That's your answer."
    },
    {
      "id": "unlabeled",
      "quest": "unlabeled",
      "name": "Unlabeled",
      "url": "https://unlabeled.dev/",
      "rules": "Four charts with no labels.\nUse the clues to work out what each axis shows.\nTalk it through in pairs, then we check together."
    },
    {
      "id": "kenken",
      "quest": "kenken",
      "name": "KenKen",
      "keen": "4de",
      "rules": "Fill the grid with 1 to 4 (or 1 to 5, 1 to 6).\nNo number twice in a row or a column.\nThe numbers in each cage make its target with its sign.\nCopy the grid into your book and solve it.",
      "train": [
        {
          "step": "Day 1: a 3×3 together to learn the rules, then a 4×4 Easy. Single-square cages first, then the row and column rule.",
          "keen": [
            "3de",
            "4de"
          ]
        },
        {
          "step": "4×4 Easy on their own. Ask which cage they started with and why.",
          "keen": [
            "4de"
          ]
        },
        {
          "step": "5×5 Easy.",
          "keen": [
            "5de"
          ]
        },
        {
          "step": "5×5 Easy, or 6×6 Easy on a strong day. Ready for the wheel when most finish a 4×4 in 5 minutes.",
          "keen": [
            "5de",
            "6de"
          ]
        }
      ]
    },
    {
      "id": "countle",
      "quest": "countle",
      "name": "Countle",
      "url": "https://countle.org/",
      "rules": "Make the target.\nUse some of the six numbers, each once, with + − × ÷.\nWrite each step in your book. Exact or closest wins."
    },
    {
      "id": "nerdle",
      "quest": "nerdle",
      "name": "Nerdle",
      "url": "https://www.nerdlegame.com/games/classic-nerdle.html",
      "rules": "Find the hidden calculation in 6 guesses.\nEvery guess must be true.\nGreen: right place. Purple: in it, wrong place. Black: not in it."
    },
    {
      "id": "yohaku",
      "quest": "t-yohaku",
      "name": "Yohaku",
      "url": "https://www.transum.org/Maths/Puzzles/Yohaku/default.asp",
      "rules": "Fill the empty squares.\nEach row and column must make the total at its end, using the sign in the corner (+ or ×).\nFollow any clue under the grid."
    },
    {
      "id": "estimation180",
      "name": "Estimation 180",
      "url": "https://estimation180.com/days-1-20/",
      "rules": "Write three numbers: too low, too high, just right.\nThen the reveal."
    },
    {
      "id": "wodb",
      "name": "Which One Doesn't Belong",
      "url": "https://wodb.ca/",
      "rules": "Pick one that doesn't belong. Write why.\nCan you find a reason for each of the four?"
    },
    {
      "id": "visualpatterns",
      "quest": "visual-patterns",
      "name": "Visual Patterns",
      "url": "https://www.visualpatterns.org/",
      "rules": "Draw the next step.\nHow many in step 10? In step 43?\nCan you write the rule?"
    },
    {
      "id": "between",
      "name": "Between Two Numbers",
      "rules": "Write numbers between the two on the board.\nPut them on the number line.\nFind one nobody else will."
    }
  ]
};

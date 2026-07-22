import type { ChapterDefinition } from "@/lib/game/types";

export const CHAPTERS: ChapterDefinition[] = [
  {
    id: 1,
    title: "Strength",
    unlockCardName: "Strength",
    ruleSummary: "Strength: a wild-suit program worth 11.",
    narrativeText:
      "Hello hacker. We all know you did well in Pacifica Prime, but the world isn't in any big hurry to change for the better. Plenty of super rich scions and underworld gangs have sprung up to fill the local power vacuum. There's still a lot of credits out there hiding behind lethal Firewall and scared billionaires. Don't get me wrong, everyone else in the anarcho syndicalist hacker collective is impressed with your skills. But a utopia ain't no end goal, it's a process. So get hacking. We'll talk again soon.",
    deckAddInstructions: [
      "Shuffle all 4 Knights into your deck.",
    ],
    resultingDeckSize: 58,
  },
  {
    id: 2,
    title: "The Hanged Man",
    unlockCardName: "The Hanged Man",
    ruleSummary: "The Hanged Man: a wild-suit program worth 12.",
    narrativeText:
      "We are working on a solution to this KNIGHT problem. There are rumours going around the collective that the haunts are based on hacker tech. Someone leaked the code that lets us go toe-to-toe with that thick corporate Firewall. Not that it matters, a few more runs and there won't be anyone left in Pacifica Prime hoarding more than their fair share. Keep up the good work, hacker.",
    deckAddInstructions: [
      "Shuffle in Strength [11t] — your reward for winning Chapter 1.",
      "Shuffle in Death [13t].",
    ],
    resultingDeckSize: 60,
  },
  {
    id: 3,
    title: "Temperance",
    unlockCardName: "Temperance",
    ruleSummary: "Temperance: discard to kill any royal, no health check needed.",
    narrativeText:
      "Well, that's the last of the rich of Pacifica Prime. Good job. I can mop up the lesser royals. But don't celebrate too soon, hacker. The collective is working with local communities to ease the transition. Lots of folks can't imagine a world without wealth. Leave that to me, you stick to what you do best.",
    deckAddInstructions: [
      "Shuffle in the Hanged Man [12t] — your reward for winning Chapter 2.",
      "Shuffle in the Devil [15t].",
    ],
    resultingDeckSize: 62,
  },
  {
    id: 4,
    title: "The Tower",
    unlockCardName: "The Tower",
    ruleSummary: "The Tower: discard to swap the positions of two living royals.",
    narrativeText:
      "You're the talk of the collective. First Pacifica Prime, soon the world. We still got a long way to climb, and we gotta get there before this haunt tech gets out of hand.",
    deckAddInstructions: [
      "Shuffle in Temperance [14t] — your reward for winning Chapter 3.",
      "Shuffle in the Star [17t], the Moon [18t], and the Sun [19t].",
    ],
    resultingDeckSize: 66,
  },
  {
    id: 5,
    title: "Judgement",
    unlockCardName: "Judgement",
    ruleSummary: "Judgement: discard to kill any royal, no health check needed.",
    narrativeText:
      "The royals of the world are all running scared, what's left of them anyway. Now the collective wants you to focus on finding the source of that haunt tech. It's pointless if you ask me. With you running around in the matrix the royals won't be a problem for long. But that's out of my hands now.",
    deckAddInstructions: [
      "Shuffle in the Tower [16t] — your reward for winning Chapter 4.",
      "Shuffle in the World [21t].",
    ],
    resultingDeckSize: 68,
  },
  {
    id: 6,
    title: "The Finale",
    ruleSummary: "Win two games in a row to complete the campaign.",
    narrativeText:
      "Hello, hacker. You look surprised. You made a lot of enemies, a lot of real rich people looking to buy their way out of our crusade. You won't believe what they paid me for that haunt code. Enough to live quite comfortably in this new world of ours. You didn't really think this was all going to work, did you? Meet me in the matrix, hacker. I've set up remote servers, haunts, and more proxies than I have digits in my bank account. I think the hacker collective gave you one last righteous program to end me. Let's dance.",
    deckAddInstructions: [
      "Shuffle in Judgement [20t] — your reward for winning Chapter 5.",
      "Add every remaining card in the tarot deck. By the finale your deck should be the complete 78 cards.",
    ],
    resultingDeckSize: 78,
    requiresWinStreak: 2,
  },
];

export function getChapter(id: number): ChapterDefinition | undefined {
  return CHAPTERS.find((chapter) => chapter.id === id);
}

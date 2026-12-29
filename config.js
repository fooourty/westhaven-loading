// Texts of the loading screen. Change what is between the "quotes", save, and upload the file again.
var CONFIG = {
  city: "Westhaven",
  subtitle: "Modern City RP",
  station: "Westhaven FM",
  volume: 0.5,          // how loud the music is: 0 = silent, 1 = as loud as the file. The player's own game volume counts too.
  shuffle: false,       // only for the folder "music": true = every player starts with another song
  tipSeconds: 9,
  button: "Enter the city",
  // Music from YouTube: off. To use it, write ["the letters behind watch?v=", "title on the radio"] between the brackets.
  youtube: [],
  // [ the big letter or word on the sign, what it does ]
  tips: [
    ["J", "opens your inventory"],
    ["O", "opens your wallet: ID, license, cards"],
    ["F4", "shows jobs and the shop"],
    ["F6", "changes your character"],
    ["P", "changes parts of your look"],
    ["/report", "calls the staff"],
    ["/discord", "opens our Discord"],
    ["/taxi", "orders a ride"],
    ["/news", "opens the newspaper"],
    ["/me", "describes what you do"],
    ["Stay in character", "Out of character talk goes in OOC"],
    ["No random killing", "Every fight needs a reason in the story"]
  ]
};

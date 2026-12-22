/* THE ROADMAP. This is the only file you need to edit to change what the page says.

   status:  'done'  built and in the game's code        'now'   being worked on
            'plan'  decided, not started                'idea'  a suggestion, may never happen
   Each area has its own status (how its landmark is drawn) and a list of items, each with its own status.
   fresh: true  marks something that arrives with the next update rather than the last public download.
   A new area with a new id gets a plain signpost until someone builds it a landmark in valley.js. */
window.ROADMAP = {
  updated: '22 December 2026',
  next: '', // name of the coming update, e.g. 'Co-op Update 08'; needed as soon as any line is marked fresh
  play: 'https://github.com/gnomecor-arch/castle-world-play/releases/latest',
  areas: [
    {id: 'hold', name: 'Ashcrown Hold', status: 'done', hook: 'The bell went quiet, the grey blight came back, and you turned up with an axe.', items: [
      ['done', 'The main story: three stolen embers, three shrines, one very large bell'],
      ['done', 'A castle you can walk all over, with a working drawbridge, portcullis and gate'],
      ['done', 'Sieges by the Ashen Pact, with a battering ram and a trebuchet'],
      ['done', 'Three guilds to join: warriors, thieves and assassins'],
      ['done', 'A walk-through palace: great hall, throne, war room, cellars, and a court wizard called Pell the Adequate'],
      ['done', 'The Bell of Ash itself, newly cast in bronze, with three cups waiting for the embers']]},
    {id: 'yard', name: 'The Training Yard', status: 'done', hook: 'Hit things properly, or be hit properly.', items: [
      ['done', 'Swords, axes, maces, spears, daggers, bows and shields'],
      ['done', 'Sneaking past guards who can really see and hear you'],
      ['done', 'Duels between friends, only if you both say yes'],
      ['done', 'Rebuilt melee: aimed swings, charged blows, parries and staggering']]},
    {id: 'town', name: 'Your Own Town', status: 'done', hook: 'Found a town. Discover that people have opinions.', items: [
      ['done', 'Settlers with families, jobs, gossip and beds to go home to'],
      ['done', 'A council, five quarrelling factions, spies, fevers and festivals'],
      ['done', 'Watch duty, walls and raids with real losses'],
      ['done', 'Marry, raise an heir and hand the town on'],
      ['done', 'Vote on town laws at the council'],
      ['idea', 'A family crypt, a written family history and heirlooms to hand down']]},
    {id: 'ember', name: 'The Last Ember', status: 'done', hook: 'Good ale, loud pipes and a man called Fingal who sells nothing illegal.', items: [
      ['done', 'Trading, caravans and prices that change with the valley'],
      ['done', 'A night market and ten feasts through the year'],
      ['done', 'Farming, fishing and running your own business'],
      ['done', 'Murmuring taverns, dripping caves and people who talk out loud, some of them sensibly'],
      ['done', 'A tavern you can walk into, sit down in and regret'],
      ['done', 'Brewing and pipe leaf, with licences, gate searches and hangovers'],
      ['idea', 'More to own: inns, stables and your own company of hired swords']]},
    {id: 'mason', name: "The Builder's Plot", status: 'done', hook: 'From four sticks to four floors.', items: [
      ['done', 'Building in twig, timber, stone and iron'],
      ['done', 'Digging and raising the ground'],
      ['done', 'Ten styles of furniture, plus chests that may be watching you'],
      ['done', 'Put any item down anywhere: sword on the wall, bread on the shelf'],
      ['idea', "The Mason's Bag: drag out whole walls, undo, mirror, and copy a finished house"],
      ['idea', 'Friends fill in a ghost blueprint piece by piece']]},
    {id: 'mine', name: 'The Deep', status: 'done', hook: 'Six layers down. Something is clicking.', items: [
      ['done', 'Six cave layers you can walk through, with ore, floods and cave-ins'],
      ['done', 'Natural cave mouths in the hillsides'],
      ['done', 'The lost dwarven town of Deephold and the Sunken Engine'],
      ['done', 'Mine carts, lifts and tunnel crawlers']]},
    {id: 'water', name: 'Mill and Dam', status: 'done', hook: 'Move a river. Annoy everyone downstream.', items: [
      ['done', 'Rivers that follow the land'],
      ['done', 'Dams that back up lakes and push the river somewhere new'],
      ['done', 'Canals, sluices, watermills and dry summers']]},
    {id: 'slipway', name: "Leonardo's Slipway", status: 'done', hook: 'It flies. We are as surprised as you are.', items: [
      ['done', 'Books to research and print, from anatomy to black powder'],
      ['done', 'The Great Flying Machine, built together in five stages'],
      ['done', 'Hot-air balloon, airship, telescope and spring cart'],
      ['plan', 'More of the notebooks: machines you design and test yourself']]},
    {id: 'folk', name: 'The Strange Folk', status: 'done', hook: 'They were here first. They would like that known.', items: [
      ['done', 'The Ash Troll, who throws rocks and holds grudges'],
      ['done', 'Eight strange folk, from the Stitchling to the Mire Mother, all newly sculpted'],
      ['done', 'The Bellwether of Harrow: a giant ram, a stolen bell, and a story you can end two ways'],
      ['done', 'A bestiary you fill in by watching']]},
    {id: 'stables', name: "Hal's Stables", status: 'done', hook: 'Horses, hounds and hens with strong views.', items: [
      ['done', 'Ride horses and stags, tamed by hand'],
      ['done', 'A loyal wolfhound who follows, stays or guards'],
      ['done', 'Hens, coops and eggs'],
      ['done', 'New models and riding seats, with feet that find the slope']]},
    {id: 'ferry', name: 'The Ferry Landing', status: 'now', hook: 'Playing together. The ferry no longer waits for the host.', items: [
      ['done', 'Host a world and have friends join it'],
      ['done', 'Shared towns, story, building, sieges and gestures'],
      ['done', 'Run your own server: a world your friends can join without you hosting, with a password, kicks, bans and backups'],
      ['now', 'Proving servers over the open internet. So far they have only been tested on one PC']]},
    {id: 'boatyard', name: 'The Boatyard', status: 'plan', hook: 'There is a drawing. There is some string. There is no boat.', items: [
      ['plan', 'Boats you build, then build on'],
      ['plan', 'Horse-drawn carts and wagons']]},
    {id: 'survey', name: "The Surveyor's Field", status: 'plan', hook: 'Pegged out, argued over, not dug yet.', items: [
      ['plan', 'A proper tutorial for new arrivals'],
      ['plan', 'A simple world editor'],
      ['plan', 'Breeding and raising animals from young'],
      ['plan', 'Music out in the world']]},
    {id: 'trouble', name: 'Trouble in the Valley', status: 'plan', hook: 'The wolves ate the sheep. Now a pie costs more than a sword.', items: [
      ['plan', 'Droughts, wolf packs, mine collapses and robbed caravans that change what things cost'],
      ['plan', 'Every village has its own fortunes. Help one and it grows. Ignore it and it rots'],
      ['plan', 'Shop shelves that show what is really in stock'],
      ['plan', 'Fix the trouble, make money from it, or walk away whistling']]},
    {id: 'relics', name: 'Things with a Past', status: 'plan', hook: 'Every sword has a story. Some should not be repeated at dinner.', items: [
      ['plan', 'Name your own gear and engrave it'],
      ['plan', 'Good things remember who made them, who carried them and what they did'],
      ['plan', 'Use an ordinary axe for long enough and it becomes a famous one']]},
    {id: 'memories', name: 'Long Memories', status: 'plan', hook: 'You stole one hen. One. Three weeks ago.', items: [
      ['plan', 'People remember who helped them, who robbed them and who hurt their family'],
      ['plan', 'Names you earn and then have to answer to: the Honest Merchant, the Escaped Convict, the Chicken Thief'],
      ['plan', 'Friendships, debts and feuds that last']]},
    {id: 'together', name: 'Better Together', status: 'plan', hook: 'Many hands make light work. Two hands make an argument.', items: [
      ['plan', 'Side jobs that pay everyone who helped'],
      ['plan', 'Pick up a hurt friend and carry them out'],
      ['plan', 'A saw for two, and loads too heavy for one'],
      ['plan', 'Shared keys for houses and chests']]},
    {id: 'magic', name: 'A Better Tower for Pell', status: 'idea', hook: 'Every spell is two words. Every spell leaves soot.', items: [
      ['idea', 'Four doing-words and four things make sixteen spells: Throw Ember, Hold Bell, Wake Root, Hide Dust'],
      ['idea', 'Magic covers you in soot. Too much and there is An Incident'],
      ['idea', 'Finish a friend’s spell for them and it comes out twice the size']]},
    {id: 'cards', name: 'The Crooked Table', status: 'idea', hook: 'Lose your boots to a hen. In-game coin only, never real money.', items: [
      ['idea', 'Bury the King: lay cards face down on three graves and bluff'],
      ['idea', 'Fowl Play: when the hen turns up, slap the table'],
      ['idea', 'Thirteen Tolls: a dice game about knowing when to stop'],
      ['idea', 'A sixty-card deck where every card is a painting, and each suit joins into one long picture'],
      ['idea', 'Loaded dice, and the brawl that follows']]},
    // the owner's six races. Names, titles and facts come from the concept sheets; how each one plays is not settled, so do not promise it here
    {id: 'races', name: 'The Six Doors', status: 'plan', hook: 'Six peoples, and no two of them agree on a door.', items: [
      ['plan', 'Vaelkin, The Beastblooded: ears, a tail and clawed feet, with wolf, cat, stag or bear in the family. Born trackers'],
      ['plan', 'Thalvari, The Tideborn: gills, fins and webbed hands, at home above and below the waves'],
      ['plan', 'Veyr, The Wingborn: feathered wings, hollow bones and very sharp eyes, from cities built on cliffs'],
      ['plan', 'Ferran, The Forged: brass, ceramic, wood and steel round a glowing core, with limbs you can replace. They are not machines'],
      ['plan', 'Kharuun, The Stoneborn: seven to eight and a half feet of stone skin and crystal. Masters of mining and masonry'],
      ['plan', 'The Myrathi, The Fungal Kin: glowing mushrooms grow on them, and they share what they know by spore']]},
    {id: 'tailor', name: 'Thimble & Daughters', status: 'idea', hook: 'Dress like a duke, smell like a mine.', items: [
      ['idea', 'Hats, masks, spectacles, belts, tattoos and layered cloaks'],
      ['idea', 'Paint your own coat of arms for your cloak, shield and town gate'],
      ['idea', 'Hats for pets. This is not optional']]},
    {id: 'paddock', name: 'The Odd Paddock', status: 'idea', hook: 'Some of them even like you.', items: [
      ['idea', 'Mounts: war goat, riding boar, donkey, and a giant goose that glides'],
      ['idea', 'Pets: cats, more dogs, snakes, and a raven that carries things to friends'],
      ['idea', 'A tame baby mimic: a chest that follows you and bites strangers']]},
    {id: 'hiring', name: 'The Hiring Post', status: 'idea', hook: 'More people with bad ideas.', items: [
      ['idea', 'Dame Ottoline Crake, 84, retired monster hunter'],
      ['idea', 'Brother Oswin, an executioner who faints'],
      ['idea', 'The Goose Auditor. The goose checks the sums'],
      ['idea', 'The Other Lot: four rivals who take your jobs and get them slightly wrong']]},
    {id: 'incident', name: 'An Incident', status: 'idea', hook: 'Some mornings, Pell has done something.', items: [
      ['idea', 'Odd days: low gravity, or everyone’s hat is a hen. Gone by dusk'],
      ['idea', 'Haunt your friends as a ghost until they revive you'],
      ['idea', 'Trial by idiot: a friend must defend you in court'],
      ['idea', 'Village games: cheese rolling, jousting and a serious egg race']]},
    {id: 'underworld', name: 'The Wrong Cellar', status: 'idea', hook: 'You took the second door on the left. Everyone is looking at you.', items: [
      ['idea', 'A fighting ring under the tavern, with bets in game coin'],
      ['idea', 'Break your friends out of gaol'],
      ['idea', 'Jobs to steal one particular thing from one particular person'],
      ['idea', 'Or take a guard’s wage and arrest the lot of them']]},
    {id: 'wounds', name: 'Cuts and Breaks', status: 'idea', hook: 'It is only a scratch. The leg is over there.', items: [
      ['idea', 'Limps, splints, and bandages that show where you were hit'],
      ['idea', 'Scars to keep and lie about'],
      ['idea', 'Healing as a proper trade'],
      ['idea', 'A switch to turn all of it off']]},
    {id: 'painter', name: 'The Painter’s Eye', status: 'idea', hook: 'Hold still. No, stiller. The hen is doing better than you.', items: [
      ['idea', 'A photo mode for showing off'],
      ['idea', 'A card of your character and their deeds, to share with friends'],
      ['idea', 'Server owners can set off a Blood Moon while everyone is peacefully fishing']]}
  ]
};

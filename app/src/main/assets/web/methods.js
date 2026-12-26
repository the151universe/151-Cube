/* The 151 Cube — i cubi e i loro metodi: ciò che si sceglie nel gioco. Scritto a mano; i casi stanno in cases.js.
 * speed, ease: da 1 a 5. Nei testi {D} {U} {F} diventano i colori del cubo, come lo si tiene in mano.
 * Una tappa (stage) è spiegata a parole (words) e/o ha le sue liste di mosse (lists): ogni voce prende i casi di un set
 * di cases.js, tutti o solo quelli scelti (where: campo del caso → valori), con un titolo suo se serve. */
(function (root) {
  'use strict';
  var FACES = 'U = top, D bottom, R right, L left, F front, B back. Alone = clockwise, \' = the other way, 2 = twice.';
  var CUBES = [
    { id: '2x2', name: '2x2', size: 2, scramble: 9,
      help: 'Moves: ' + FACES,
      methods: [
        { id: 'ortega', name: 'Ortega', tag: 'The classic',
          pitch: 'Make one face, then finish in 2 looks.',
          speed: 3, ease: 5, looks: '2 looks', moves: 'about 20', good: 'starting out: easy, already fast',
          stages: [
            { name: 'One face', words: 'Make the {D} face, no move lists needed. Find two {D} corners and put them side by side, then bring in the other two one by one. Only the face counts here, the sides can be mixed. Then turn it to the bottom.' },
            { name: 'Top face', lists: [{ set: 'oll' }] },
            { name: 'Both layers', lists: [{ set: 'pbl' }] }
          ] },
        { id: 'cll', name: 'CLL', tag: 'The step up',
          pitch: 'Build a full layer, then finish in ONE look.',
          speed: 4, ease: 3, looks: '1 look', moves: 'in between', good: 'the next step after Ortega',
          stages: [
            { name: 'One full layer', words: 'Make the {D} face AND its sides matching: a complete first layer. Then turn it to the bottom.' },
            { name: 'Finish in one look', words: 'Look at the top, find the case, and one move list finishes the cube.', lists: [{ set: 'cll' }] }
          ] },
        { id: 'eg', name: 'EG', tag: 'World class',
          pitch: 'Any first face, then finish in ONE look.',
          speed: 5, ease: 1, looks: '1 look', moves: 'about 12', good: 'what the fastest people use',
          stages: [
            { name: 'One face', words: 'Just the {D} face, like Ortega: the sides can be mixed. Then turn it to the bottom.' },
            { name: 'Finish in one look', words: 'Look at the bottom: sides matching = CLL; one matching side (keep it at the back) = EG-1; none = EG-2.',
              lists: [{ set: 'cll', title: 'CLL (bottom layer done)' }, { set: 'eg1' }, { set: 'eg2' }] }
          ] }
      ],
      plan: 'The plan: learn Ortega by heart until each case comes without thinking. Then CLL. EG last: a third of it is CLL, so nothing is wasted.',
      numbers: 'Numbers: speedsolving.com wiki (Ortega ~20 moves, 12 move lists; EG 128 lists, ~12.35 moves).' },

    { id: '3x3', name: '3x3', size: 3, scramble: 20,
      help: 'Moves: ' + FACES + ' A small letter (r) = that face and the middle layer with it. M, E, S = only a middle layer (M turns like L, E like D, S like F). x, y, z = turn the whole cube (x like R, y like U, z like F).',
      methods: [
        { id: 'lbl', name: 'Layer by layer', tag: 'Start here',
          pitch: 'Bottom to top, one layer at a time.',
          speed: 1, ease: 5, looks: '7 small steps', moves: '80 or more', good: 'your first solves',
          stages: [
            { name: 'The cross', words: 'Hold the {U} centre on top. Bring the four {D} edges up around it, one by one: nothing can break yet. Then for each of them: look at its side colour, turn the top until that colour is above the centre of the same colour, and turn that side twice. Four times, and the {D} cross is on the bottom with the sides matching. Keep {D} at the bottom from now on.' },
            { name: 'First layer corners', words: 'Find a corner with {D} on it in the top layer. Turn the top until it is right above its place, between the two centres of its other colours. Hold that place at the front right, look where its {D} sticker points, and do that list. A {D} corner stuck in the bottom layer, wrong: do the first list there and it comes up.',
              lists: [{ set: 'lbl', where: { group: ['corner'] } }] },
            { name: 'Middle layer', words: 'Find an edge in the top layer with no {U} on it. Turn the top until its side colour sits above the centre of the same colour, and hold that at the front. Its top colour tells you where it goes: right or left. An edge stuck in the middle layer, wrong: put any top edge in its place with one of the lists and it comes out.',
              lists: [{ set: 'lbl', where: { group: ['edge'] } }] },
            { name: 'Cross on top', words: 'Look only at the {U} edges on top: a dot, a small L, a line, or the cross already there. Hold it like the picture and do its list. The corners do not matter yet.',
              lists: [{ set: 'cross' }] },
            { name: 'Top face', words: 'Now the {U} corners, with one list: the Sune. Count the corners showing {U} on top. One: hold it at the front left and do Sune (Antisune if your cube looks like that picture). None: hold the cube so the front left corner shows {U} on its left side, do Sune. Two: hold it so the front left corner shows {U} towards you, do Sune. Then count again.',
              lists: [{ set: 'oll3', where: { kind: ['Sune', 'Antisune'] } }] },
            { name: 'Corners in place', words: 'Look at the sides of the top corners. Find a side where both corners show the same colour, hold it on the left, and do the list. No such side: do the list once from anywhere and one appears. All four sides like that: skip this step.',
              lists: [{ set: 'pll', where: { name: ['T'] } }] },
            { name: 'Edges in place', words: 'Last step. Find the side that is already one full colour and hold it at the back. Do the list whose picture matches yours. No finished side: do either list once and one appears.',
              lists: [{ set: 'pll', where: { name: ['Ua', 'Ub'] } }] }
          ] },
        { id: 'cfop2', name: 'CFOP', tag: 'The popular one',
          pitch: 'Cross, pairs, then the last layer in 4 looks.',
          speed: 3, ease: 3, looks: '4 looks for the last layer', moves: 'a few more than Full CFOP', good: 'getting fast without learning 78 lists',
          stages: [
            { name: 'The cross', words: 'The {D} cross, like in Layer by layer, but build it straight on the bottom and try to plan it before your first move.' },
            { name: 'Pairs (F2L)', words: 'Fill the first two layers together. Find a corner and its edge in the top layer, join them, and drop the pair into its place: four pairs. These are the easy drops; everything else is moving the two pieces until your cube looks like one of them.',
              lists: [{ set: 'f2l', where: { group: ['Free Pairs'] } }] },
            { name: 'Top face in 2 looks', words: 'First the cross on top, then one of seven lists finishes the {U} face.',
              lists: [{ set: 'cross' }, { set: 'oll3', where: { group: ['OCLL'] }, title: 'Then the corners' }] },
            { name: 'Last layer in 2 looks', words: 'First the corners: a side where both corners show the same colour goes on the left, then T; no such side, Y. Then the edges, with one of four lists.',
              lists: [{ set: 'pll', where: { name: ['T', 'Y'] }, title: 'Corners first' }, { set: 'pll', where: { name: ['Ua', 'Ub', 'H', 'Z'] }, title: 'Then the edges' }] }
          ] },
        { id: 'cfop', name: 'Full CFOP', tag: 'World class',
          pitch: 'Cross, pairs, then the last layer in just 2 looks.',
          speed: 5, ease: 1, looks: '2 looks for the last layer', moves: 'about 57', good: 'what most of the fastest people use',
          stages: [
            { name: 'The cross', words: 'The {D} cross on the bottom, planned before the first move, in 8 moves or fewer.' },
            { name: 'Pairs (F2L)', words: 'Every way a corner and its edge can sit, each with its fastest drop.', lists: [{ set: 'f2l' }] },
            { name: 'Top face in one look', lists: [{ set: 'oll3' }] },
            { name: 'Last layer in one look', lists: [{ set: 'pll' }] }
          ] },
        { id: 'roux', name: 'Roux', tag: 'The other road',
          pitch: 'Two blocks, the top corners, then only the middle.',
          speed: 5, ease: 2, looks: '1 look for the corners', moves: 'about 48', good: 'few moves and few lists, more thinking',
          stages: [
            { name: 'First block', words: 'Build a block 1 wide, 2 high and 3 long on the bottom left, around the left centre: the bottom left edge first, then the two corner and edge pairs next to it. No move lists: look ahead.' },
            { name: 'Second block', words: 'The same block on the bottom right. Use only the right side, the top and the middle layer, so the first block stays whole.' },
            { name: 'Top corners (CMLL)', words: 'Solve the four top corners in one look. The middle layer and the top edges do not matter yet: they are grey in the pictures.', lists: [{ set: 'cmll' }] },
            { name: 'The last six edges', words: 'Only M (the middle layer) and U are needed now. First turn the six edges the right way up, then solve the top left and top right edges, then the last four in the middle layer.' }
          ] }
      ],
      plan: 'The plan: Layer by layer until you solve it without looking anything up. Then CFOP: its last steps are the ones you already know. Full CFOP comes by swapping lists in one at a time. Roux is another road: fewer moves, more thinking.',
      numbers: 'Numbers: speedsolving.com wiki (Layer by layer 80+ moves; CFOP 57 moves, 78 to 119 move lists; Roux 48 moves, 9 to 42 lists).' }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = CUBES; else root.METHODS = CUBES;
})(this);

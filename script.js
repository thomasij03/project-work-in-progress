const state = {
  knowsAboutClassroom204: false,
  knowsAboutClassroom206: false,
  knowsAboutClassroom208: false,
  knowsAboutStairs: false,
  knowsAboutKid: false,
  knowsAboutCafeteria: false,
  tookCandy: false,
  visited204: false,
  visited206: false,
};

const SCENES = {
  frontofschool: {
    name: "Front of School",
    art: "frontofschool",
    text: "You are standing in front of Henry Haight school.",
    dialogue: "",
    exits: [
      {
        label: "Enter the school",
        to: "hallway",
        reaction: "You push through the front doors.",
      },
    ],
  },

  hallway: {
    name: "Main Hallway",
    art: "hallway",
    text: "You are in the hallway. You see a staircase leading upstairs.",
    exits: function () {
      const options = [];
      if (!state.tookCandy) {
        options.push({
          label: "Go upstairs to classroom 1",
          to: "classroom1",
          reaction: "You head up the stairs.",
        });
      }
      if (state.tookCandy) {
        options.push({
          label: "Go back upstairs to classroom 1",
          to: "classroom1_after",
          reaction: "You head back up.",
        });
      }
      if (state.knowsAboutClassroom204) {
        options.push({
          label: "Go to classroom 204",
          to: "classroom204",
          reaction: "You head down the hall.",
        });
      }
      if (state.knowsAboutClassroom206) {
        options.push({
          label: "Go to classroom 206",
          to: "classroom206",
          reaction: "You head further down the hall.",
        });
      }
      if (state.knowsAboutClassroom208) {
        options.push({
          label: "Go to classroom 208",
          to: "classroom208",
          reaction: "You head down the hall.",
        });
      }
      if (state.knowsAboutStairs) {
        options.push({
          label: "Go down the stairway",
          to: "stairway",
          reaction: "You head down the stairs.",
        });
      }
      return options;
    },
  },

  classroom1: {
    name: "Classroom",
    art: "classroom1",
    character: "teacher1",
    text: "You are in the classroom.",
    dialogue:
      "Teacher: Hi Thomas, welcome to class! For everyone's good work, I am giving out candy!",
    exits: [
      {
        label: "Take the candy bar",
        to: "took_candy",
        reaction: "You reach out and take the candy bar.",
      },
    ],
  },

  took_candy: {
    name: "Classroom",
    art: "classroom1",
    character: "teacher1",
    text: "You are in the classroom.",
    dialogue: "Teacher: Enjoy! It's a Snickers bar!",
    onEnter: function () {
      state.tookCandy = true;
    },
    exits: [
      {
        label: "Eat the candy bar",
        to: "allergy_reaction",
        reaction: "You take a bite...",
      },
    ],
  },

  allergy_reaction: {
    name: "Classroom",
    art: "classroom1",
    character: "teacher1",
    text: "Your throat starts to close up. You are having an allergic reaction!",
    dialogue:
      "Teacher: Oh my goodness, are you allergic to peanuts? You need to get the epipen!",
    onEnter: function () {
      state.knowsAboutClassroom204 = true;
      state.knowsAboutClassroom206 = true;
    },
    exits: [
      {
        label: "Go to the hallway to find the epipen",
        to: "hallway",
        reaction: "You rush out into the hallway.",
      },
    ],
  },

  classroom1_after: {
    name: "Classroom",
    art: "classroom1",
    character: "teacher1",
    text: "You are back in the classroom.",
    dialogue: "Teacher: Go get the epipen right now!",
    exits: [
      {
        label: "Go back to the hallway",
        to: "hallway",
        reaction: "You rush back out.",
      },
    ],
  },

  classroom204: {
    name: "Classroom 204",
    art: "classroom204",
    character: "teacher2",
    text: "You are in classroom 204.",
    dialogue: "Teacher: Hi Thomas, are you okay?",
    onEnter: function () {
      state.visited204 = true;
      if (state.visited204 && state.visited206) {
        state.knowsAboutClassroom208 = true;
      }
    },
    exits: [
      {
        label: "No, I need the epipen. Have you seen it?",
        to: "classroom204_response",
        reaction: "You ask the teacher.",
      },
      {
        label: "Go back to the hallway",
        to: "hallway",
        reaction: "You head back out.",
      },
    ],
  },

  classroom204_response: {
    name: "Classroom 204",
    art: "classroom204",
    character: "teacher2",
    text: "You are in classroom 204.",
    dialogue:
      "Teacher: I think I saw it in the cafeteria. I am not too sure. Look around!",
    exits: [
      {
        label: "Go to the hallway",
        to: "hallway",
        reaction: "You head back out.",
      },
    ],
  },

  classroom206: {
    name: "Classroom 206",
    art: "classroom206",
    character: "teacher3",
    text: "You are in classroom 206.",
    dialogue:
      "Teacher: Oh I am sorry Thomas but I am in the middle of a meeting. Please check back later, I am too busy.",
    onEnter: function () {
      state.visited206 = true;
      if (state.visited204 && state.visited206) {
        state.knowsAboutClassroom208 = true;
      }
    },
    exits: [
      {
        label: "Go back to the hallway",
        to: "hallway",
        reaction: "You walk away annoyed.",
      },
    ],
  },

  classroom208: {
    name: "Classroom 208",
    art: "classroom208",
    character: "teacher4",
    text: "You are in classroom 208.",
    dialogue: "Teacher: Oh my god Thomas, do you have an allergic reaction?",
    exits: [
      {
        label: "Yes, do you know where the epipen is?",
        to: "classroom208_response",
        reaction: "You ask the teacher.",
      },
      {
        label: "Go back to the hallway",
        to: "hallway",
        reaction: "You head back out.",
      },
    ],
  },

  classroom208_response: {
    name: "Classroom 208",
    art: "classroom208",
    character: "teacher4",
    text: "You are in classroom 208.",
    dialogue:
      "Teacher: No, but I have heard it is somewhere in the cafeteria or downstairs.",
    exits: [
      {
        label: "Keep asking questions",
        to: "classroom208_followup",
        reaction: "You press further.",
      },
      {
        label: "Go back to the hallway",
        to: "hallway",
        reaction: "You head back out.",
      },
    ],
  },

  classroom208_followup: {
    name: "Classroom 208",
    art: "classroom208",
    character: "teacher4",
    text: "You are in classroom 208.",
    dialogue:
      "Teacher: Perhaps try the janitor's office, they keep track of everything in this school.",
    onEnter: function () {
      state.knowsAboutStairs = true;
    },
    exits: [
      {
        label: "Go back to the hallway",
        to: "hallway",
        reaction: "You head back out.",
      },
    ],
  },

  stairway: {
    name: "Stairway",
    art: "stairway",
    text: "You start heading down the stairway to the lower floor.",
    dialogue: "",
    exits: [
      {
        label: "Go down the stairs",
        to: "annoying_kid",
        reaction: "You start heading down...",
      },
      {
        label: "Go back to the hallway",
        to: "hallway",
        reaction: "You head back up.",
      },
    ],
  },

  annoying_kid: {
    name: "Stairway",
    art: "stairway",
    character: "kid",
    text: "A kid blocks your path at the bottom of the stairs.",
    dialogue:
      "Kid: Hey Thomas what's up, you want to play right now? It's recess!",
    exits: [
      {
        label: "No I can't play right now",
        to: "kid_no",
        reaction: "You shake your head.",
      },
      {
        label: "I don't care, we should play",
        to: "kid_play",
        reaction: "You hesitate for a second.",
      },
    ],
  },

  kid_no: {
    name: "Stairway",
    art: "stairway",
    character: "kid",
    text: "The kid looks disappointed.",
    dialogue: "Kid: Aww come on! Just for a little bit?",
    exits: [
      {
        label: "I really can't, I need to find something",
        to: "kid_escape",
        reaction: "You try to get past.",
      },
    ],
  },

  kid_play: {
    name: "Stairway",
    art: "stairway",
    character: "kid",
    text: "The kid lights up.",
    dialogue: "Kid: Sure, I have to go to the bathroom first though!",
    exits: [
      {
        label: "Okay, I'll meet you there!",
        to: "kid_escape",
        reaction: "You agree and slip away.",
      },
    ],
  },

  kid_escape: {
    name: "Stairway",
    art: "stairway",
    character: "kid",
    text: "The kid runs off. The path is clear.",
    dialogue: "Kid: Okay see you out there!",
    onEnter: function () {
      state.knowsAboutKid = true;
    },
    exits: [
      {
        label: "Head downstairs",
        to: "downstairs",
        reaction: "You finally get past.",
      },
    ],
  },

  downstairs: {
    name: "Downstairs",
    art: "cafeteria",
    text: "You are now downstairs.",
    dialogue: "",
    exits: [
      {
        label: "Go to the cafeteria",
        to: "cafeteria",
        reaction: "You head toward the cafeteria.",
      },
      {
        label: "Go back up the stairs",
        to: "hallway",
        reaction: "You head back up.",
      },
    ],
  },

  cafeteria: {
    name: "Cafeteria",
    art: "cafeteria",
    text: "You enter the cafeteria. No one seems to be around. It is completely empty.",
    dialogue: "",
    exits: [
      {
        label: "Call out — any teacher around?",
        to: "cafeteria_callout",
        reaction: "You cup your hands and call out.",
      },
      {
        label: "Go back downstairs",
        to: "downstairs",
        reaction: "You head back out.",
      },
    ],
  },

  cafeteria_callout: {
    name: "Cafeteria",
    art: "cafeteria",
    text: "Your voice echoes through the empty cafeteria. Nothing. No one is here.",
    dialogue: "...silence.",
    exits: [
      {
        label: "Try calling out again",
        to: "cafeteria_callout2",
        reaction: "You try one more time.",
      },
      {
        label: "Give up and leave",
        to: "downstairs",
        reaction: "You sigh and head back out.",
      },
    ],
  },

  cafeteria_callout2: {
    name: "Cafeteria",
    art: "cafeteria",
    text: "Still nothing. There is definitely no one here right now.",
    dialogue: "You are completely alone in the cafeteria.",
    exits: [
      {
        label: "Leave the cafeteria",
        to: "downstairs",
        reaction: "You give up and head back out.",
      },
    ],
  },
};

function goTo(sceneId) {
  const scene = SCENES[sceneId];
  if (scene.onEnter) scene.onEnter();
  document.getElementById("scene-img").src = "assets/" + scene.art + ".png";
  document.getElementById("narrative").textContent = scene.text;
  document.getElementById("dialogue").textContent = scene.dialogue || "";
  const characterImg = document.getElementById("character-img");
  if (scene.character) {
    characterImg.src = "assets/" + scene.character + ".png";
    characterImg.style.display = "block";
    characterImg.setAttribute("data-character", scene.character);
  } else {
    characterImg.style.display = "none";
  }
  const exits = typeof scene.exits === "function" ? scene.exits() : scene.exits;
  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";
  exits.forEach(function (exit) {
    const btn = document.createElement("button");
    btn.textContent = exit.label;
    btn.onclick = function () {
      goTo(exit.to);
    };
    choicesDiv.appendChild(btn);
  });
}

goTo("frontofschool");

/**
 * CHRISTMAS WONDERLAND – ENGLISH ADVENTURE
 * Centralized Shared Learning Data, Asset Manifest & Game Registry
 * File: 06_SHARED_DATA/shared-data.js
 *
 * Plain JavaScript global object (window.ChristmasLearningData) so both
 * 08_MAIN_HUB/index.html and future games in 07_INDIVIDUAL_GAMES/ can load it
 * via <script src="../06_SHARED_DATA/shared-data.js"></script> without ES module CORS issues.
 */

(function (global) {
  "use strict";

  const LEVELS = [
    {
      id: 1,
      code: "LEVEL_1",
      title: "LEVEL 1 – BEGINNER",
      shortTitle: "Level 1",
      grades: "Grades 1–2",
      description: "First Christmas words with bright pictures!",
      thumbnail: "../03_LEARNING_SECTION/level_thumbnails/vocabulary_level_1_beginner.png",
      helperCharacter: "../03_LEARNING_SECTION/characters/learn_char_elf_flashcards.png",
      hasVocabulary: true,
      hasSentences: false
    },
    {
      id: 2,
      code: "LEVEL_2",
      title: "LEVEL 2 – INTERMEDIATE",
      shortTitle: "Level 2",
      grades: "Grades 3–4",
      description: "More festive words and starter Christmas sentences.",
      thumbnail: "../03_LEARNING_SECTION/level_thumbnails/vocabulary_level_2_intermediate.png",
      helperCharacter: "../03_LEARNING_SECTION/characters/learn_char_santa_reading_book.png",
      hasVocabulary: true,
      hasSentences: true
    },
    {
      id: 3,
      code: "LEVEL_3",
      title: "LEVEL 3 – HIGH",
      shortTitle: "Level 3",
      grades: "Grades 5–6",
      description: "Full Christmas vocabulary and descriptive sentences.",
      thumbnail: "../03_LEARNING_SECTION/level_thumbnails/vocabulary_level_3_high.png",
      helperCharacter: "../03_LEARNING_SECTION/characters/learn_char_reindeer_pencil.png",
      hasVocabulary: true,
      hasSentences: true
    }
  ];

  /**
   * Deduplicated Vocabulary Bank
   * Mapped to exact verified filenames in 03_LEARNING_SECTION/vocabulary_pictures/
   */
  const VOCABULARY = [
    {
      id: "santa_claus",
      type: "vocabulary",
      word: "Santa Claus",
      image: "../03_LEARNING_SECTION/vocabulary_pictures/vocab_santa_claus.png",
      levels: [1, 2, 3]
    },
    {
      id: "christmas_tree",
      type: "vocabulary",
      word: "Christmas tree",
      image: "../03_LEARNING_SECTION/vocabulary_pictures/vocab_christmas_tree.png",
      levels: [1, 2, 3]
    },
    {
      id: "gift",
      type: "vocabulary",
      word: "Gift",
      image: "../03_LEARNING_SECTION/vocabulary_pictures/vocab_gift.png",
      levels: [1, 2, 3]
    },
    {
      id: "star",
      type: "vocabulary",
      word: "Star",
      image: "../03_LEARNING_SECTION/vocabulary_pictures/vocab_star.png",
      levels: [1, 2, 3]
    },
    {
      id: "reindeer",
      type: "vocabulary",
      word: "Reindeer",
      image: "../03_LEARNING_SECTION/vocabulary_pictures/vocab_reindeer.png",
      levels: [1, 3]
    },
    {
      id: "snowman",
      type: "vocabulary",
      word: "Snowman",
      image: "../03_LEARNING_SECTION/vocabulary_pictures/vocab_snowman.png",
      levels: [2, 3]
    },
    {
      id: "stocking",
      type: "vocabulary",
      word: "Stocking",
      image: "../03_LEARNING_SECTION/vocabulary_pictures/vocab_stocking.png",
      levels: [2, 3]
    },
    {
      id: "candy_cane",
      type: "vocabulary",
      word: "Candy cane",
      image: "../03_LEARNING_SECTION/vocabulary_pictures/vocab_candy_cane.png",
      levels: [3]
    }
  ];

  /**
   * Level-Specific Sentence Bank (Levels 2 and 3 only)
   * Mapped to exact verified JPG files in 03_LEARNING_SECTION/sentence_pictures/
   */
  const SENTENCES = [
    // Level 2 – Intermediate (Grades 3–4)
    {
      id: "l2_s1",
      type: "sentence",
      level: 2,
      levels: [2],
      sentence: "This is Santa Claus.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_2_intermediate/l2_this_is_santa_claus.jpg"
    },
    {
      id: "l2_s2",
      type: "sentence",
      level: 2,
      levels: [2],
      sentence: "The Christmas tree is green.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_2_intermediate/l2_the_christmas_tree_is_green.jpg"
    },
    {
      id: "l2_s3",
      type: "sentence",
      level: 2,
      levels: [2],
      sentence: "I see a star.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_2_intermediate/l2_i_see_a_star.jpg"
    },
    {
      id: "l2_s4",
      type: "sentence",
      level: 2,
      levels: [2],
      sentence: "I have a gift.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_2_intermediate/l2_i_have_a_gift.jpg"
    },
    {
      id: "l2_s5",
      type: "sentence",
      level: 2,
      levels: [2],
      sentence: "Look! It's a reindeer.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_2_intermediate/l2_look_its_a_reindeer.jpg"
    },
    {
      id: "l2_s6",
      type: "sentence",
      level: 2,
      levels: [2],
      sentence: "Amy is building a snowman.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_2_intermediate/l2_amy_is_building_a_snowman.jpg"
    },

    // Level 3 – High (Grades 5–6)
    {
      id: "l3_s1",
      type: "sentence",
      level: 3,
      levels: [3],
      sentence: "Santa has a big red hat.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_3_high/l3_santa_has_a_big_red_hat.jpg"
    },
    {
      id: "l3_s2",
      type: "sentence",
      level: 3,
      levels: [3],
      sentence: "I want a new toy for Christmas.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_3_high/l3_i_want_a_new_toy_for_christmas.jpg"
    },
    {
      id: "l3_s3",
      type: "sentence",
      level: 3,
      levels: [3],
      sentence: "The Christmas tree is green and big.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_3_high/l3_the_christmas_tree_is_green_and_big.jpg"
    },
    {
      id: "l3_s4",
      type: "sentence",
      level: 3,
      levels: [3],
      sentence: "I can see three stars.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_3_high/l3_i_can_see_three_stars.jpg"
    },
    {
      id: "l3_s5",
      type: "sentence",
      level: 3,
      levels: [3],
      sentence: "The reindeer can fly.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_3_high/l3_the_reindeer_can_fly.jpg"
    },
    {
      id: "l3_s6",
      type: "sentence",
      level: 3,
      levels: [3],
      sentence: "Santa puts a gift in the stocking.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_3_high/l3_santa_puts_a_gift_in_the_stocking.jpg"
    },
    {
      id: "l3_s7",
      type: "sentence",
      level: 3,
      levels: [3],
      sentence: "I eat a sweet candy cane.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_3_high/l3_i_eat_a_sweet_candy_cane.jpg"
    },
    {
      id: "l3_s8",
      type: "sentence",
      level: 3,
      levels: [3],
      sentence: "The snowman has a black hat.",
      image: "../03_LEARNING_SECTION/sentence_pictures/level_3_high/l3_the_snowman_has_a_black_hat.jpg"
    }
  ];

  /**
   * Central Game Registry
   * 04_GAME_SECTION/game_thumbnails/ is currently empty; cards render clean CSS placeholders
   * until thumbnail PNGs and individual HTML games in 07_INDIVIDUAL_GAMES/ are added.
   */
  const GAMES = [
    {
      id: "vocabulary_match",
      title: "Santa's Gift Match",
      subtitle: "Match Christmas words with magical pictures!",
      file: "../07_INDIVIDUAL_GAMES/vocabulary_match.html",
      thumbnail: null,
      mascot: "../02_CHARACTERS/char_santa_claus.png",
      supportedLevels: [1, 2, 3],
      accentColor: "#c92a2a",
      available: false
    },
    {
      id: "reindeer_dash",
      title: "Reindeer Word Dash",
      subtitle: "Read the clues and guide Rudolph through the snow!",
      file: "../07_INDIVIDUAL_GAMES/reindeer_dash.html",
      thumbnail: null,
      mascot: "../02_CHARACTERS/char_reindeer.png",
      supportedLevels: [1, 2, 3],
      accentColor: "#1e6b3a",
      available: false
    },
    {
      id: "sentence_builder",
      title: "Snowman Sentence Builder",
      subtitle: "Arrange words to build complete Christmas sentences.",
      file: "../07_INDIVIDUAL_GAMES/sentence_builder.html",
      thumbnail: null,
      mascot: "../02_CHARACTERS/char_snowman.png",
      supportedLevels: [2, 3],
      accentColor: "#1971c2",
      available: false
    },
    {
      id: "elf_workshop_quiz",
      title: "Elf's Toy Workshop",
      subtitle: "Help the Christmas Elf pack the right presents!",
      file: "../07_INDIVIDUAL_GAMES/elf_workshop_quiz.html",
      thumbnail: null,
      mascot: "../02_CHARACTERS/char_christmas_elf.png",
      supportedLevels: [1, 2, 3],
      accentColor: "#d9480f",
      available: false
    }
  ];

  /**
   * Complete Asset Manifest (Verified Relative Paths from 08_MAIN_HUB/ and 07_INDIVIDUAL_GAMES/)
   */
  const ASSETS = {
    mainMenu: {
      background: "../01_MAIN_MENU/main_background.jpg",
      logo: "../01_MAIN_MENU/main_logo.png",
      emblem: "../01_MAIN_MENU/hub_branding_emblem.png"
    },
    characters: {
      santa: "../02_CHARACTERS/char_santa_claus.png",
      reindeer: "../02_CHARACTERS/char_reindeer.png",
      elf: "../02_CHARACTERS/char_christmas_elf.png",
      snowman: "../02_CHARACTERS/char_snowman.png",
      penguin: "../02_CHARACTERS/char_penguin.png",
      gingerbread: "../02_CHARACTERS/char_gingerbread_man.png",
      polarBear: "../02_CHARACTERS/mascot_polar_bear.png"
    },
    learningCharacters: {
      elfFlashcards: "../03_LEARNING_SECTION/characters/learn_char_elf_flashcards.png",
      elfChalkboard: "../03_LEARNING_SECTION/characters/learn_char_elf_pointing_chalkboard.png",
      gingerbreadBook: "../03_LEARNING_SECTION/characters/learn_char_gingerbread_reading_book.png",
      penguinBooks: "../03_LEARNING_SECTION/characters/learn_char_penguin_stack_books.png",
      reindeerPencil: "../03_LEARNING_SECTION/characters/learn_char_reindeer_pencil.png",
      santaBoard: "../03_LEARNING_SECTION/characters/learn_char_santa_pointing_board.png",
      santaBook: "../03_LEARNING_SECTION/characters/learn_char_santa_reading_book.png",
      snowmanCard: "../03_LEARNING_SECTION/characters/learn_char_snowman_vocab_card.png"
    },
    levelThumbnails: {
      level1: "../03_LEARNING_SECTION/level_thumbnails/vocabulary_level_1_beginner.png",
      level2: "../03_LEARNING_SECTION/level_thumbnails/vocabulary_level_2_intermediate.png",
      level3: "../03_LEARNING_SECTION/level_thumbnails/vocabulary_level_3_high.png"
    },
    sharedBackgrounds: {
      // 05_SHARED_BACKGROUNDS/ is currently empty; fallback cleanly to main_background.jpg
      fallbackBg: "../01_MAIN_MENU/main_background.jpg"
    }
  };

  /**
   * Helper API for Main Hub and Individual Games
   */
  const ChristmasLearningData = {
    version: "1.0.0",
    projectTitle: "CHRISTMAS WONDERLAND – ENGLISH ADVENTURE",
    tagline: "Learn • Explore • Play",
    author: 'Teacher Mikee "F.E.T"',
    storageKeys: {
      settings: "cw_teacher_settings_v1",
      progress: "cw_learning_progress_v1",
      selectedLevel: "cw_selected_level_v1"
    },
    levels: LEVELS,
    vocabulary: VOCABULARY,
    sentences: SENTENCES,
    games: GAMES,
    assets: ASSETS,

    getLevelById: function (levelId) {
      const id = Number(levelId);
      return LEVELS.find(function (lvl) { return lvl.id === id; }) || LEVELS[0];
    },

    getVocabularyByLevel: function (levelId) {
      const id = Number(levelId);
      const levelOrder = {
        1: ["santa_claus", "christmas_tree", "gift", "star", "reindeer"],
        2: ["santa_claus", "christmas_tree", "snowman", "star", "stocking", "gift"],
        3: ["santa_claus", "christmas_tree", "snowman", "star", "stocking", "gift", "reindeer", "candy_cane"]
      };
      const order = levelOrder[id];
      if (!order) {
        return VOCABULARY.filter(function (item) { return item.levels.indexOf(id) !== -1; });
      }
      return order
        .map(function (vocabId) {
          return VOCABULARY.find(function (item) { return item.id === vocabId; });
        })
        .filter(Boolean);
    },

    getSentencesByLevel: function (levelId) {
      const id = Number(levelId);
      return SENTENCES.filter(function (item) {
        return item.level === id || (Array.isArray(item.levels) && item.levels.indexOf(id) !== -1);
      });
    },

    getSettings: function () {
      const defaults = { sfx: true, bgm: true, animations: true };
      try {
        const raw = global.localStorage.getItem(this.storageKeys.settings);
        if (!raw) return defaults;
        return Object.assign({}, defaults, JSON.parse(raw));
      } catch (e) {
        return defaults;
      }
    },

    saveSettings: function (settings) {
      try {
        global.localStorage.setItem(this.storageKeys.settings, JSON.stringify(settings));
      } catch (e) {
        // Ignore storage restrictions
      }
    },

    buildGameLaunchUrl: function (gameFile, levelId) {
      const settings = this.getSettings();
      const params = new URLSearchParams();
      params.set("level", String(levelId || 1));
      params.set("sfx", settings.sfx ? "1" : "0");
      params.set("bgm", settings.bgm ? "1" : "0");
      params.set("anim", settings.animations ? "1" : "0");
      params.set("returnUrl", "../08_MAIN_HUB/index.html");
      return gameFile + "?" + params.toString();
    }
  };

  global.ChristmasLearningData = ChristmasLearningData;
})(window);

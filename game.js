const homeHero = document.querySelector('#home-hero');
const mainMenu = document.querySelector('#main-menu');
const homeFooter = document.querySelector('#home-footer');
const characterScreen = document.querySelector('#character-screen');
const backButton = document.querySelector('#back-button');
const newAdventureButton = document.querySelector('[data-action="new"]');
const practiceModeButton = document.querySelector('#practice-mode-button');
const openTestMenuButton = document.querySelector('#open-test-menu');
const testScreen = document.querySelector('#test-screen');
const testMenuBackButton = document.querySelector('#test-menu-back');
const testReturnButton = document.querySelector('#test-return-button');
const testScreenButtons = document.querySelectorAll('[data-test-screen]');
const mathDifficultyButtons = [...document.querySelectorAll('[data-math-difficulty]')];
const mathNumberCards = document.querySelector('#math-number-cards');
const mathQuestionLevel = document.querySelector('#math-question-level');
const mathNumberCardList = document.querySelector('#math-number-card-list');
const mathCategoryLabel = document.querySelector('#math-category-label');
const mathCategoryButton = document.querySelector('#math-category-change');
const battleMathOverlay = document.querySelector('#battle-math-overlay');
const battleMathHeading = document.querySelector('#battle-math-heading');
const battleMathOptions = document.querySelector('#battle-math-options');
const battleInterfaceContent = document.querySelector('.battle-interface-content');
const mathCategoryNames = {
  1: '단항식',
  2: '일차함수',
  3: '연립방정식',
  4: '일차부등식',
  5: '경우의 수와 확률',
};
const GAME_CONFIG = {
  battle: {
    damageFactorMin: 0.8,
    damageFactorRange: 0.2,
    hitIntervalMs: 150,
    turnIntervalMs: 1250,
    multiplierDisplayMs: 650,
    actionCastMs: 1200,
    resultDisplayMs: 1250,
  },
  math: {
    categoryCount: Object.keys(mathCategoryNames).length,
    givenValueRange: [1, 3],
    constantMax: 5,
    answerRangesTenths: [[5, 8], [9, 12], [13, 16], [17, 20]],
    probabilityTotalGroupRange: [1, 10],
    probabilityCasesPerGroup: 20,
    probabilityAnswerScale: 2,
  },
};
let currentMathCategory = 1;
let selectedMathDifficulty = null;
let testModeActive = false;
let practiceModeActive = false;
const detailScreen = document.querySelector('#detail-screen');
const detailBackButton = document.querySelector('#detail-back-button');
const startCharacterButton = document.querySelector('#start-character-button');
const modeScreen = document.querySelector('#mode-screen');
const modeBackButton = document.querySelector('#mode-back-button');
const modeCharacterName = document.querySelector('#mode-character-name');
const skipTutorialButton = document.querySelector('#skip-tutorial-button');
const tutorialButton = document.querySelector('#tutorial-button');
const tutorialScreen = document.querySelector('#tutorial-screen');
const tutorialDialogueBox = document.querySelector('.dialogue-box');
const tutorialStepLabel = document.querySelector('#tutorial-step-label');
const tutorialProgressFill = document.querySelector('#tutorial-progress-fill');
const dialogueText = document.querySelector('#dialogue-text');
const dialogueNextButton = document.querySelector('#dialogue-next');
const battleScreen = document.querySelector('#battle-screen');
const battleTitle = document.querySelector('#battle-title');
const battleEyebrow = document.querySelector('.battle-topbar .eyebrow');
const battleLayout = document.querySelector('.battle-layout');
const dungeonMapOverlay = document.querySelector('#dungeon-map-overlay');
const dungeonMapChoiceOverlay = document.querySelector('#dungeon-map-choice-overlay');
const dungeonMapChoices = [...document.querySelectorAll('.dungeon-map-choice')];
const stageMapOverlay = document.querySelector('#stage-map-overlay');
const adventureMap = document.querySelector('#adventure-map');
const adventureMapStatus = document.querySelector('#adventure-map-status');
const battlePlayerSymbol = document.querySelector('#battle-player-symbol');
const battlePlayerHealth = document.querySelector('#battle-player-health');
const battlePlayerMeter = document.querySelector('.player-fighter .fighter-health-track');
const playerBarrierIndicator = document.querySelector('#player-barrier-indicator');
const playerCombatFloat = document.querySelector('#player-combat-float');
const combatStatusSlots = {
  player: {
    buff: document.querySelector('#player-buff-status'),
    debuff: document.querySelector('#player-debuff-status'),
  },
  enemy: {
    buff: document.querySelector('#enemy-buff-status'),
    debuff: document.querySelector('#enemy-debuff-status'),
  },
};
const battleEnemySymbol = document.querySelector('#battle-enemy-symbol');
const battleEnemyName = document.querySelector('#battle-enemy-name');
const battleEnemyHealth = document.querySelector('#battle-enemy-health');
const battleEnemyMeter = document.querySelector('#battle-enemy-meter');
const battleTurnCount = document.querySelector('#battle-turn-count');
const enemyBarrierIndicator = document.querySelector('#enemy-barrier-indicator');
const enemyCombatFloat = document.querySelector('#enemy-combat-float');
const battleTurnOrder = document.querySelector('#turn-order-slots');
const playerActionSlots = [...document.querySelectorAll('.player-turn-slot')];
const enemyActionSlots = [...document.querySelectorAll('.enemy-turn-slot')];
const battleState = {
  playerHealth: 0,
  playerMaxHealth: 0,
  playerBarrier: 0,
  enemyHealth: 0,
  enemyMaxHealth: 0,
  enemyBarrier: 0,
  statusStacks: { player: {}, enemy: {} },
  cardPowerModifiers: { player: 0, enemy: 0 },
  goldAwarded: false,
  resolving: false,
  resolved: false,
};
let playerGold = 0;
const VICTORY_REROLL_COST = 30;
const CAMP_HEAL_COST = 24;
const CAMP_HEAL_AMOUNT = 20;
const CAMP_CARD_LIMIT = 15;
const playerItems = [];
const skillCooldowns = new Map();
let skillInstanceId = 0;
let battleSkillButtons = [...document.querySelectorAll('[data-skill-type][data-skill-number]')];
const battleSkillsSection = document.querySelector('.battle-skills');
const battleSkillGroups = [...battleSkillsSection.querySelectorAll('.battle-skill-group')];
const battleSkillButtonTemplate = document.querySelector('#battle-skill-button-template');
const battleSkillDetail = document.querySelector('#battle-skill-detail');
const battleSkillDetailIcon = document.querySelector('#battle-skill-detail-icon');
const battleSkillDetailStat = document.querySelector('#battle-skill-detail-stat');
const battleSkillDetailLevel = document.querySelector('#battle-skill-detail-level');
const battleSkillDetailName = document.querySelector('#battle-skill-detail-name');
const battleSkillDetailDescription = document.querySelector('#battle-skill-detail-description');
const battleSkillRelatedEffects = document.querySelector('#battle-skill-related-effects');
const battleStartNotice = document.querySelector('#battle-start-notice');
const battleTurnOverlay = document.querySelector('#battle-turn-overlay');
const victoryScreen = document.querySelector('#victory-screen');
const defeatScreen = document.querySelector('#defeat-screen');
const defeatReturnButton = document.querySelector('#defeat-return-button');
const appScreens = [testScreen, characterScreen, detailScreen, modeScreen, tutorialScreen, battleScreen, victoryScreen, stageMapOverlay];
const skillRewardOptions = document.querySelector('#skill-reward-options');
const victoryGoldDisplay = document.querySelector('#victory-gold-display');
const victoryMenuButton = document.querySelector('#open-victory-menu');
const victoryRerollButton = document.querySelector('#victory-reroll-button');
const skillRewardDescription = document.querySelector('#skill-reward-description');
const rewardSkillDetailIcon = document.querySelector('#reward-skill-detail-icon');
const rewardSkillDetailStat = document.querySelector('#reward-skill-detail-stat');
const rewardSkillDetailLevel = document.querySelector('#reward-skill-detail-level');
const rewardSkillDetailName = document.querySelector('#reward-skill-detail-name');
const rewardSkillDetailCopy = document.querySelector('#reward-skill-detail-copy');
const rewardSkillRelatedEffects = document.querySelector('#reward-skill-related-effects');
const skipSkillRewardButton = document.querySelector('#skip-skill-reward');
const takeSkillRewardButton = document.querySelector('#take-skill-reward');
let selectedRewardSkillType = null;
let selectedRewardSkillNumber = null;
const resetDialog = document.querySelector('#reset-dialog');
const openResetDialogButton = document.querySelector('#open-reset-dialog');
const openBattleResetButton = document.querySelector('#open-battle-reset');
const battleGoldDisplay = document.querySelector('#battle-gold-display');
const battleMenuOverlay = document.querySelector('#battle-menu-overlay');
const battleMenuCloseButton = document.querySelector('#battle-menu-close');
const battleMenuGiveupButton = document.querySelector('#battle-menu-giveup');
const battleMenuItems = document.querySelector('#battle-menu-items');
let battleMenuReturnTarget = null;
const cancelResetButton = document.querySelector('#cancel-reset');
const confirmResetButton = document.querySelector('#confirm-reset');

const PPT_EXIT_MS = 260;
const pptReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function pptEnter(element) {
  if (!element) return;
  const token = (element._pptEnterToken || 0) + 1;
  element._pptEnterToken = token;
  element.classList.remove('ppt-enter');
  void element.offsetWidth;
  element.classList.add('ppt-enter');
  window.setTimeout(() => {
    if (element._pptEnterToken === token) element.classList.remove('ppt-enter');
  }, pptReducedMotion.matches ? 30 : 460);
}

function pptExit(elements) {
  const items = [...elements].filter(Boolean);
  if (!items.length || pptReducedMotion.matches) return Promise.resolve();
  items.forEach((item) => {
    item.classList.remove('ppt-enter');
    void item.offsetWidth;
    item.classList.add('ppt-exit');
  });
  return new Promise((resolve) => window.setTimeout(() => {
    items.forEach((item) => item.classList.remove('ppt-exit'));
    resolve();
  }, PPT_EXIT_MS));
}

function animateSwapChildren(container, nextChildren) {
  const previousChildren = [...container.children];
  if (!previousChildren.length || pptReducedMotion.matches) {
    container.replaceChildren(...nextChildren);
    return Promise.resolve();
  }
  const hadFocus = container.contains(document.activeElement);
  previousChildren.forEach((child) => {
    child.classList.remove('ppt-enter');
    void child.offsetWidth;
    child.classList.add('ppt-exit');
  });
  return new Promise((resolve) => window.setTimeout(() => {
    container.replaceChildren(...nextChildren);
    if (hadFocus) {
      const focusable = container.querySelector('button:not([disabled])');
      if (focusable) focusable.focus();
    }
    resolve();
  }, PPT_EXIT_MS));
}

function updateGoldDisplay() {
  document.querySelectorAll('.battle-gold-display').forEach((display) => {
    display.textContent = `🪙 ${playerGold}`;
  });
}

function awardBattleGold() {
  if (battleState.goldAwarded) return 0;
  battleState.goldAwarded = true;
  const gained = Math.max(0, Math.floor(Number(activeEnemyStats?.gold) || 0));
  playerGold += gained;
  updateGoldDisplay();
  return gained;
}

function renderBattleMenuItems() {
  battleMenuItems.replaceChildren();
  for (let index = 0; index < 6; index += 1) {
    const slot = document.createElement('div');
    slot.className = 'battle-menu-item';
    const item = playerItems[index];
    if (item) {
      slot.classList.add('is-filled');
      const icon = document.createElement('span');
      icon.className = 'battle-menu-item-icon';
      icon.textContent = item.icon || '';
      const name = document.createElement('span');
      name.textContent = item.name || '';
      slot.append(icon, name);
    }
    battleMenuItems.append(slot);
  }
}

function openBattleMenu(event) {
  const trigger = event?.currentTarget || openBattleResetButton;
  battleMenuReturnTarget = trigger;
  document.querySelectorAll('.battle-menu-button').forEach((button) => {
    button.setAttribute('aria-expanded', String(button === trigger));
  });
  battleMenuOverlay.hidden = false;
  renderBattleMenuItems();
  battleMenuCloseButton.focus();
}

async function closeBattleMenu() {
  if (!battleMenuOverlay.hidden) await pptExit([battleMenuOverlay]);
  battleMenuOverlay.hidden = true;
  document.querySelectorAll('.battle-menu-button').forEach((button) => {
    button.setAttribute('aria-expanded', 'false');
  });
  const returnTarget = battleMenuReturnTarget && document.contains(battleMenuReturnTarget)
    ? battleMenuReturnTarget
    : openBattleResetButton;
  returnTarget.focus();
}

updateGoldDisplay();
const detailTitle = document.querySelector('#detail-title');
const detailDescription = document.querySelector('#detail-description');
const detailSymbol = document.querySelector('#detail-symbol');
const detailBasicSkill = document.querySelector('#detail-basic-skill');
const detailBarrierSkill = document.querySelector('#detail-barrier-skill');
const detailHealSkill = document.querySelector('#detail-heal-skill');
const characterSkillDetail = document.querySelector('#character-skill-detail');
const characterSkillDetailIcon = document.querySelector('#character-skill-detail-icon');
const characterSkillDetailStat = document.querySelector('#character-skill-detail-stat');
const characterSkillDetailLevel = document.querySelector('#character-skill-detail-level');
const characterSkillDetailName = document.querySelector('#character-skill-detail-name');
const characterSkillDetailDescription = document.querySelector('#character-skill-detail-description');
const characterSkillRelatedEffects = document.querySelector('#character-skill-related-effects');
const characterCards = document.querySelectorAll('[data-character]');
let selectedCharacterId = null;
let tutorialStep = 0;
let tutorialActive = false;
let tutorialBattlePhase = false;
let tutorialResumeStep = 3;
let tutorialMapChoicesRevealed = false;
let tutorialSetupDialogueDismissed = false;
let tutorialKillPromptDismissed = false;
let resetDialogReturnTarget = openResetDialogButton;
let selectedBattleSkillType = null;
let selectedBattleSkillNumber = null;
let selectedBattleSkillInstance = null;
const tutorialSteps = [
  { title: '', text: '던전에 오신 것을 환영합니다.' },
  { title: '', text: '던전에서는 각종 적이 들끓는 스케이지를 클리어해야 합니다.' },
  { title: '', text: '여기에서 시작해서...', cueSelector: '.stage-map-tile[data-tile-id="start"]' },
  { title: '', text: '여기까지가 한 스테이지입니다.', cueSelector: '.stage-map-tile[data-tile-id="exit"]' },
  { title: '', text: '설명은 갖다 치우고, 일단 전투부터 해 봅시다.' },
  { title: '', text: '경로를 선택하세요.', dialogueTarget: 'skills', cueSelector: '.stage-map-choice-card' },
  { title: '', text: '필드에는 적의 카드가 있습니다.', dialogueTarget: 'skills', enlargeSelector: '.enemy-turn-slot' },
  { title: '', text: '그리고 여긴 당신의 카드를 배치하는 구역입니다.', dialogueTarget: 'skills', enlargeSelector: '.player-turn-slot:not(.has-skill)' },
  { title: '', text: '일단 카드를 사용해 봅시다.', dialogueTarget: 'field', showSkills: true },
  { title: '', text: '사용할 카드를 선택해 행동 칸에 배치하세요.', dialogueTarget: 'field', showSkills: true, cueSelector: '.battle-skills .battle-skill-icon:not(.skill-reward-preview)' },
  { title: '', text: '카드를 사용하려면 문제를 풀어야 합니다.', dialogueTarget: 'math', showSkills: true },
  { title: '', text: '문제의 답은 0.5 ~ 2의 수치이며, 답에 따라 배율이 적용됩니다.', dialogueTarget: 'math', showSkills: true },
  { title: '', text: '배율은 높을수록 좋지만, 낮은 배율엔 부가효과가 있습니다. 상황에 맞게 쓰시면 됩니다.', dialogueTarget: 'math', showSkills: true },
  { title: '', text: '데미지는 {(시전자의 공격력*카드 위력)/대상의 방어력}*난수(0.8~1)*배율로 계산됩니다.', dialogueTarget: 'math', showSkills: true },
  { title: '', text: '일단 가장 배율이 높은 답을 선택해 봅시다.', dialogueTarget: 'math', showSkills: true, cueSelector: 'highest-multiplier' },
  { title: '', text: '필드 위의 카드는 왼쪽에서 오른쪽으로 발동하며, 순서는 당신과 적의 스피드로 결정됩니다.', dialogueTarget: 'field', cueSelector: '.turn-order-slots' },
  { title: '', text: '카드를 사용하면 쿨타임에 들어갑니다. 카드의 레벨은 쿨타임과 난이도를 의미하며, 쿨타임은 턴마다 1씩 줄어듭니다.', dialogueTarget: 'field', showSkills: true, cueSelector: '#battle-skill-detail-level', detailSkill: 'basic' },
  { title: '', text: '카드의 숫자를 둘러봅시다.', dialogueTarget: 'field', showSkills: true },
  { title: '', text: '공격 카드의 숫자는 위력, 특수 카드의 숫자는 배리어의 수를 표시합니다.', dialogueTarget: 'field', showSkills: true },
  { title: '', text: '아무 숫자도 없는 카드는 버프나 디버프를 부여하는 카드입니다.', dialogueTarget: 'field', showSkills: true },
  { title: '', text: '상태 효과는 이 칸에 표시됩니다.', cueSelector: '.fighter-status-row .status-slot' },
  { title: '', text: '기본적인 설명이 끝났으니 슬라임을 처리해 봅시다.', dialogueTarget: 'field', showSkills: true },
  { title: '', text: '잘 하셨습니다.', dialogueTarget: 'reward' },
  { title: '', text: '적을 처치하면 보상이 나옵니다. 둘 중 하나를 선택해 봅시다.', dialogueTarget: 'reward', cueSelector: '.skill-reward-option' },
  { title: '', text: '게임을 클리어하면 (스테이지*20 + 수집한 수집한 골드/3 + 처치한 적의 수*4 - 전투에 사용한 턴 수*2)의 스코어가 나옵니다.' },
  { title: '', text: '이게 답니다. 나머지는 맞으면서 배우세요. 그게 더 빠릅니다.' },
];

const characterStats = {
  1: { name: '기사', listDescription: '균형 잡힌 유틸', description: '가장 무난합니다. 기본 스탯이 높지만, 제약도, 특별한 것도 없습니다.', symbol: '✦', basicSkillType: 'A', basicSkillNumber: 1, health: 400, attack: 100, defense: 100, speed: 100 },
  2: { name: '마법사', listDescription: '화력 센 딜러', description: '화력이 매우 세며, 기술의 시전 난이도가 낮아집니다. 대신 방어력과 스피드가 낮습니다.', symbol: '◇', basicSkillType: 'A', basicSkillNumber: 2, health: 300, attack: 170, defense: 70, speed: 50 },
  3: { name: '수호자', listDescription: '단단한 탱커', description: '맷집이 아주 세며, hp가 최대일 때 1의 체력으로 공격을 버팁니다. 대신 공격과 스피드가 낮습니다.', symbol: '☾', basicSkillType: 'A', basicSkillNumber: 3, health: 500, attack: 80, defense: 130, speed: 40 },
  4: { name: '아처', listDescription: '빠른 암살자', description: '스피드가 아주 높고, 기술이 빗나가지 않으며, 스피드에 비례하여 일정 확률로 공격을 회피합니다. 대신 기술의 시전 난이도가 높아지고, 체력과 방어력이 가장 낮습니다.', symbol: '♧', basicSkillType: 'A', basicSkillNumber: 4, health: 250, attack: 110, defense: 50, speed: 150 },
};

function renderCharacterCardDescriptions() {
  characterCards.forEach((card) => {
    const stats = characterStats[card.dataset.character];
    if (!stats) return;
    const name = card.querySelector('.character-name');
    const summary = card.querySelector('.character-description');
    const description = stats.listDescription;
    name.textContent = stats.name;
    summary.textContent = description;
    card.setAttribute('aria-label', `${stats.name} 상세 보기. ${description}`);
  });
}

renderCharacterCardDescriptions();

const enemyStats = {
  normal: {
    1:{
      name: '튜토리얼 슬라임',
      gold: 10,
      symbol: '◉',
      get health() {
        return [Math.floor(characterStats[selectedCharacterId].attack * skillDefinitions[characterStats[selectedCharacterId].basicSkillType][characterStats[selectedCharacterId].basicSkillNumber].power / 40 + 180)];
      },
      attack: 80,
      defense: 80,
      speed: 80,
      turn: {
        turncount: 1,
        1:{
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'A', skillNumber: 1 }],
          group2: [{ skillType: 'S', skillNumber: 3 }, { skillType: 'A', skillNumber: 1 }],
        },
        2: {
          group1: [{ skillType: 'S', skillNumber: 4 }, { skillType: 'S', skillNumber: 2 }],
          group2: [{ skillType: 'S', skillNumber: 5 }, { skillType: 'A', skillNumber: 3 }],
        },
        3: {
          group1: [{ skillType: 'A', skillNumber: 1 }, { skillType: 'A', skillNumber: 3 }],
        },
        4: {
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'S', skillNumber: 5  }],
        },
      }
    },
    2:{
      name: '슬라임',
      gold: 15,
      symbol: '◉',
      health: 2,
      attack: 80,
      defense: 80,
      speed: 80,
      turn: {
        turncount: 1,
        1:{
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'A', skillNumber: 1 }],
          group2: [{ skillType: 'S', skillNumber: 3 }, { skillType: 'A', skillNumber: 1 }],
        },
        2: {
          group1: [{ skillType: 'S', skillNumber: 4 }, { skillType: 'S', skillNumber: 2 }],
          group2: [{ skillType: 'S', skillNumber: 5 }, { skillType: 'A', skillNumber: 3 }],
        },
        3: {
          group1: [{ skillType: 'A', skillNumber: 1 }, { skillType: 'A', skillNumber: 3 }],
        },
        4: {
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'S', skillNumber: 5  }],
        },
      }
    },
    3:{
      name: '스켈레톤 보병',
      gold: 20,
      symbol: '◉',
      health: 2,
      attack: 80,
      defense: 80,
      speed: 80,
      turn: {
        turncount: 1,
        1:{
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'A', skillNumber: 1 }],
          group2: [{ skillType: 'S', skillNumber: 3 }, { skillType: 'A', skillNumber: 1 }],
        },
        2: {
          group1: [{ skillType: 'S', skillNumber: 4 }, { skillType: 'S', skillNumber: 2 }],
          group2: [{ skillType: 'S', skillNumber: 5 }, { skillType: 'A', skillNumber: 3 }],
        },
        3: {
          group1: [{ skillType: 'A', skillNumber: 1 }, { skillType: 'A', skillNumber: 3 }],
        },
        4: {
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'S', skillNumber: 5  }],
        },
      }
    },
    4:{
      name: '스켈레톤 궁병',
      gold: 25,
      symbol: '◉',
      health: 2,
      attack: 80,
      defense: 80,
      speed: 80,
      turn: {
        turncount: 1,
        1:{
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'A', skillNumber: 1 }],
          group2: [{ skillType: 'S', skillNumber: 3 }, { skillType: 'A', skillNumber: 1 }],
        },
        2: {
          group1: [{ skillType: 'S', skillNumber: 4 }, { skillType: 'S', skillNumber: 2 }],
          group2: [{ skillType: 'S', skillNumber: 5 }, { skillType: 'A', skillNumber: 3 }],
        },
        3: {
          group1: [{ skillType: 'A', skillNumber: 1 }, { skillType: 'A', skillNumber: 3 }],
        },
        4: {
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'S', skillNumber: 5  }],
        },
      }
    },
    5:{
      name: '미믹',
      gold: 40,
      symbol: '◉',
      health: 2,
      attack: 80,
      defense: 80,
      speed: 80,
      turn: {
        turncount: 1,
        1:{
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'A', skillNumber: 1 }],
          group2: [{ skillType: 'S', skillNumber: 3 }, { skillType: 'A', skillNumber: 1 }],
        },
        2: {
          group1: [{ skillType: 'S', skillNumber: 4 }, { skillType: 'S', skillNumber: 2 }],
          group2: [{ skillType: 'S', skillNumber: 5 }, { skillType: 'A', skillNumber: 3 }],
        },
        3: {
          group1: [{ skillType: 'A', skillNumber: 1 }, { skillType: 'A', skillNumber: 3 }],
        },
        4: {
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'S', skillNumber: 5  }],
        },
      }
    },
  },
  elite: {
    1:{
      name: '엘리트 슬라임',
      gold: 60,
      symbol: '◉',
      health: 250,
      attack: 120,
      defense: 120,
      speed: 40,
      turn: {
        turncount: 1,
        1:{
          group1: [{ skillType: 'S', skillNumber: 2 }, { skillType: 'A', skillNumber: 1 }],
          group2: [{ skillType: 'S', skillNumber: 2 }, { skillType: 'A', skillNumber: 3 }],
        },
        2: {
          group1: [{ skillType: 'S', skillNumber: 4 }, { skillType: 'S', skillNumber: 2 }],
          group2: [{ skillType: 'S', skillNumber: 5 }, { skillType: 'A', skillNumber: 3 }],
        },
        3: {
          group1: [{ skillType: 'A', skillNumber: 1 }, { skillType: 'A', skillNumber: 3 }],
        },
        4: {
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'S', skillNumber: 5  }],
        },
      }
    },
    2:{
      name: '스켈레톤 장교',
      gold: 80,
      symbol: '◉',
      health: 250,
      attack: 120,
      defense: 120,
      speed: 40,
      turn: {
        turncount: 1,
        1:{
          group1: [{ skillType: 'S', skillNumber: 2 }, { skillType: 'A', skillNumber: 1 }],
          group2: [{ skillType: 'S', skillNumber: 2 }, { skillType: 'A', skillNumber: 3 }],
        },
        2: {
          group1: [{ skillType: 'S', skillNumber: 4 }, { skillType: 'S', skillNumber: 2 }],
          group2: [{ skillType: 'S', skillNumber: 5 }, { skillType: 'A', skillNumber: 3 }],
        },
        3: {
          group1: [{ skillType: 'A', skillNumber: 1 }, { skillType: 'A', skillNumber: 3 }],
        },
        4: {
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'S', skillNumber: 5  }],
        },
      }
    },
    2:{
      name: '리치',
      gold: 100,
      symbol: '◉',
      health: 250,
      attack: 120,
      defense: 120,
      speed: 40,
      turn: {
        turncount: 1,
        1:{
          group1: [{ skillType: 'S', skillNumber: 2 }, { skillType: 'A', skillNumber: 1 }],
          group2: [{ skillType: 'S', skillNumber: 2 }, { skillType: 'A', skillNumber: 3 }],
        },
        2: {
          group1: [{ skillType: 'S', skillNumber: 4 }, { skillType: 'S', skillNumber: 2 }],
          group2: [{ skillType: 'S', skillNumber: 5 }, { skillType: 'A', skillNumber: 3 }],
        },
        3: {
          group1: [{ skillType: 'A', skillNumber: 1 }, { skillType: 'A', skillNumber: 3 }],
        },
        4: {
          group1: [{ skillType: 'S', skillNumber: 1 }, { skillType: 'S', skillNumber: 5  }],
        },
      }
    }
  }
};
let activeEnemyStats = enemyStats.normal[1];

function getRandomEnemyStats(category) {
  const pool = Object.values(enemyStats[category] || {});
  if (!pool.length) throw new Error(`Unknown enemy category: ${category}`);
  return pool[Math.floor(Math.random() * pool.length)];
}

function selectActiveEnemyStats(category, enemyId = null) {
  activeEnemyStats = enemyId && enemyStats[category]?.[enemyId]
    ? enemyStats[category][enemyId]
    : getRandomEnemyStats(category);
  activeEnemyStats.turn.turncount = 1;
  return activeEnemyStats;
}

const skillDefinitions = {
  A: {
    1: {
      number: 1,
      name: '리히테나워',
      category: 1,
      difficulty: 1,
      icon: '⚔',
      description: '세번 공격 후 카드 위력만큼 배리어 획득',
      power: 30,
      get barrierValue() {
        return this.power;
      },
      hitCount: 3,
      level: 1,
      cooldownTurns: 1,
    },
    2: {
      number: 2,
      name: '파이어볼',
      category: 3,
      difficulty: 1,
      icon: '🔥',
      description: '공격 후 상대에게 (카드 위력 ÷ 40) 화상 부여',
      power: 120,
      barrierValue: 0,
      hitCount: 1, 
      get effectsOnHit() {
        return [{ statusType: 'D', statusNumber: 2, stacks: this.power*0.025 }];
      },
      level: 1,
      cooldownTurns: 1,
    },
    3: {
      number: 3,
      name: '신성 강타',
      category: 1,
      difficulty: 1,
      icon: '✝',
      description: '공격.',
      power: 70,
      barrierValue: 0,
      hitCount: 1,
      level: 1,
      cooldownTurns: 1,
    },
    4: {
      number: 4,
      name: '멀티샷',
      category: 2,
      difficulty: 1,
      icon: '➶',
      description: '회피 불가, 두번 공격',
      power: 70,
      barrierValue: 0,
      hitCount: 2,
      level: 1,
      cooldownTurns: 1,
    },
    5: {
      number: 5,
      name: '회전베기',
      category: 1,
      difficulty: 2,
      icon: '↻',
      description: '3번 공격',
      power: 20,
      barrierValue: 0,
      hitCount: 3,
      level: 2,
      cooldownTurns: 2,
    },
    6: {
      number: 6,
      name: '버스트',
      category: 2,
      difficulty: 3,
      icon: '💥',
      description: '공격 시 연마 발동',
      power: 240,
      barrierValue: 0,
      hitCount: 1,
      level: 3,
      skills:[{skillType: 'S', skillNumber: 3}],
      cooldownTurns: 3,
    },
    7: {
      number: 7,
      name: '예리한 칼날',
      category: 1,
      difficulty: 3,
      icon: '🗡',
      description: '공격 시 상대에게 2 출혈 부여',
      power: 140,
      barrierValue: 0,
      hitCount: 1,
      effectsOnHit: [{ statusType: 'D', statusNumber: 1, stacks: 4 }],
      level: 3,
      cooldownTurns: 3,
    },
    8: {
      number: 8,
      name: '몸통박치기',
      category: 1,
      difficulty: 1,
      icon: '💢',
      description: '공격',
      power: 70,
      barrierValue: 0,
      hitCount: 1,
      level: 1,
      cooldownTurns: 0,
    },
    9: {
      number: 9,
      name: '테스트 카드',
      category: 1,
      difficulty: 0,
      icon: '🧪',
      description: '시전 시 상대의 디버프 수만큼 자신의 디버프가 감소하고 상대의 배리어 수만큼 이 카드의 쿨타임이 감소하며, 공격 시 시전자의 버프 수만큼 상대의 디버프가 증가하고 배치 순서×30 만큼 배리어를 획득합니다.',
      power: 2,
      barrierValue: ({ fieldOrder }) => fieldOrder * 30,
      hitCount: 1,
      effectsOnHit: [
        { statusType: 'D', stacks: 'buffStacks.self' }
      ],
      effectsOnUse: [
        { statusType: 'D', stacks: '-debuffStacks.opponent', target: 'self' },
        { skillType: 'A', skillNumber: 9, cooltime: '-barrierStacks.opponent' }
      ],
      level: 5,
      cooldownTurns: 5,
    },
  },
  S: {
    1: {
      number: 1,
      effectType: 'barrier',
      name: '방어',
      category: 4,
      difficulty: 1,
      icon: '🛡️',
      description: '70 배리어 획득',
      power: 0,
      barrierValue: 70,
      hitCount: 1,
      level: 1,
      cooldownTurns: 1,
    },
    2: {
      number: 2,
      effectType: 'heal',
      name: '힐',
      category: 5,
      difficulty: 1,
      icon: '✚',
      description: 'HP 50 회복',
      healAmount: 50,
      power: 0,
      barrierValue: 0,
      hitCount: 1,
      level: 1,
      cooldownTurns: 1,
    },
    3: {
      number: 3,
      effectType: 'status',
      name: '연마',
      category: 1,
      difficulty: 3,
      icon: '🛠',
      description: '4 날카로움 획득',
      power: 0,
      barrierValue: 0,
      hitCount: 1,
      effectsOnUse: [{ statusType: 'B', statusNumber: 1, stacks: 4, target: 'self' }],
      level: 3,
      cooldownTurns: 3,
    },
    4: {
      number: 4,
      effectType: 'status',
      name: '블리자드',
      category: 1,
      difficulty: 3,
      icon: '❄',
      description: '모두에게 4 서리 부여',
      power: 0,
      barrierValue: 0,
      hitCount: 1,
      effectsOnUse: [{ statusType: 'D', statusNumber: 3, stacks: 4, target: 'all' }],
      stacksPerTrigger: 4,
      level: 3,
      cooldownTurns: 3,
    },
    5: {
      number: 5,
      effectType: 'status',
      name: '마비',
      category: 1,
      difficulty: 3,
      icon: '⚡',
      description: '상대에게 3 마비 부여',
      power: 0,
      barrierValue: 0,
      hitCount: 1,
      effectsOnUse: [{ statusType: 'D', statusNumber: 4, stacks: 3, target: 'opponent' }],
      level: 3,
      cooldownTurns: 3,
    },
    6: {
      number: 6,
      effectType: 'status',
      name: '위력 강화',
      category: 1,
      difficulty: 1,
      icon: '⬆',
      description: '이번 전투 동안 자신의 공격 카드의 위력을 20 증가',
      power: 0,
      barrierValue: 0,
      hitCount: 1,
      effectsOnUse: [{ powerModifier: 20, target: 'self' }],
      level: 1,
      cooldownTurns: 1,
    },
    7: {
      number: 7,
      effectType: 'status',
      name: '위력 약화',
      category: 1,
      difficulty: 1,
      icon: '⬇',
      description: '이번 전투 동안 상대 공격 카드의 위력 20 감소',
      power: 0,
      barrierValue: 0,
      hitCount: 1,
      effectsOnUse: [{ powerModifier: -20, target: 'opponent' }],
      level: 1,
      cooldownTurns: 1,
    },
  },
};
const statusDefinitions = {
  B: {
    1: {
      number: 1,
      name: '날카로움',
      icon: '🗡',
      description: '공격 시 상대에게 2 출혈 부여',
      trigger: 'onAttack',
      stacksPerTrigger: 1,
      decayPerTurnEnd: 1,
      appliesStatusType: 'D',
      appliesStatusNumber: 1,
    },
  },
  D: {
    1: {
      number: 1,
      name: '출혈',
      icon: '🩸',
      description: '턴 종료 시 (40 × 상태 중첩 수)의 고정 피해를 받음',
      tick: 'turnEnd',
      damagePerStack: 40,
      decayPerTurnEnd: 1,
    },
    2: {
      number: 2,
      name: '화상',
      icon: '🔥',
      description: '상태가 지속되는 동안 스킬 위력이 고정 2 감소. 턴 종료 시 (30 × 상태 중첩 수)의 고정 피해를 받음',
      tick: 'turnEnd',
      damagePerStack: 30,
      decayPerTurnEnd: 1,
    },
    3: {
      number: 3,
      name: '서리',
      icon: '❄',
      description: '턴 종료 시 배리어와 hp에 (30 × 상태 중첩 수)의 고정 피해를 받음',
      tick: 'turnEnd',
      damagePerStack: 30,
      barrierValue: 40,
      decayPerTurnEnd: 1,
    },
    4: {
      number: 4,
      name: '마비',
      icon: '⚡',
      description: '턴 종료 시  버프의 지속시간을 1 줄인 뒤, (20 × 상태 중첩 수) 만큼 hp 감소',
      tick: 'turnEnd',
      damagePerStack: 20,
      decayPerTurnEnd: 1,
    },
  }
};
async function showVersusMessage(text) {
  const overlay = document.createElement('div');
  overlay.className = 'vs-overlay';
  const banner = document.createElement('div');
  banner.className = 'vs-banner';
  const ring = document.createElement('span');
  ring.className = 'vs-ring';
  ring.setAttribute('aria-hidden', 'true');
  const swords = document.createElement('span');
  swords.className = 'vs-swords';
  swords.textContent = '⚔';
  swords.setAttribute('aria-hidden', 'true');
  const label = document.createElement('p');
  label.className = 'vs-banner-text';
  label.textContent = text;
  banner.append(ring, swords, label);
  overlay.append(banner);
  battleScreen.appendChild(overlay);
  const fieldRect = document.querySelector('.fighter-row')?.getBoundingClientRect();
  const overlayRect = overlay.getBoundingClientRect();
  if (fieldRect && fieldRect.width > 0 && overlayRect.width > 0) {
    banner.style.left = `${fieldRect.left + fieldRect.width / 2 - overlayRect.left}px`;
    banner.style.top = `${fieldRect.top + fieldRect.height / 2 - overlayRect.top}px`;
  }
  await new Promise((resolve) => setTimeout(resolve, 2000));
  await pptExit([overlay]);
  overlay.remove();
}

async function loadBattleEvent(enemyCategory = 'normal', versusText = null) {
  let isTutorialBattle = false;
  if (enemyCategory) {
    isTutorialBattle = tutorialActive && tutorialBattlePhase;
    const enemy = selectActiveEnemyStats(enemyCategory, isTutorialBattle ? 1 : null);
    versusText ??= `vs ${enemy.name}`;
  }
  if (!stageMapOverlay.hidden) await pptExit([stageMapOverlay]);
  renderBattleScreen();
  tutorialScreen.hidden = true;
  stageMapOverlay.hidden = true;
  tutorialDialogueBox.hidden = true;
  modeScreen.hidden = true;
  battleScreen.hidden = false;
  if (versusText) await showVersusMessage(versusText);
  if (tutorialActive && tutorialBattlePhase) renderTutorialStep();
  pptEnter(battleLayout);
  pptEnter(battleSkillsSection);
  openBattleResetButton.focus();
}

const gameEventLoaders = {
  E: {
    1: { id: 1, name: '전투', icon: '⚔', load: loadBattleEvent },
    2: { id: 2, name: '보물 찾기', icon: '123', load: loadTreasureStageEvent },
    3: { id: 3, name: '상인 조우', icon: '12345', load: loadMerchantStageEvent },
    4: { id: 4, name: '정예 몹 전투', icon: '321', load: loadEliteBattleEvent },
    5: { id: 5, name: '캠프', icon: '3221', load: loadCampStageEvent },
  },
};

function loadEvent(eventNumber) {
  const eventDefinition = gameEventLoaders.E[eventNumber];
  if (!eventDefinition) throw new Error(`Unknown event number: ${eventNumber}`);
  const load = typeof eventDefinition === 'function' ? eventDefinition : eventDefinition.load;
  load();
}

const rewardSkills = Object.entries(skillDefinitions).reduce((candidates, [type, definitions]) => {
  Object.values(definitions).forEach((skill) => {
    if (skill.cooldownTurns >= 2) candidates.push({ type, number: skill.number });
  });
  return candidates;
}, []);

function getRandomRewardSkills() {
  const candidates = [...rewardSkills];
  if (candidates.length < 2) {
    throw new Error('At least two skills with a cooldown of two or more turns are required for rewards.');
  }
  const selected = [];
  for (let count = 0; count < 2; count += 1) {
    const index = Math.floor(Math.random() * candidates.length);
    selected.push(candidates.splice(index, 1)[0]);
  }
  return selected;
}

function setSkillIdentity(element, type, number) {
  element.dataset.skillType = type;
  element.dataset.skillNumber = number;
}

function getSkillIdentity(element) {
  const type = element.dataset.skillType;
  const number = Number(element.dataset.skillNumber);
  if (!type || !Number.isInteger(number) || number < 1) return null;
  return { type, number };
}

function getBattleSkillFromElement(element) {
  const identity = getSkillIdentity(element);
  return identity ? getBattleSkill(identity.type, identity.number, 'player') : null;
}

function hideCharacterSkillDetail() {
  characterSkillDetail.hidden = true;
  [detailBasicSkill, detailBarrierSkill, detailHealSkill].forEach((icon) => {
    icon.setAttribute('aria-expanded', 'false');
  });
}

async function showCharacterDetail(characterId) {
  hideCharacterSkillDetail();
  selectedCharacterId = characterId;
  const stats = characterStats[characterId];
  detailTitle.textContent = stats.name;
  startCharacterButton.innerHTML = practiceModeActive
    ? '연습 전투 시작 <span aria-hidden="true">→</span>'
    : '이 캐릭터로 시작 <span aria-hidden="true">→</span>';
  detailDescription.textContent = stats.description;
  detailSymbol.textContent = stats.symbol;
  const basicSkill = getBattleSkill(stats.basicSkillType, stats.basicSkillNumber);
  const barrierSkill = getBattleSkill('S', 1);
  const healSkill = getBattleSkill('S', 2);
  setSkillIdentity(detailBasicSkill, stats.basicSkillType, stats.basicSkillNumber);
  setSkillIdentity(detailBarrierSkill, 'S', 1);
  setSkillIdentity(detailHealSkill, 'S', 2);
  const updateSkillIcon = (icon, skill, stat) => {
    icon.setAttribute('aria-label', `${skill.name}: ${skill.description}`);
    icon.querySelector('.battle-skill-glyph').textContent = skill.icon;
    const statBadge = icon.querySelector('.battle-skill-stat');
    if (statBadge) {
      statBadge.textContent = formatSkillStat(skill, stat);
      statBadge.hidden = !stat;
    }
  };
  updateSkillIcon(detailBasicSkill, basicSkill, basicSkill.power);
  updateSkillIcon(detailBarrierSkill, barrierSkill, barrierSkill.barrierValue);
  updateSkillIcon(detailHealSkill, healSkill);

  Object.entries(stats).forEach(([statName, value]) => {
    const row = document.querySelector(`[data-stat="${statName}"]`);
    if (!row) return;
    row.querySelector('.stat-label strong').textContent = value;
    const meter = row.querySelector('.stat-track');
    meter.setAttribute('aria-valuenow', value);
    const maximum = Number(meter.getAttribute('aria-valuemax'));
    meter.querySelector('span').style.width = `${Math.min(value / maximum, 1) * 100}%`;
  });

  if (!characterScreen.hidden) await pptExit([characterScreen]);
  characterScreen.hidden = true;
  detailScreen.hidden = false;
  detailBackButton.focus();
}

async function openTestMenu(clearRewards = true) {
  if (clearRewards) clearRewardSkills();
  testModeActive = true;
  practiceModeActive = false;
  const exitingScreens = [homeHero, mainMenu, homeFooter, ...appScreens].filter((screen) => screen && !screen.hidden);
  if (exitingScreens.length) await pptExit(exitingScreens);
  homeHero.hidden = true;
  mainMenu.hidden = true;
  homeFooter.hidden = true;
  testReturnButton.hidden = true;
  appScreens.forEach((screen) => { screen.hidden = screen !== testScreen; });
  testScreenButtons[0]?.focus();
}

function formatMathNumber(value) {
  return Number(value.toFixed(1)).toString();
}

function formatMathNotation(value) {
  return value.replace(/x/g, '𝑥').replace(/\^/g, '×');
}

function formatMathOffset(value) {
  return value < 0 ? `- ${formatMathNumber(-value)}` : `+ ${formatMathNumber(value)}`;
}

function randomMathInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomMathConstant(max = GAME_CONFIG.math.constantMax) {
  const value = randomMathInteger(1, max);
  return Math.random() < 0.5 ? -value : value;
}

function formatMathXTerm(coefficient) {
  return coefficient === 1 ? 'x' : `${coefficient}x`;
}

function formatMathYTerm(coefficient) {
  return coefficient === 1 ? 'y' : `${coefficient}y`;
}

function createMathProblem(category, difficulty, answer) {
  const givenValue = randomMathInteger(...GAME_CONFIG.math.givenValueRange);
  switch (category) {
    case 1: {
      const answerTenths = Math.round(answer * 10);
      const netMultipliers = Array.from({ length: answerTenths }, (_, index) => index + 1)
        .filter((multiplier) => multiplier < 20 && answerTenths % multiplier === 0);
      const netMultiplier = netMultipliers[randomMathInteger(0, netMultipliers.length - 1)];
      const coefficientValue = answerTenths / netMultiplier / 10;
      const coefficient = formatMathNumber(coefficientValue);
      let xValue = netMultiplier;
      let expression;
      switch (difficulty) {
        case 1:
          expression = `${coefficient} × x`;
          break;
        case 2: {
          const factors = [2, 3, 4, 5].filter((factor) => netMultiplier % factor === 0);
          const factor = factors.length ? factors[randomMathInteger(0, factors.length - 1)] : 1;
          xValue = netMultiplier / factor;
          expression = `${coefficient} × x × ${factor}`;
          break;
        }
        case 3: {
          const factor = randomMathInteger(2, 5);
          expression = `(${coefficient} × x × ${factor}) / ${factor}`;
          break;
        }
        case 4: {
          const factorPairs = [];
          for (let firstFactor = 2; firstFactor <= 3; firstFactor += 1) {
            for (let secondFactor = 2; secondFactor <= 3; secondFactor += 1) {
              const divisor = firstFactor * secondFactor;
              if (coefficientValue * divisor <= 10) factorPairs.push([firstFactor, secondFactor]);
            }
          }
          const [firstFactor, secondFactor] = factorPairs[randomMathInteger(0, factorPairs.length - 1)];
          const divisor = firstFactor * secondFactor;
          expression = `(${coefficient} × x × ${firstFactor} × ${secondFactor}) / ${divisor}`;
          break;
        }
        case 5: {
          const factorCombinations = [];
          for (let firstFactor = 2; firstFactor <= 3; firstFactor += 1) {
            for (let secondFactor = 2; secondFactor <= 3; secondFactor += 1) {
              const divisor = firstFactor * secondFactor;
              for (let numeratorFactor = 1; numeratorFactor * divisor <= 10; numeratorFactor += 1) {
                if (coefficientValue * numeratorFactor * divisor <= 10) {
                  factorCombinations.push([firstFactor, secondFactor, numeratorFactor]);
                }
              }
            }
          }
          const [firstFactor, secondFactor, numeratorFactor] = factorCombinations[randomMathInteger(0, factorCombinations.length - 1)];
          const divisor = firstFactor * secondFactor;
          expression = `(${numeratorFactor} × ${coefficient} × x × ${firstFactor} × ${secondFactor}) / (${numeratorFactor} × ${divisor})`;
          break;
        }
        default:
          throw new RangeError(`Unsupported math difficulty: ${difficulty}`);
      }
      return {
        prompt: '단항식에서 x의 값을 대입해 y를 구하세요.',
        target: 'y',
        lines: [`y = ${expression}`, `x = ${xValue}`],
      };
    }
    case 2: {
      let expression;
      switch (difficulty) {
        case 1:
        case 2:
        case 3: {
          const coefficient = randomMathInteger(1, difficulty + 3);
          const offset = answer - coefficient * givenValue;
          expression = `${formatMathXTerm(coefficient)} ${formatMathOffset(offset)}`;
          break;
        }
        case 4: {
          const outerCoefficient = randomMathInteger(1, 2);
          const innerCoefficient = randomMathInteger(1, 2);
          const innerOffset = randomMathConstant(1);
          const offset = answer - outerCoefficient * (innerCoefficient * givenValue + innerOffset);
          expression = `${outerCoefficient}(${formatMathXTerm(innerCoefficient)} ${formatMathOffset(innerOffset)}) ${formatMathOffset(offset)}`;
          break;
        }
        case 5: {
          const outerCoefficient = randomMathInteger(2, 3);
          const innerCoefficient = randomMathInteger(1, 2);
          const innerOffset = randomMathConstant(1);
          const subtractedCoefficient = randomMathInteger(1, outerCoefficient * innerCoefficient - 1);
          const offset = answer - (outerCoefficient * (innerCoefficient * givenValue + innerOffset) - subtractedCoefficient * givenValue);
          expression = `${outerCoefficient}(${formatMathXTerm(innerCoefficient)} ${formatMathOffset(innerOffset)}) - ${formatMathXTerm(subtractedCoefficient)} ${formatMathOffset(offset)}`;
          break;
        }
        default:
          throw new RangeError(`Unsupported math difficulty: ${difficulty}`);
      }
      return {
        prompt: '일차함수의 식에 x의 값을 대입해 y를 구하세요.',
        target: 'y',
        lines: [`y = ${expression}`, `x = ${givenValue}`],
      };
    }
    case 3: {
      switch (difficulty) {
        case 1: {
          const xCoefficient = randomMathInteger(1, 3);
          const constant = randomMathConstant(3);
          return {
            prompt: '연립방정식을 풀어 y를 구하세요.',
            target: 'y',
            lines: [
              `${formatMathXTerm(xCoefficient)} + y ${formatMathOffset(constant)} = ${formatMathNumber(xCoefficient * givenValue + answer + constant)}`,
              `x = ${givenValue}`,
            ],
          };
        }
        case 2: {
          const xCoefficient = randomMathInteger(2, 5);
          const yCoefficient = randomMathInteger(1, 5);
          const constant = xCoefficient * answer - yCoefficient * givenValue;
          return {
            prompt: '연립방정식을 풀어 x를 구하세요.',
            target: 'x',
            lines: [
              `${formatMathXTerm(xCoefficient)} = ${formatMathYTerm(yCoefficient)} ${formatMathOffset(constant)}`,
              `y = ${givenValue}`,
            ],
          };
        }
        case 3: {
          const xCoefficient = randomMathInteger(1, 3);
          const yCoefficient = randomMathInteger(1, 3);
          return {
            prompt: '연립방정식을 풀어 y를 구하세요.',
            target: 'y',
            lines: [
              `${formatMathXTerm(xCoefficient)} - ${formatMathYTerm(yCoefficient)} = ${formatMathNumber(xCoefficient * givenValue - yCoefficient * answer)}`,
              `x = ${givenValue}`,
            ],
          };
        }
        case 4: {
          const outerCoefficient = randomMathInteger(1, 3);
          const innerOffset = randomMathConstant(2);
          const yCoefficient = randomMathInteger(1, 3);
          return {
            prompt: '연립방정식을 풀어 x를 구하세요.',
            target: 'x',
            lines: [
              `${outerCoefficient}(x ${formatMathOffset(innerOffset)}) - ${formatMathYTerm(yCoefficient)} = ${formatMathNumber(outerCoefficient * (answer + innerOffset) - yCoefficient * givenValue)}`,
              `y = ${givenValue}`,
            ],
          };
        }
        case 5: {
          const xValue = randomMathInteger(1, 2);
          const outerXCoefficient = randomMathInteger(1, 2);
          const innerXCoefficient = randomMathInteger(1, 2);
          const xOffset = randomMathConstant(1);
          const outerYCoefficient = randomMathInteger(1, 2);
          const innerYCoefficient = randomMathInteger(1, 2);
          const yOffset = -1;
          return {
            prompt: '연립방정식을 풀어 y를 구하세요.',
            target: 'y',
            lines: [
              `${outerXCoefficient}(${formatMathXTerm(innerXCoefficient)} ${formatMathOffset(xOffset)}) + ${outerYCoefficient}(${formatMathYTerm(innerYCoefficient)} ${formatMathOffset(yOffset)}) = ${formatMathNumber(outerXCoefficient * (innerXCoefficient * xValue + xOffset) + outerYCoefficient * (innerYCoefficient * answer + yOffset))}`,
              `x = ${xValue}`,
            ],
          };
        }
        default:
          throw new RangeError(`Unsupported math difficulty: ${difficulty}`);
      }
    }
    case 4: {
      let boundary;
      switch (difficulty) {
        case 1: {
          const xCoefficient = randomMathInteger(1, 5);
          const constant = randomMathConstant();
          boundary = `${formatMathXTerm(xCoefficient)} ${formatMathOffset(constant)} < ${formatMathNumber(xCoefficient * answer + constant)}`;
          break;
        }
        case 2: {
          const xCoefficient = randomMathInteger(1, 5);
          const constant = randomMathInteger(1, 5);
          boundary = `${formatMathXTerm(xCoefficient)} - ${constant} < ${formatMathNumber(xCoefficient * answer - constant)}`;
          break;
        }
        case 3: {
          const xCoefficient = randomMathInteger(1, 5);
          const constant = randomMathConstant();
          boundary = `${formatMathXTerm(xCoefficient)} ${formatMathOffset(constant)} < ${formatMathNumber(xCoefficient * answer + constant)}`;
          break;
        }
        case 4: {
          const outerCoefficient = randomMathInteger(1, 2);
          const innerOffset = randomMathConstant(2);
          const constant = randomMathConstant(2);
          boundary = `${outerCoefficient}(x ${formatMathOffset(innerOffset)}) ${formatMathOffset(constant)} < ${formatMathNumber(outerCoefficient * (answer + innerOffset) + constant)}`;
          break;
        }
        case 5: {
          const outerCoefficient = randomMathInteger(2, 3);
          const innerCoefficient = randomMathInteger(1, 2);
          const innerOffset = randomMathConstant(1);
          const subtractedCoefficient = randomMathInteger(1, outerCoefficient * innerCoefficient - 1);
          const subtractedOffset = randomMathConstant(1);
          const constant = randomMathConstant(1);
          const rightSide = outerCoefficient * (innerCoefficient * answer + innerOffset)
            - subtractedCoefficient * (answer + subtractedOffset) + constant;
          boundary = `${outerCoefficient}(${formatMathXTerm(innerCoefficient)} ${formatMathOffset(innerOffset)}) - ${subtractedCoefficient}(x ${formatMathOffset(subtractedOffset)}) ${formatMathOffset(constant)} < ${formatMathNumber(rightSide)}`;
          break;
        }
        default:
          throw new RangeError(`Unsupported math difficulty: ${difficulty}`);
      }
      return {
        prompt: '일차부등식의 경계값을 구하세요.',
        target: 'x',
        lines: [boundary],
      };
    }
    case 5: {
      const totalCases = randomMathInteger(...GAME_CONFIG.math.probabilityTotalGroupRange)
        * GAME_CONFIG.math.probabilityCasesPerGroup;
      const favorableCases = Math.round((answer / GAME_CONFIG.math.probabilityAnswerScale) * totalCases);
      const firstNumber = randomMathInteger(1, totalCases - favorableCases + 1);
      const lastNumber = firstNumber + favorableCases - 1;
      const context = randomMathInteger(1, 2) === 1
        ? `1부터 ${totalCases}까지 번호가 붙은 카드 중 한 장을 무작위로 뽑습니다. ${firstNumber} 이상 ${lastNumber} 이하의 번호가 적힌 카드를 뽑을 확률을 p라 할 때, 2p를 구하세요.`
        : `1부터 ${totalCases}까지 표시된 룰렛을 한 번 돌립니다. ${firstNumber} 이상 ${lastNumber} 이하에 멈출 확률을 p라 할 때, 2p를 구하세요.`;
      return {
        prompt: context,
        target: '2p',
        lines: [],
      };
    }
    default:
      throw new RangeError(`Unsupported math category: ${category}`);
  }
}

function shuffleItems(items) {
  const shuffledItems = [...items];
  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[swapIndex]] = [shuffledItems[swapIndex], shuffledItems[index]];
  }
  return shuffledItems;
}

function getMathAnswerOptions() {
  const answers = GAME_CONFIG.math.answerRangesTenths.map(([min, max]) => (min + Math.floor(Math.random() * (max - min + 1))) / 10);
  return shuffleItems(answers);
}

function showMathQuestion(difficulty) {
  mathQuestionLevel.textContent = `난이도 ${difficulty} · ${mathCategoryNames[currentMathCategory]}`;
  mathNumberCardList.replaceChildren();

  getMathAnswerOptions().forEach((value) => {
    const problemData = createMathProblem(currentMathCategory, difficulty, value);
    const card = document.createElement('article');
    const problem = document.createElement('div');
    const instruction = document.createElement('p');
    const equations = document.createElement('div');
    const target = document.createElement('p');
    const answer = document.createElement('p');
    card.className = 'math-number-card';
    problem.className = 'math-problem';
    instruction.textContent = formatMathNotation(problemData.prompt);
    equations.className = 'math-equations';
    problemData.lines.forEach((line) => {
      const equation = document.createElement('p');
      equation.textContent = formatMathNotation(line);
      equations.append(equation);
    });
    target.className = 'math-question-target';
    target.textContent = `${formatMathNotation(problemData.target)} = ?`;
    problem.append(instruction, equations, target);
    answer.className = 'math-number-card-answer';
    answer.textContent = `${formatMathNotation(problemData.target)} = ${formatMathNumber(value)}`;
    card.dataset.answer = formatMathNumber(value);
    card.append(problem, answer);
    mathNumberCardList.append(card);
  });
  mathNumberCards.hidden = false;
}

function showBattleMathQuestion(category, difficulty) {
  if (!difficulty) return Promise.resolve(1);
  battleMathHeading.textContent = `${mathCategoryNames[category]} · 난이도 ${difficulty} — 문제를 풀고 하나를 선택하세요.`;
  battleMathOptions.replaceChildren();
  const contentTop = battleInterfaceContent.getBoundingClientRect().top;
  const questionTop = battleTurnOrder.getBoundingClientRect().top - contentTop;
  battleMathOverlay.style.top = tutorialBattlePhase ? '0px' : `${Math.max(0, questionTop)}px`;

  const choicePromise = new Promise((resolve) => {
    getMathAnswerOptions().forEach((value) => {
      const problemData = createMathProblem(category, difficulty, value);
      const option = document.createElement('button');
      const prompt = document.createElement('span');
      const equations = document.createElement('span');
      const target = document.createElement('span');
      option.className = 'battle-math-option';
      option.type = 'button';
      option.dataset.multiplier = String(value);
      prompt.className = 'battle-math-option-prompt';
      prompt.textContent = formatMathNotation(problemData.prompt);
      equations.className = 'battle-math-option-equations';
      problemData.lines.forEach((line) => {
        const equation = document.createElement('span');
        equation.textContent = formatMathNotation(line);
        equations.append(equation);
      });
      target.className = 'battle-math-option-target';
      target.textContent = `${formatMathNotation(problemData.target)} = ?`;
      option.append(prompt, equations, target);
      option.addEventListener('click', async () => {
        await pptExit([battleMathOverlay]);
        battleMathOverlay.hidden = true;
        battleMathOptions.replaceChildren();
        if (tutorialBattlePhase && tutorialStep >= 15) renderTutorialStep();
        resolve(value);
      }, { once: true });
      battleMathOptions.append(option);
    });
  });

  battleMathOverlay.hidden = false;
  battleMathOverlay.scrollTop = 0;
  if (tutorialBattlePhase) {
    if (tutorialStep < 15) {
      if (tutorialStep < 10) tutorialStep = 10;
      renderTutorialStep();
    } else {
      tutorialDialogueBox.classList.remove(
        'tutorial-dialogue-in-field',
        'tutorial-dialogue-in-skills',
        'tutorial-dialogue-in-reward',
      );
      tutorialDialogueBox.classList.add('tutorial-dialogue-in-math');
      battleMathOverlay.classList.add('has-tutorial-dialogue');
      battleMathOverlay.insertBefore(tutorialDialogueBox, battleMathHeading);
      dialogueNextButton.disabled = true;
      dialogueNextButton.innerHTML = '문제 풀이 <span aria-hidden="true">→</span>';
    }
  }
  if (!tutorialBattlePhase) {
    battleMathOptions.querySelector('button').focus();
  } else if (tutorialStep < 14) {
    dialogueNextButton.focus();
  } else {
    const focusedOption = battleMathOptions.querySelector('.is-tutorial-highlight') ||
      battleMathOptions.querySelector('button');
    focusedOption.focus();
  }
  return choicePromise;
}

function showTreasureMathQuestion() {
  const category = 3;
  const difficulty = 2;
  const answerOptions = getMathAnswerOptions();
  const correctValue = answerOptions[0];
  const problemData = createMathProblem(category, difficulty, correctValue);
  battleMathHeading.textContent = `${mathCategoryNames[category]} · 난이도 ${difficulty} — 문제를 풀고 정답을 선택하세요.`;
  battleMathOptions.replaceChildren();
  const contentTop = battleInterfaceContent.getBoundingClientRect().top;
  const questionTop = battleTurnOrder.getBoundingClientRect().top - contentTop;
  battleMathOverlay.style.top = `${Math.max(0, questionTop)}px`;

  const problem = document.createElement('div');
  const prompt = document.createElement('span');
  const equations = document.createElement('span');
  const target = document.createElement('span');
  problem.className = 'battle-math-problem';
  prompt.className = 'battle-math-option-prompt';
  prompt.textContent = formatMathNotation(problemData.prompt);
  equations.className = 'battle-math-option-equations';
  problemData.lines.forEach((line) => {
    const equation = document.createElement('span');
    equation.textContent = formatMathNotation(line);
    equations.append(equation);
  });
  target.className = 'battle-math-option-target';
  target.textContent = `${formatMathNotation(problemData.target)} = ?`;
  problem.append(prompt, equations, target);
  battleMathOptions.append(problem);

  const choicePromise = new Promise((resolve) => {
    answerOptions.forEach((value) => {
      const option = document.createElement('button');
      option.className = 'battle-math-option battle-math-answer';
      option.type = 'button';
      option.dataset.answer = String(value);
      option.dataset.correct = String(value === correctValue);
      option.textContent = formatMathNumber(value);
      option.addEventListener('click', async () => {
        if (value !== correctValue) {
          option.classList.add('is-wrong');
          battleMathHeading.textContent = '틀렸습니다. 정답을 다시 선택하세요.';
          option.focus();
          setTimeout(() => option.classList.remove('is-wrong'), 600);
          return;
        }
        await pptExit([battleMathOverlay]);
        battleMathOverlay.hidden = true;
        battleMathOptions.replaceChildren();
        resolve(value);
      });
      battleMathOptions.append(option);
    });
  });

  battleMathOverlay.hidden = false;
  battleMathOverlay.scrollTop = 0;
  battleMathOptions.querySelector('button').focus();
  return choicePromise;
}

async function openTestPreview(screenName) {
  testModeActive = true;
  practiceModeActive = false;
  const exitingScreens = [homeHero, mainMenu, homeFooter, ...appScreens].filter((screen) => screen && !screen.hidden);
  if (exitingScreens.length) await pptExit(exitingScreens);
  homeHero.hidden = true;
  mainMenu.hidden = true;
  homeFooter.hidden = true;
  testReturnButton.hidden = false;
  appScreens.forEach((screen) => { screen.hidden = true; });
  selectedCharacterId ||= '1';

  if (screenName === 'character') {
    characterScreen.hidden = false;
  } else if (screenName === 'detail') {
    showCharacterDetail(selectedCharacterId);
  } else if (screenName === 'mode') {
    modeCharacterName.textContent = characterStats[selectedCharacterId].name;
    modeScreen.hidden = false;
  } else if (screenName === 'tutorial') {
    tutorialActive = true;
    tutorialBattlePhase = false;
    tutorialStep = 0;
    showDungeonMap();
    renderTutorialStep();
  } else if (screenName === 'battle') {
    renderBattleScreen();
    battleScreen.hidden = false;
  } else if (screenName === 'adventure-map') {
    showAdventureMap({ reset: true });
  } else if (screenName === 'victory') {
    renderBattleScreen();
    battleState.enemyHealth = 0;
    battleState.resolved = true;
    updateBattleHealthBars();
    battleScreen.hidden = true;
    showSkillReward();
  }
}

openTestMenuButton.addEventListener('click', openTestMenu);
testMenuBackButton.addEventListener('click', async () => {
  clearRewardSkills();
  testModeActive = false;
  await pptExit([testScreen]);
  testScreen.hidden = true;
  testReturnButton.hidden = true;
  homeHero.hidden = false;
  mainMenu.hidden = false;
  homeFooter.hidden = false;
  newAdventureButton.focus();
});
testReturnButton.addEventListener('click', openTestMenu);
testScreenButtons.forEach((button) => {
  button.addEventListener('click', () => openTestPreview(button.dataset.testScreen));
});
mathDifficultyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    mathDifficultyButtons.forEach((difficultyButton) => {
      difficultyButton.setAttribute('aria-pressed', String(difficultyButton === button));
    });
    selectedMathDifficulty = Number(button.dataset.mathDifficulty);
    showMathQuestion(selectedMathDifficulty);
  });
});
mathCategoryButton.addEventListener('click', () => {
  currentMathCategory = currentMathCategory % GAME_CONFIG.math.categoryCount + 1;
  const categoryName = mathCategoryNames[currentMathCategory];
  mathCategoryLabel.textContent = `현재 카테고리: ${categoryName} (${currentMathCategory})`;
  mathCategoryButton.setAttribute('aria-label', `카테고리 변경. 현재 ${categoryName} ${currentMathCategory}`);
  if (selectedMathDifficulty !== null) showMathQuestion(selectedMathDifficulty);
});

newAdventureButton.addEventListener('click', async () => {
  testModeActive = false;
  practiceModeActive = false;
  await pptExit([homeHero, mainMenu, homeFooter]);
  homeHero.hidden = true;
  mainMenu.hidden = true;
  homeFooter.hidden = true;
  characterScreen.hidden = false;
  backButton.focus();
});

practiceModeButton.addEventListener('click', async () => {
  testModeActive = false;
  practiceModeActive = true;
  await pptExit([homeHero, mainMenu, homeFooter]);
  homeHero.hidden = true;
  mainMenu.hidden = true;
  homeFooter.hidden = true;
  characterScreen.hidden = false;
  document.querySelector('[data-character="1"]').focus();
});

backButton.addEventListener('click', async () => {
  practiceModeActive = false;
  await pptExit([characterScreen]);
  characterScreen.hidden = true;
  homeHero.hidden = false;
  mainMenu.hidden = false;
  homeFooter.hidden = false;
  newAdventureButton.focus();
});

characterCards.forEach((card) => {
  card.addEventListener('click', () => showCharacterDetail(card.dataset.character));
});

detailBackButton.addEventListener('click', async () => {
  await pptExit([detailScreen]);
  detailScreen.hidden = true;
  characterScreen.hidden = false;
  document.querySelector('[data-character="1"]').focus();
});

startCharacterButton.addEventListener('click', async () => {
  await pptExit([detailScreen]);
  if (practiceModeActive) {
    detailScreen.hidden = true;
    renderBattleScreen();
    battleScreen.hidden = false;
    openBattleResetButton.focus();
    return;
  }
  modeCharacterName.textContent = characterStats[selectedCharacterId].name;
  detailScreen.hidden = true;
  modeScreen.hidden = false;
  modeBackButton.focus();
});

modeBackButton.addEventListener('click', async () => {
  await pptExit([modeScreen]);
  modeScreen.hidden = true;
  detailScreen.hidden = false;
  startCharacterButton.focus();
});

function clearTutorialCues() {
  document.querySelectorAll('.is-tutorial-highlight, .is-tutorial-enlarged').forEach((element) => {
    element.classList.remove('is-tutorial-highlight', 'is-tutorial-enlarged');
  });
}

function applyTutorialCue(selector) {
  if (!selector) return;
  if (selector === 'highest-multiplier') {
    const options = [...battleMathOptions.querySelectorAll('.battle-math-option')];
    if (options.length === 0) return;
    const highestMultiplier = Math.max(...options.map((option) => Number(option.dataset.multiplier)));
    options
      .filter((option) => Number(option.dataset.multiplier) === highestMultiplier)
      .forEach((option) => option.classList.add('is-tutorial-highlight'));
    return;
  }
  document.querySelectorAll(selector).forEach((element) => {
    element.classList.add('is-tutorial-highlight');
  });
}

function renderTutorialStep() {
  const step = tutorialSteps[tutorialStep];
  if (tutorialStep !== 21) tutorialKillPromptDismissed = false;
  clearTutorialCues();
  tutorialStepLabel.textContent = step.title;
  dialogueText.textContent = step.text;
  tutorialProgressFill.style.width = `${((tutorialStep + 1) / tutorialSteps.length) * 100}%`;
  const mapChoicePromptDismissed = tutorialActive && tutorialStep === 5 && tutorialMapChoicesRevealed;
  const showingMapChoicePrompt = tutorialActive && tutorialStep === 5 && !tutorialMapChoicesRevealed;
  const setupPromptDismissed =
    tutorialActive && tutorialBattlePhase && tutorialStep === 9 && tutorialSetupDialogueDismissed;
  const killPromptDismissed =
    tutorialActive && tutorialBattlePhase && tutorialStep === 21 && tutorialKillPromptDismissed;
  tutorialDialogueBox.hidden = !tutorialActive || mapChoicePromptDismissed || setupPromptDismissed || killPromptDismissed;
  tutorialDialogueBox.classList.toggle('tutorial-dialogue-in-field', step.dialogueTarget === 'field');
  tutorialDialogueBox.classList.toggle('tutorial-dialogue-in-skills', !step.dialogueTarget || step.dialogueTarget === 'skills');
  tutorialDialogueBox.classList.toggle('tutorial-dialogue-in-math', step.dialogueTarget === 'math');
  tutorialDialogueBox.classList.toggle('tutorial-dialogue-in-reward', step.dialogueTarget === 'reward');
  tutorialDialogueBox.classList.toggle('tutorial-dialogue-in-choices', step.dialogueTarget === 'choices');
  battleMathOverlay.classList.toggle('has-tutorial-dialogue', step.dialogueTarget === 'math');
  dungeonMapChoiceOverlay.classList.toggle(
    'has-tutorial-dialogue',
    step.dialogueTarget === 'choices' && !mapChoicePromptDismissed,
  );

  if (step.dialogueTarget === 'field') {
    battleLayout.insertBefore(tutorialDialogueBox, battleLayout.querySelector('.turn-order'));
  } else if (step.dialogueTarget === 'math') {
    battleMathOverlay.insertBefore(tutorialDialogueBox, battleMathHeading);
  } else if (step.dialogueTarget === 'reward') {
    skillRewardOptions.parentElement.insertBefore(tutorialDialogueBox, skillRewardOptions);
  } else if (step.dialogueTarget === 'choices') {
    dungeonMapChoiceOverlay.prepend(tutorialDialogueBox);
  } else {
    battleSkillsSection.append(tutorialDialogueBox);
  }

  battleSkillGroups.forEach((group) => { group.hidden = !step.showSkills; });
  dungeonMapChoiceOverlay.hidden = !step.showChoices;
  dungeonMapChoices.forEach((choice) => { choice.hidden = showingMapChoicePrompt; });
  const stageChoicesVisible = !tutorialActive || mapChoicePromptDismissed;
  stageMapChoices.hidden = !stageChoicesVisible;
  stageMapChoices.inert = !stageChoicesVisible;
  applyTutorialCue(step.cueSelector);
  if (step.enlargeSelector) {
    document.querySelectorAll(step.enlargeSelector).forEach((element) => {
      element.classList.add('is-tutorial-enlarged');
    });
  }

  if (step.detailSkill === 'basic') {
    const player = characterStats[selectedCharacterId] || characterStats[1];
    showBattleSkillDetail(getBattleSkill(player.basicSkillType, player.basicSkillNumber, 'player'));
  } else hideBattleSkillDetail();

  const choosingMapEvent =
    tutorialActive && tutorialStep === 5 && !tutorialBattlePhase && tutorialMapChoicesRevealed;
  const choosingMultiplier = tutorialBattlePhase && tutorialStep === 14 && !battleMathOverlay.hidden;
  const solvingTutorialMath = tutorialBattlePhase && tutorialStep >= 14 && !battleMathOverlay.hidden;
  const waitingForBattleStart = tutorialBattlePhase && tutorialStep === 9;
  const enemyKillStep = tutorialBattlePhase && tutorialStep === 21;
  const choosingReward = tutorialBattlePhase && tutorialStep === 23;
  dialogueNextButton.disabled =
    choosingMapEvent || solvingTutorialMath || choosingReward;
  let nextLabel = '다음';
  if (choosingMapEvent) nextLabel = '경로 선택';
  else if (choosingMultiplier) nextLabel = '배율 선택';
  else if (solvingTutorialMath) nextLabel = '문제 풀이';
  else if (waitingForBattleStart && tutorialSetupDialogueDismissed) nextLabel = '전투를 시작하세요';
  else if (enemyKillStep) nextLabel = '적 처치';
  else if (choosingReward) nextLabel = '보상 선택';
  else if (tutorialStep === tutorialSteps.length - 1) nextLabel = '튜토리얼 마치기';
  dialogueNextButton.innerHTML = `${nextLabel} <span aria-hidden="true">→</span>`;
  updateBattleStartNotice();
  if (choosingMultiplier) {
    const highlightedOption = battleMathOptions.querySelector('.is-tutorial-highlight');
    if (highlightedOption) highlightedOption.focus();
  }
}

function updateBattleHealthBars() {
  battlePlayerHealth.querySelector('.health-current').textContent = battleState.playerHealth;
  battlePlayerHealth.querySelector('.health-max').textContent = battleState.playerMaxHealth;
  battlePlayerMeter.setAttribute('aria-valuenow', battleState.playerHealth);
  battlePlayerMeter.querySelector('span').style.width = `${(battleState.playerHealth / battleState.playerMaxHealth) * 100}%`;

  battleEnemyHealth.querySelector('.health-current').textContent = battleState.enemyHealth;
  battleEnemyHealth.querySelector('.health-max').textContent = battleState.enemyMaxHealth;
  battleEnemyMeter.setAttribute('aria-valuenow', battleState.enemyHealth);
  battleEnemyMeter.querySelector('span').style.width = `${(battleState.enemyHealth / battleState.enemyMaxHealth) * 100}%`;

  updateBarrierIndicator(playerBarrierIndicator, battleState.playerBarrier);
  updateBarrierIndicator(enemyBarrierIndicator, battleState.enemyBarrier);
}

function getStatusEntries() {
  const entries = [];
  Object.entries(statusDefinitions).forEach(([type, definitions]) => {
    Object.entries(definitions).forEach(([number, definition]) => {
      entries.push({ type, number: Number(number), definition });
    });
  });
  return entries;
}

function getStatusStacks(targetId, type, number) {
  const statusGroup = battleState.statusStacks[targetId][type];
  return statusGroup ? statusGroup[number] || 0 : 0;
}

function changeStatusStacks(targetId, type, number, amount) {
  const definitions = statusDefinitions[type];
  const definition = definitions && definitions[number];
  if (!definition || definition.number !== number) {
    throw new RangeError(`Unsupported status type/number: ${type}/${number}`);
  }
  const previousStacks = getStatusStacks(targetId, type, number);
  const stacks = Math.max(0, previousStacks + Math.floor(amount));
  battleState.statusStacks[targetId][type][number] = stacks;
  updateBattleStatusIndicators();
  const gainedStacks = stacks - previousStacks;
  if (gainedStacks > 0) {
    showCombatFloat(targetId, 'status', gainedStacks, definition.icon, type);
  }
}

function applyStatusStacks(targetId, type, number, amount) {
  const stacksToApply = Math.floor(amount);
  if (stacksToApply < 1) return;
  getStatusEntries().forEach(({ type: existingType, number: existingNumber }) => {
    if (existingType !== type || existingNumber === number) return;
    const existingStacks = getStatusStacks(targetId, existingType, existingNumber);
    if (existingStacks > 0) {
      changeStatusStacks(targetId, existingType, existingNumber, -existingStacks);
    }
  });
  changeStatusStacks(targetId, type, number, stacksToApply);
}

function updateStatusIndicator(slot, targetId, type) {
  const activeStatuses = getStatusEntries().filter(({ type: statusType, number }) =>
    statusType === type && getStatusStacks(targetId, statusType, number) > 0
  );
  slot.querySelector('.status-slot-arrow').hidden = activeStatuses.length > 0;
  const effect = slot.querySelector('.status-effect');
  effect.hidden = activeStatuses.length === 0;
  effect.replaceChildren();
  const labels = [];
  activeStatuses.forEach(({ type: statusType, number, definition }) => {
    const item = document.createElement('span');
    const icon = document.createElement('span');
    const count = document.createElement('strong');
    const stacks = getStatusStacks(targetId, statusType, number);
    item.className = 'status-effect-item';
    icon.className = 'status-effect-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = definition.icon;
    count.className = 'status-effect-count';
    count.textContent = stacks;
    item.append(icon, count);
    effect.append(item);
    labels.push(`${definition.name} ${stacks}중첩`);
  });
  const kind = type === 'B' ? '버프' : '디버프';
  slot.setAttribute('aria-label', `${labels.length ? labels.join(', ') : `${kind} 없음`} 설명 보기`);
}

function updateBattleStatusIndicators() {
  Object.entries(combatStatusSlots).forEach(([targetId, slots]) => {
    updateStatusIndicator(slots.buff, targetId, 'B');
    updateStatusIndicator(slots.debuff, targetId, 'D');
  });
}

function getStatusStacksTotal(targetId, type) {
  const group = battleState.statusStacks[targetId]?.[type] || {};
  return Object.values(group).reduce((total, stacks) => total + Math.max(0, stacks || 0), 0);
}

function getCurrentStatusNumber(targetId, type) {
  const group = battleState.statusStacks[targetId]?.[type] || {};
  let currentNumber = null;
  let highestStacks = 0;
  Object.entries(group).forEach(([number, stacks]) => {
    if (stacks > highestStacks) {
      highestStacks = stacks;
      currentNumber = Number(number);
    }
  });
  return currentNumber;
}

function reduceStatusStacks(targetId, type, amount) {
  let remaining = Math.floor(amount);
  if (!Number.isFinite(remaining) || remaining < 1) return;
  const group = battleState.statusStacks[targetId]?.[type] || {};
  Object.entries(group)
    .sort(([, stacksA], [, stacksB]) => stacksB - stacksA)
    .forEach(([number, stacks]) => {
      if (remaining <= 0) return;
      const cut = Math.min(stacks || 0, remaining);
      if (cut > 0) {
        changeStatusStacks(targetId, type, Number(number), -cut);
        remaining -= cut;
      }
    });
}

function getStatusEffectVariables(casterId, targetId, fieldOrder = 0) {
  const selfId = casterId === 'player' || casterId === 'enemy'
    ? casterId
    : (targetId === 'enemy' ? 'player' : 'enemy');
  const opponentId = selfId === 'player' ? 'enemy' : 'player';
  const turn = activeEnemyStats?.turn?.turncount || 1;
  const bySide = (playerValue, enemyValue) => ({
    self: selfId === 'player' ? playerValue : enemyValue,
    opponent: selfId === 'player' ? enemyValue : playerValue,
    all: playerValue + enemyValue,
  });
  return {
    turn,
    currentTurn: turn,
    fieldOrder,
    buffStacks: bySide(getStatusStacksTotal('player', 'B'), getStatusStacksTotal('enemy', 'B')),
    debuffStacks: bySide(getStatusStacksTotal('player', 'D'), getStatusStacksTotal('enemy', 'D')),
    barrierStacks: bySide(battleState.playerBarrier || 0, battleState.enemyBarrier || 0),
  };
}

function resolveStatusEffectStacks(stacks, variables, statusType, hasStatusNumber, targetId) {
  if (typeof stacks === 'function') return stacks(variables);
  if (typeof stacks === 'string') {
    if (stacks.startsWith('-') || stacks.startsWith('+')) {
      const sign = stacks.startsWith('-') ? -1 : 1;
      return sign * resolveStatusEffectStacks(stacks.slice(1), variables, statusType, hasStatusNumber, targetId);
    }
    const selectorMatch = stacks.match(/^(buffStacks|debuffStacks|barrierStacks)(?:\.|\[)(self|opponent|all)\]?$/);
    if (selectorMatch) return variables[selectorMatch[1]][selectorMatch[2]];
    if (stacks === 'self' || stacks === 'opponent' || stacks === 'all') {
      const group = statusType === 'B' ? variables.buffStacks : variables.debuffStacks;
      return group[stacks];
    }
    if (Object.hasOwn(variables, stacks)) return variables[stacks];
    const numericStacks = Number(stacks);
    if (Number.isFinite(numericStacks)) return numericStacks;
    throw new RangeError(`Unsupported status stacks variable: ${stacks}`);
  }
  if (typeof stacks === 'number') return stacks;
  if (!hasStatusNumber) return getStatusStacksTotal(targetId, statusType);
  return 1;
}

function applyStatusEffects(targetId, effects, multiplier = 1, casterId = null, fieldOrder = 0) {
  const selfId = casterId === 'player' || casterId === 'enemy'
    ? casterId
    : (targetId === 'enemy' ? 'player' : 'enemy');
  const opponentId = selfId === 'player' ? 'enemy' : 'player';
  (effects || []).forEach(({ statusType, statusNumber, stacks, powerModifier, target }) => {
    const resolvedTargets = target === 'all'
      ? ['player', 'enemy']
      : target === 'self'
        ? [selfId]
        : target === 'opponent'
          ? [opponentId]
          : [targetId];
    resolvedTargets.forEach((resolvedTargetId) => {
      const variables = getStatusEffectVariables(casterId, resolvedTargetId, fieldOrder);
      if (powerModifier !== undefined) {
        const delta = resolveCooltimeDelta(powerModifier, variables, resolvedTargetId);
        battleState.cardPowerModifiers[resolvedTargetId] = (battleState.cardPowerModifiers[resolvedTargetId] || 0) + delta;
        refreshPlayerSkillIcons();
        return;
      }
      if (!statusType) return;
      const hasStatusNumber = statusNumber !== null && statusNumber !== undefined && statusNumber !== '';
      const resolvedStacks = resolveStatusEffectStacks(stacks, variables, statusType, hasStatusNumber, resolvedTargetId) * multiplier;
      if (resolvedStacks < 0) {
        reduceStatusStacks(resolvedTargetId, statusType, -resolvedStacks);
        return;
      }
      const resolvedNumber = hasStatusNumber ? statusNumber : getCurrentStatusNumber(resolvedTargetId, statusType);
      if (resolvedNumber === null || resolvedNumber === undefined) return;
      applyStatusStacks(resolvedTargetId, statusType, resolvedNumber, resolvedStacks);
    });
  });
}

let skillCastDepth = 0;

function getOwnedSkillButtons(skillType, skillNumber) {
  const hasNumber = skillNumber !== null && skillNumber !== undefined && skillNumber !== '';
  return battleSkillButtons.filter((button) => {
    const identity = getSkillIdentity(button);
    return identity && identity.type === skillType && (!hasNumber || identity.number === Number(skillNumber));
  });
}

function resolveCooltimeDelta(cooltime, variables, targetId) {
  if (typeof cooltime === 'function') return Math.trunc(Number(cooltime(variables)) || 0);
  if (typeof cooltime === 'number') return Math.trunc(cooltime);
  if (typeof cooltime !== 'string') return 0;
  const sign = cooltime.startsWith('-') ? -1 : 1;
  const rest = cooltime[0] === '+' || cooltime[0] === '-' ? cooltime.slice(1).trim() : cooltime.trim();
  if (variables) {
    try {
      const resolved = resolveStatusEffectStacks(rest, variables, 'B', true, targetId);
      if (Number.isFinite(Number(resolved))) return sign * Math.trunc(Number(resolved));
    } catch {
      // Fall through to numeric parsing.
    }
  }
  const numeric = Math.trunc(Number.parseFloat(rest));
  return Number.isFinite(numeric) ? sign * numeric : 0;
}

function adjustSkillCooldowns(skillType, skillNumber, cooltime, variables = null, targetId = null) {
  const isReset = cooltime === null || cooltime === undefined || cooltime === '';
  const delta = isReset ? 0 : resolveCooltimeDelta(cooltime, variables, targetId);
  if (!isReset && (!Number.isFinite(delta) || delta === 0)) return;
  getOwnedSkillButtons(skillType, skillNumber).forEach((button) => {
    const instanceId = getSkillInstanceId(button);
    if (isReset) {
      skillCooldowns.delete(instanceId);
    } else {
      const nextTurns = Math.max(0, (skillCooldowns.get(instanceId) || 0) + delta);
      if (nextTurns > 0) skillCooldowns.set(instanceId, nextTurns);
      else skillCooldowns.delete(instanceId);
    }
    updateSkillCooldownButton(instanceId);
  });
}

async function castSkillWithoutCooldown(skillType, skillNumber, casterId, multiplier, fieldOrder) {
  if (skillCastDepth >= 10) return;
  const selfId = casterId === 'enemy' ? 'enemy' : 'player';
  const opponentId = selfId === 'player' ? 'enemy' : 'player';
  const skill = getBattleSkill(skillType, skillNumber, selfId);
  if (!skill) return;
  const selfStats = selfId === 'player'
    ? (characterStats[selectedCharacterId] || characterStats[1])
    : activeEnemyStats;
  const opponentStats = opponentId === 'player'
    ? (characterStats[selectedCharacterId] || characterStats[1])
    : activeEnemyStats;
  skillCastDepth += 1;
  try {
    if (skill.effectType === 'status') {
      applyStatusEffects(selfId, skill.effectsOnUse, multiplier, selfId, fieldOrder);
      await applySkillEffectEntries(skill.effectsOnUse, selfId, opponentId, multiplier, fieldOrder);
      await castAdditionalSkills(skill.skills, selfId, multiplier, fieldOrder);
      return;
    }
    if (skill.effectType === 'barrier') {
      grantBattleBarrier(selfId, getSkillBarrierAmount(skill, selfId, opponentId, multiplier, fieldOrder));
      applyStatusEffects(selfId, skill.effectsOnUse, multiplier, selfId, fieldOrder);
      await applySkillEffectEntries(skill.effectsOnUse, selfId, opponentId, multiplier, fieldOrder);
      await castAdditionalSkills(skill.skills, selfId, multiplier, fieldOrder);
      return;
    }
    if (skill.effectType === 'heal') {
      const healthKey = `${selfId}Health`;
      const maxHealthKey = `${selfId}MaxHealth`;
      const previousHealth = battleState[healthKey];
      battleState[healthKey] = Math.min(
        battleState[maxHealthKey],
        battleState[healthKey] + Math.floor((skill.healAmount || 0) * multiplier),
      );
      updateBattleHealthBars();
      const recovered = battleState[healthKey] - previousHealth;
      if (recovered > 0) showCombatFloat(selfId, 'heal', recovered);
      applyStatusEffects(selfId, skill.effectsOnUse, multiplier, selfId, fieldOrder);
      await applySkillEffectEntries(skill.effectsOnUse, selfId, opponentId, multiplier, fieldOrder);
      await castAdditionalSkills(skill.skills, selfId, multiplier, fieldOrder);
      return;
    }
    applyStatusEffects(selfId, skill.effectsOnUse, multiplier, selfId, fieldOrder);
    await applySkillEffectEntries(skill.effectsOnUse, selfId, opponentId, multiplier, fieldOrder);
    await castAdditionalSkills(skill.skills, selfId, multiplier, fieldOrder);
    if (skill.power > 0) {
      await applyBattleSkillHits(opponentId, selfStats, skill, opponentStats, multiplier, fieldOrder);
    }
    const castBarrierAmount = getSkillBarrierAmount(skill, selfId, opponentId, multiplier, fieldOrder);
    if (castBarrierAmount > 0) grantBattleBarrier(selfId, castBarrierAmount);
  } finally {
    skillCastDepth -= 1;
  }
}

async function castSkillsWithoutCooldown(skillType, skillNumber, casterId, multiplier, fieldOrder) {
  const hasNumber = skillNumber !== null && skillNumber !== undefined && skillNumber !== '';
  if (hasNumber) {
    await castSkillWithoutCooldown(skillType, Number(skillNumber), casterId, multiplier, fieldOrder);
    return;
  }
  const castNumbers = new Set();
  for (const button of getOwnedSkillButtons(skillType, null)) {
    const identity = getSkillIdentity(button);
    if (!identity || castNumbers.has(identity.number)) continue;
    castNumbers.add(identity.number);
    await castSkillWithoutCooldown(skillType, identity.number, casterId, multiplier, fieldOrder);
  }
}

async function castAdditionalSkills(skills, casterId, multiplier = 1, fieldOrder = 0) {
  for (const entry of (skills || [])) {
    if (!entry || entry.skillType === null || entry.skillType === undefined || entry.skillType === '') continue;
    await castSkillWithoutCooldown(entry.skillType, Number(entry.skillNumber), casterId, multiplier, fieldOrder);
  }
}

function refreshPlayerSkillIcons() {
  battleSkillButtons.forEach((button) => {
    const skill = getBattleSkillFromElement(button);
    if (skill) updateSkillIcon(button, skill);
  });
  const player = characterStats[selectedCharacterId] || characterStats[1];
  const attackButton = document.querySelector('#basic-attack-skill');
  const basicSkill = getBattleSkill(player.basicSkillType, player.basicSkillNumber, 'player');
  if (attackButton && basicSkill) updateSkillIcon(attackButton, basicSkill, basicSkill.power);
}

async function applySkillEffectEntries(effects, casterId, targetId, multiplier = 1, fieldOrder = 0) {
  for (const entry of (effects || [])) {
    if (!entry || entry.skillType === null || entry.skillType === undefined || entry.skillType === '') continue;
    if (Object.hasOwn(entry, 'cooltime')) {
      const variables = getStatusEffectVariables(casterId, targetId, fieldOrder);
      adjustSkillCooldowns(entry.skillType, entry.skillNumber, entry.cooltime, variables, targetId);
      continue;
    }
    await castSkillsWithoutCooldown(entry.skillType, entry.skillNumber, casterId, multiplier, fieldOrder);
  }
}

async function triggerStatusAttackEffects(attackerId, targetId, fieldOrder = 0, multiplier = 1) {
  for (const { type, number, definition } of getStatusEntries()) {
    const availableStacks = getStatusStacks(attackerId, type, number);
    if (definition.trigger !== 'onAttack' || availableStacks < 1) continue;
    applyStatusStacks(
      targetId,
      definition.appliesStatusType,
      definition.appliesStatusNumber,
      definition.stacksPerTrigger,
    );
    await castAdditionalSkills(definition.skills, attackerId, multiplier, fieldOrder);
  }
}

async function applyTurnEndStatuses() {
  const canApplyTurnEndDamage = battleState.playerHealth > 0 && battleState.enemyHealth > 0;
  const statuses = getStatusEntries();
  if (canApplyTurnEndDamage) {
    for (const { type, number, definition } of statuses) {
      if (definition.tick !== 'turnEnd') continue;
      for (const targetId of Object.keys(combatStatusSlots)) {
        const stacks = getStatusStacks(targetId, type, number);
        if (stacks < 1) continue;
        const damage = stacks * (definition.damagePerStack || 0);
        if (damage > 0) {
          await new Promise((resolve) => setTimeout(resolve, GAME_CONFIG.battle.turnIntervalMs));
          applyBattleDamage(targetId, damage, definition.icon);
        }
        await castAdditionalSkills(definition.skills, targetId, 1, 0);
      }
    }
  }

  statuses.forEach(({ type, number, definition }) => {
    if (!definition.decayPerTurnEnd) return;
    Object.keys(combatStatusSlots).forEach((targetId) => {
      const stacks = getStatusStacks(targetId, type, number);
      if (stacks > 0) {
        changeStatusStacks(targetId, type, number, -Math.min(stacks, definition.decayPerTurnEnd));
      }
    });
  });
}

function updateBarrierIndicator(indicator, amount) {
  indicator.hidden = amount < 1;
  indicator.querySelector('.barrier-count').textContent = amount;
  indicator.setAttribute('aria-label', `배리어 ${amount}`);
  if (amount < 1) return;

  const isPlayer = indicator.id === 'player-barrier-indicator';
  const healthTrack = isPlayer ? battlePlayerMeter : battleEnemyMeter;
  const rightEdge = healthTrack.offsetLeft + healthTrack.offsetWidth;
  indicator.style.left = `${isPlayer ? healthTrack.offsetLeft : rightEdge - indicator.offsetWidth}px`;
  indicator.style.top = `${healthTrack.offsetTop - indicator.offsetHeight - 8}px`;
}

const pendingStatusFloatTimers = { player: new Set(), enemy: new Set() };
const nextStatusFloatAt = { player: 0, enemy: 0 };
const lastDamageFloatAt = { player: 0, enemy: 0 };

function showCombatFloat(targetKey, type, value, iconText = '', statusType = '') {
  const now = Date.now();
  if (type === 'damage') {
    lastDamageFloatAt[targetKey] = now;
  }
  if (type === 'status') {
    const afterDamageAt = lastDamageFloatAt[targetKey] + Math.ceil(GAME_CONFIG.battle.hitIntervalMs / 2);
    const scheduledAt = Math.max(now, nextStatusFloatAt[targetKey], afterDamageAt);
    const delay = scheduledAt - now;
    nextStatusFloatAt[targetKey] = scheduledAt + GAME_CONFIG.battle.hitIntervalMs;
    if (delay > 0) {
      const timer = setTimeout(() => {
        pendingStatusFloatTimers[targetKey].delete(timer);
        renderCombatFloat(targetKey, type, value, iconText, statusType);
      }, delay);
      pendingStatusFloatTimers[targetKey].add(timer);
      return;
    }
  }
  renderCombatFloat(targetKey, type, value, iconText, statusType);
}

function renderCombatFloat(targetKey, type, value, iconText, statusType) {
  const container = targetKey === 'player' ? playerCombatFloat : enemyCombatFloat;
  const healthTrack = targetKey === 'player' ? battlePlayerMeter : battleEnemyMeter;
  container.style.left = `${healthTrack.offsetLeft + healthTrack.offsetWidth / 2}px`;
  container.style.top = `${healthTrack.offsetTop - 44}px`;
  const number = document.createElement('span');
  const activeCount = container.querySelectorAll('.combat-float-entry').length;
  const horizontalOffsets = [-24, 24, 0];
  number.className = 'combat-float-entry';
  number.style.left = `${horizontalOffsets[activeCount % horizontalOffsets.length]}px`;
  number.style.top = `${-Math.floor(activeCount / horizontalOffsets.length) * 18}px`;

  if (type === 'multiplier') {
    number.classList.add('is-multiplier');
    number.textContent = `×${formatMathNumber(value)}!`;
  } else if (type === 'status') {
    number.classList.add('is-status-gain', statusType === 'B' ? 'is-buff-gain' : 'is-debuff-gain');
    const icon = document.createElement('span');
    icon.className = 'combat-float-status-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = iconText;
    const count = document.createElement('strong');
    count.textContent = `+${value}`;
    number.append(icon, count);
  } else if (type === 'barrier') {
    number.classList.add('is-barrier');
    const badge = document.createElement('span');
    badge.className = 'combat-float-barrier';
    const shield = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    shield.setAttribute('class', 'combat-float-shield');
    shield.setAttribute('viewBox', '0 0 24 28');
    shield.setAttribute('aria-hidden', 'true');
    const shieldShape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    shieldShape.setAttribute('d', 'M12 1.5 21 5v7.2c0 6.4-3.7 10.8-9 14.3-5.3-3.5-9-7.9-9-14.3V5z');
    shieldShape.setAttribute('fill', '#123b87');
    shieldShape.setAttribute('stroke', '#79dcff');
    shieldShape.setAttribute('stroke-width', '1.7');
    shield.append(shieldShape);
    const count = document.createElement('strong');
    count.className = 'combat-float-barrier-count';
    count.textContent = value;
    badge.append(shield, count);
    number.append(badge);
  } else if (type === 'heal') {
    number.classList.add('is-heal');
    const icon = document.createElement('span');
    icon.className = 'combat-float-heal-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '✚';
    const count = document.createElement('strong');
    count.textContent = value;
    number.append(icon, count);
  } else {
    if (iconText) {
      const icon = document.createElement('span');
      icon.className = 'combat-float-status-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = iconText;
      number.append(icon);
    }
    const count = document.createElement('strong');
    count.textContent = `-${value}`;
    number.append(count);
  }
  number.addEventListener('animationend', () => number.remove(), { once: true });
  container.append(number);
  number.classList.add('is-floating');
}

function resetCombatFloats() {
  Object.keys(pendingStatusFloatTimers).forEach((targetKey) => {
    pendingStatusFloatTimers[targetKey].forEach((timer) => clearTimeout(timer));
    pendingStatusFloatTimers[targetKey].clear();
    nextStatusFloatAt[targetKey] = 0;
    lastDamageFloatAt[targetKey] = 0;
  });
  [playerCombatFloat, enemyCombatFloat].forEach((number) => {
    number.replaceChildren();
  });
}

function renderBattleScreen({ preservePlayerState = false } = {}) {
  resetCombatFloats();
  battleScreen.classList.remove('is-map-open', 'is-stage-map-open');
  battleTitle.textContent = '전투';
  battleEyebrow.textContent = 'TUTORIAL ENCOUNTER';
  battleLayout.hidden = false;
  battleTurnOrder.hidden = false;
  dungeonMapOverlay.hidden = true;
  dungeonMapChoiceOverlay.hidden = true;
  battleSkillsSection.hidden = false;
  battleSkillsSection.setAttribute('aria-label', '전투 기술');
  battleSkillGroups.forEach((group) => { group.hidden = false; });
  const player = characterStats[selectedCharacterId] || characterStats[1];
  const preserveRunState = preservePlayerState
    || (!testModeActive && !practiceModeActive && battleState.playerMaxHealth > 0);
  activeEnemyStats.turn.turncount = 1;
  battleTurnCount.textContent = '1턴';
  battlePlayerSymbol.textContent = player.symbol;
  battleState.playerHealth = preserveRunState
    ? Math.min(Math.max(0, battleState.playerHealth), player.health)
    : player.health;
  battleState.playerMaxHealth = player.health;
  battleState.playerBarrier = 0;
  battleState.enemyHealth = activeEnemyStats.health;
  battleState.enemyMaxHealth = activeEnemyStats.health;
  battleState.enemyBarrier = 0;
  battleState.resolving = false;
  battleState.resolved = false;
  Object.keys(combatStatusSlots).forEach((targetId) => {
    battleState.statusStacks[targetId] = {};
    Object.keys(statusDefinitions).forEach((type) => {
      battleState.statusStacks[targetId][type] = {};
      Object.keys(statusDefinitions[type]).forEach((number) => {
        battleState.statusStacks[targetId][type][number] = 0;
      });
    });
  });
  if (!preserveRunState) skillCooldowns.clear();
  battleState.cardPowerModifiers = { player: 0, enemy: 0 };
  battleState.goldAwarded = false;
  refreshPlayerSkillIcons();
  victoryScreen.hidden = true;
  battlePlayerMeter.setAttribute('aria-label', `${player.name} 체력`);
  battlePlayerMeter.setAttribute('aria-valuemax', player.health);
  battleEnemySymbol.textContent = activeEnemyStats.symbol;
  battleEnemyName.textContent = activeEnemyStats.name;
  battleEnemyMeter.setAttribute('aria-label', `${activeEnemyStats.name} 체력`);
  battleEnemyMeter.setAttribute('aria-valuemax', activeEnemyStats.health);
  updateBattleHealthBars();
  updateBattleStatusIndicators();
  configureEnemyActionsForTurn(activeEnemyStats.turn.turncount);
  const attackButton = document.querySelector('#basic-attack-skill');
  const basicSkill = getBattleSkill(player.basicSkillType, player.basicSkillNumber, 'player');
  setSkillIdentity(attackButton, player.basicSkillType, player.basicSkillNumber);
  attackButton.setAttribute('aria-label', `${basicSkill.name} 설명 보기`);
  updateSkillIcon(attackButton, basicSkill, basicSkill.power);
  const barrierButton = document.querySelector('#barrier-skill');
  const barrierSkill = getBattleSkill('S', 1);
  barrierButton.setAttribute('aria-label', `${barrierSkill.name} 설명 보기`);
  updateSkillIcon(barrierButton, barrierSkill, barrierSkill.barrierValue);
  const healButton = document.querySelector('#heal-skill');
  const healSkill = getBattleSkill('S', 2);
  healButton.setAttribute('aria-label', `${healSkill.name} 설명 보기`);
  updateSkillIcon(healButton, healSkill);
  playerActionSlots.forEach((slot, index) => {
    clearFieldSlotIcon(slot);
    slot.classList.remove('has-skill', 'can-place');
    delete slot.dataset.skillType;
    delete slot.dataset.skillNumber;
    delete slot.dataset.skillInstance;
    slot.setAttribute('aria-label', `플레이어 행동 빈칸 ${index + 1}. 기술을 선택한 뒤 이 칸을 눌러 배치하세요.`);
  });
  battleStartNotice.hidden = true;
  battleTurnOverlay.hidden = true;
  battleSkillsSection.removeAttribute('aria-busy');
  selectedBattleSkillType = null;
  selectedBattleSkillNumber = null;
  selectedBattleSkillInstance = null;
  battleSkillButtons.forEach((button) => {
    button.classList.remove('is-selected');
    button.setAttribute('aria-pressed', 'false');
    updateSkillCooldownButton(getSkillInstanceId(button));
  });

  configureBattleTurnOrder();
  hideBattleSkillDetail();
}

function getBattleSkill(type, number, modifierSide = null) {
  const player = characterStats[selectedCharacterId] || characterStats[1];
  const definitions = skillDefinitions[type];
  const definition = definitions && definitions[number];
  if (!definition || definition.number !== number) return null;
  const resolve = (value) => typeof value === 'function' ? value(player, selectedCharacterId) : value;
  const resolvedPower = resolve(definition.power);
  return {
    type,
    number: definition.number,
    modifierSide,
    ...definition,
    name: resolve(definition.name),
    description: resolve(definition.description),
    power: modifierSide && type === 'A'
      ? Math.max(0, resolvedPower + (battleState.cardPowerModifiers?.[modifierSide] || 0))
      : resolvedPower,
    barrierValue: typeof definition.barrierValue === 'function'
      ? definition.barrierValue
      : resolve(definition.barrierValue),
  };
}

function getSkillStat(skill) {
  if (skill.type === 'A') return skill.power;
  if (skill.type === 'S') return skill.barrierValue;
  return '';
}

function formatSkillStat(skill, stat = getSkillStat(skill)) {
  if (!stat) return '';
  return `${stat}${skill.hitCount > 1 ? `×${skill.hitCount}` : ''}`;
}

function updateSkillIcon(icon, skill, stat = getSkillStat(skill)) {
  icon.querySelector('.battle-skill-glyph').textContent = skill.icon;
  const statBadge = icon.querySelector('.battle-skill-stat');
  if (!statBadge) return;
  statBadge.textContent = formatSkillStat(skill, stat);
  statBadge.hidden = !stat;
}

function updateFieldSlotIcon(slot, skill) {
  const icon = slot.querySelector('.slot-icon');
  if (!icon || !skill) return;
  const stat = slot.querySelector('.slot-stat');
  icon.textContent = skill.icon;
  icon.hidden = false;
  if (!stat) return;
  const rawStat = skill.type === 'S' ? skill.barrierValue : getSkillStat(skill);
  const statText = typeof rawStat === 'number' && rawStat > 0 ? formatSkillStat(skill, rawStat) : '';
  stat.textContent = statText;
  stat.hidden = !statText;
}

function clearFieldSlotIcon(slot) {
  const icon = slot.querySelector('.slot-icon');
  if (icon) {
    icon.hidden = true;
    icon.textContent = '';
  }
  const stat = slot.querySelector('.slot-stat');
  if (stat) {
    stat.hidden = true;
    stat.textContent = '';
  }
}

function bindBattleSkillButton(button) {
  button.setAttribute('aria-pressed', 'false');
}

function refreshBattleSkillButtons() {
  battleSkillButtons = [...battleSkillsSection.querySelectorAll('[data-skill-type][data-skill-number]')];
}

function addRewardSkill(type, number) {
  const skill = getBattleSkill(type, number);
  if (!skill) return;
  const button = battleSkillButtonTemplate.content.firstElementChild.cloneNode(true);
  button.classList.add('reward-skill-icon');
  setSkillIdentity(button, type, number);
  button.dataset.skillInstance = String(++skillInstanceId);
  button.setAttribute('aria-label', `${skill.name} 설명 보기`);
  button.querySelector('.battle-skill-glyph').textContent = skill.icon;
  const stat = getSkillStat(skill);
  const statBadge = button.querySelector('.battle-skill-stat');
  statBadge.textContent = formatSkillStat(skill, stat);
  statBadge.hidden = !stat;
  const skillGroup = battleSkillGroups.find((group) => group.dataset.skillType === type);
  if (!skillGroup) throw new Error(`Unknown skill group for type: ${type}`);
  skillGroup.querySelector('.battle-skill-icons').append(button);
  bindBattleSkillButton(button);
  refreshBattleSkillButtons();
}

function clearRewardSkills() {
  document.querySelectorAll('.reward-skill-icon').forEach((button) => {
    skillCooldowns.delete(getSkillInstanceId(button));
    button.remove();
  });
  refreshBattleSkillButtons();
  if (rewardSkills.some(({ type, number }) =>
    type === selectedBattleSkillType && number === selectedBattleSkillNumber
  )) {
    selectedBattleSkillType = null;
    selectedBattleSkillNumber = null;
    selectedBattleSkillInstance = null;
  }
  selectedRewardSkillType = null;
  selectedRewardSkillNumber = null;
}

function finishSkillReward() {
  if (selectedRewardSkillType === null || selectedRewardSkillNumber === null) return;
  const type = selectedRewardSkillType;
  const number = selectedRewardSkillNumber;
  selectedRewardSkillType = null;
  selectedRewardSkillNumber = null;
  addRewardSkill(type, number);
  closeVictoryScreen();
}

async function closeVictoryScreen() {
  if (!victoryScreen.hidden) await pptExit([victoryScreen]);
  victoryScreen.hidden = true;
  if (testModeActive) {
    openTestMenu(false);
    return;
  }
  if (practiceModeActive) {
    renderBattleScreen({ preservePlayerState: true });
    battleScreen.hidden = false;
    openBattleResetButton.focus();
    return;
  }
  if (!tutorialActive) {
    showAdventureMap();
    return;
  }
  if (tutorialActive && tutorialBattlePhase) {
    tutorialStep = 24;
    showDungeonMap();
    renderTutorialStep();
    dialogueNextButton.focus();
    return;
  }
  tutorialStep = tutorialResumeStep;
  showDungeonMap();
  renderTutorialStep();
  dialogueNextButton.focus();
}

function selectRewardSkill(type, number, option, showDescription = false) {
  const skill = getBattleSkill(type, number);
  if (!skill) return;
  selectedRewardSkillType = type;
  selectedRewardSkillNumber = number;
  skillRewardOptions.querySelectorAll('.skill-reward-option').forEach((item) => {
    item.classList.toggle('is-selected', item === option);
    item.setAttribute('aria-pressed', String(item === option));
  });
  skillRewardDescription.hidden = !showDescription;
  if (showDescription) {
    fillSkillDetail(skill, {
      icon: rewardSkillDetailIcon,
      stat: rewardSkillDetailStat,
      level: rewardSkillDetailLevel,
      name: rewardSkillDetailName,
      description: rewardSkillDetailCopy,
      relatedEffects: rewardSkillRelatedEffects,
    });
  }
  takeSkillRewardButton.disabled = false;
}

function updateVictoryRerollButton() {
  victoryRerollButton.disabled = playerGold < VICTORY_REROLL_COST;
  victoryRerollButton.textContent = `리롤 🪙${VICTORY_REROLL_COST}`;
}

function renderSkillRewardOptions() {
  selectedRewardSkillType = null;
  selectedRewardSkillNumber = null;
  skillRewardDescription.hidden = true;
  takeSkillRewardButton.disabled = true;
  const options = [];
  getRandomRewardSkills().forEach(({ type, number }) => {
    const skill = getBattleSkill(type, number);
    const option = document.createElement('button');
    option.className = 'skill-reward-option';
    option.type = 'button';
    option.setAttribute('aria-pressed', 'false');
    setSkillIdentity(option, type, number);
    option.innerHTML = '<span class="skill-reward-preview battle-skill-icon"><span class="battle-skill-glyph" aria-hidden="true"></span><span class="battle-skill-stat" aria-hidden="true"></span></span>';
    option.querySelector('.battle-skill-glyph').textContent = skill.icon;
    option.querySelector('.battle-skill-stat').textContent = formatSkillStat(skill);
    option.addEventListener('click', (event) => {
      const clickedIcon = event.target.closest('.skill-reward-preview');
      const identity = getSkillIdentity(option);
      if (identity) selectRewardSkill(identity.type, identity.number, option, Boolean(clickedIcon));
    });
    options.push(option);
  });
  return animateSwapChildren(skillRewardOptions, options);
}

function showSkillReward() {
  const gainedGold = awardBattleGold();
  victoryGoldDisplay.hidden = gainedGold < 1;
  victoryGoldDisplay.textContent = `🪙 +${gainedGold} 골드 획득`;
  updateVictoryRerollButton();
  renderSkillRewardOptions();
  victoryScreen.hidden = false;
  if (tutorialActive && tutorialBattlePhase) {
    tutorialStep = 22;
    renderTutorialStep();
  }
  skipSkillRewardButton.focus();
}

function getSkillInstanceId(button) {
  return button.dataset.skillInstance;
}

function updateSkillCooldownButton(instanceId) {
  const button = battleSkillButtons.find((item) => getSkillInstanceId(item) === instanceId);
  const skill = button ? getBattleSkillFromElement(button) : null;
  if (!button || !skill) return;
  updateSkillIcon(button, skill);

  const turnsLeft = skillCooldowns.get(instanceId) || 0;
  const active = turnsLeft > 0;
  const cooldown = button.querySelector('.skill-cooldown');
  button.classList.toggle('on-cooldown', active);
  button.disabled = active || battleState.resolving;
  cooldown.hidden = !active;
  cooldown.textContent = active ? String(turnsLeft) : '';
  button.setAttribute('aria-label', active
    ? `${skill.name}, 쿨타임 ${turnsLeft}턴. 행동 칸에서 빼면 초기화됩니다.`
    : `${skill.name} 설명 보기`);
}

function setSkillCooldown(instanceId, type, number, active) {
  const skill = getBattleSkill(type, number);
  if (!skill) return;
  if (active) skillCooldowns.set(instanceId, skill.cooldownTurns);
  else skillCooldowns.delete(instanceId);
  updateSkillCooldownButton(instanceId);
}

function reduceSkillCooldowns() {
  [...skillCooldowns.entries()].forEach(([instanceId, turnsLeft]) => {
    if (turnsLeft <= 1) skillCooldowns.delete(instanceId);
    else skillCooldowns.set(instanceId, turnsLeft - 1);
    updateSkillCooldownButton(instanceId);
  });
}

function hideBattleSkillDetail() {
  battleSkillDetail.hidden = true;
  Object.values(combatStatusSlots).forEach((slots) => {
    slots.buff.setAttribute('aria-expanded', 'false');
    slots.debuff.setAttribute('aria-expanded', 'false');
  });
}

function fillSkillDetail(skill, detail) {
  detail.icon.textContent = skill.icon;
  detail.stat.textContent = formatSkillStat(skill);
  detail.level.textContent = `Lv.${skill.level}`;
  detail.name.textContent = skill.name;
  detail.description.textContent = skill.description;
  renderRelatedEffectDetails(detail.relatedEffects, getRelatedEffects('skill', skill.type, skill.number, skill.modifierSide || null));
}

detailScreen.addEventListener('click', (event) => {
  const icon = event.target.closest('.character-skill-icon');
  if (icon) {
    const skill = getBattleSkillFromElement(icon);
    if (!skill) return;
    fillSkillDetail(skill, {
      icon: characterSkillDetailIcon,
      stat: characterSkillDetailStat,
      level: characterSkillDetailLevel,
      name: characterSkillDetailName,
      description: characterSkillDetailDescription,
      relatedEffects: characterSkillRelatedEffects,
    });
    characterSkillDetail.hidden = false;
    [detailBasicSkill, detailBarrierSkill, detailHealSkill].forEach((skillIcon) => {
      skillIcon.setAttribute('aria-expanded', String(skillIcon === icon));
    });
    return;
  }

  hideCharacterSkillDetail();
});

function showBattleSkillDetail(skill) {
  fillSkillDetail(skill, {
    icon: battleSkillDetailIcon,
    stat: battleSkillDetailStat,
    level: battleSkillDetailLevel,
    name: battleSkillDetailName,
    description: battleSkillDetailDescription,
    relatedEffects: battleSkillRelatedEffects,
  });
  Object.values(combatStatusSlots).forEach((slots) => {
    slots.buff.setAttribute('aria-expanded', 'false');
    slots.debuff.setAttribute('aria-expanded', 'false');
  });
  battleSkillDetail.hidden = false;
}

function getRelatedEffects(entryKind, type, number, modifierSide = null) {
  const related = [];
  const visit = (kind, effectType, effectNumber, depth, ancestors) => {
    const id = `${kind}:${effectType}${effectNumber}`;
    if (ancestors.has(id)) return;
    const nextAncestors = new Set(ancestors);
    nextAncestors.add(id);

    const definition = kind === 'skill'
      ? getBattleSkill(effectType, effectNumber, modifierSide)
      : statusDefinitions[effectType] && statusDefinitions[effectType][effectNumber];
    if (!definition) return;

    const additionalSkillChildren = (definition.skills || [])
      .filter(({ skillType, skillNumber }) => skillType && skillNumber)
      .map(({ skillType, skillNumber }) => ({ kind: 'skill', type: skillType, number: skillNumber }));
    const children = kind === 'skill'
      ? [...(definition.effectsOnUse || []), ...(definition.effectsOnHit || [])]
        .map(({ statusType, statusNumber, skillType, skillNumber }) => {
          if (statusType) return { kind: 'status', type: statusType, number: statusNumber };
          if (skillType && skillNumber) return { kind: 'skill', type: skillType, number: skillNumber };
          return null;
        })
        .filter(Boolean)
        .concat(additionalSkillChildren)
      : (definition.appliesStatusType && definition.appliesStatusNumber
        ? [{ kind: 'status', type: definition.appliesStatusType, number: definition.appliesStatusNumber }]
        : [])
        .concat(additionalSkillChildren);
    const uniqueChildren = new Map(children.map((child) => [`${child.kind}:${child.type}${child.number}`, child]));

    uniqueChildren.forEach((child) => {
      const childId = `${child.kind}:${child.type}${child.number}`;
      if (nextAncestors.has(childId)) return;
      const childDefinition = child.kind === 'skill'
        ? getBattleSkill(child.type, child.number, modifierSide)
        : statusDefinitions[child.type] && statusDefinitions[child.type][child.number];
      if (!childDefinition) return;
      related.push({ ...child, definition: childDefinition, depth });
      visit(child.kind, child.type, child.number, depth + 1, nextAncestors);
    });
  };

  visit(entryKind, type, number, 0, new Set());
  return related;
}

function renderRelatedEffectDetails(container, entries) {
  container.replaceChildren();
  container.hidden = entries.length === 0;
  if (entries.length === 0) return;

  entries.forEach(({ kind, type, definition, depth }) => {
    const item = document.createElement('article');
    const icon = document.createElement('span');
    const heading = document.createElement('div');
    const name = document.createElement('strong');
    const category = document.createElement('span');
    const description = document.createElement('p');
    item.className = 'related-effect-item';
    if (depth > 0) item.classList.add('is-nested');
    icon.className = 'related-effect-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = definition.icon;
    heading.className = 'related-effect-heading';
    name.textContent = definition.name;
    category.className = 'related-effect-category';
    category.textContent = kind === 'skill'
      ? (type === 'A' ? '공격 기술' : '특수 기술')
      : (type === 'B' ? '버프' : '디버프');
    description.textContent = definition.description;
    heading.append(name, category);
    item.append(icon, heading, description);
    container.append(item);
  });
}

function showBattleStatusDetail(targetId, type, slot) {
  const kind = type === 'B' ? '버프' : '디버프';
  const activeStatuses = getStatusEntries().filter(({ type: statusType, number }) =>
    statusType === type && getStatusStacks(targetId, statusType, number) > 0
  );
  const status = activeStatuses[0];
  if (status) {
    const stacks = getStatusStacks(targetId, status.type, status.number);
    battleSkillDetailIcon.textContent = status.definition.icon;
    battleSkillDetailStat.textContent = `${stacks}중첩`;
    battleSkillDetailLevel.textContent = '';
    battleSkillDetailName.textContent = status.definition.name;
    battleSkillDetailDescription.textContent = status.definition.description;
    renderRelatedEffectDetails(battleSkillRelatedEffects, getRelatedEffects('status', status.type, status.number));
  } else {
    battleSkillDetailIcon.textContent = type === 'B' ? '▲' : '▼';
    battleSkillDetailStat.textContent = '';
    battleSkillDetailLevel.textContent = '';
    battleSkillDetailName.textContent = `${kind} 없음`;
    battleSkillDetailDescription.textContent = `적용된 ${kind}가 없습니다.`;
    renderRelatedEffectDetails(battleSkillRelatedEffects, []);
  }

  Object.values(combatStatusSlots).forEach((slots) => {
    slots.buff.setAttribute('aria-expanded', 'false');
    slots.debuff.setAttribute('aria-expanded', 'false');
  });
  slot.setAttribute('aria-expanded', 'true');
  battleSkillDetail.hidden = false;
}

Object.entries(combatStatusSlots).forEach(([targetId, slots]) => {
  [['B', slots.buff], ['D', slots.debuff]].forEach(([type, slot]) => {
    slot.addEventListener('click', (event) => {
      event.stopPropagation();
      if (battleState.resolving) return;
      showBattleStatusDetail(targetId, type, slot);
    });
  });
});

function selectBattleSkill(type, number, selectedButton) {
  const skill = getBattleSkill(type, number, 'player');
  if (!skill) return;

  [...playerActionSlots, ...enemyActionSlots].forEach((slot) => slot.classList.remove('is-action-active', 'is-remove-armed'));
  selectedBattleSkillType = type;
  selectedBattleSkillNumber = number;
  selectedBattleSkillInstance = getSkillInstanceId(selectedButton);
  playerActionSlots.forEach((slot) => {
    slot.classList.remove('can-place');
    if (!slot.classList.contains('has-skill')) {
      slot.classList.add('can-place');
      slot.setAttribute('aria-label', `선택한 기술 ${skill.name}. 이 플레이어 빈칸을 눌러 배치하세요.`);
    }
  });
  battleSkillButtons.forEach((button) => {
    const isSelected = button === selectedButton;
    button.classList.toggle('is-selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
  showBattleSkillDetail(skill);
}

battleSkillButtons.forEach(bindBattleSkillButton);
battleSkillButtons.forEach((button) => {
  if (!button.dataset.skillInstance) button.dataset.skillInstance = String(++skillInstanceId);
});
refreshBattleSkillButtons();

battleSkillsSection.addEventListener('click', (event) => {
  if (battleState.resolving) return;
  const button = event.target.closest('[data-skill-type][data-skill-number]');
  if (!button || !battleSkillsSection.contains(button) || button.disabled) return;
  const identity = getSkillIdentity(button);
  if (identity) selectBattleSkill(identity.type, identity.number, button);
});

battleSkillDetail.addEventListener('click', (event) => {
  event.stopPropagation();
  hideBattleSkillDetail();
});

skillRewardDescription.addEventListener('click', (event) => {
  event.stopPropagation();
  skillRewardDescription.hidden = true;
});

document.addEventListener('click', (event) => {
  if (
    !victoryScreen.hidden &&
    selectedRewardSkillType !== null &&
    !event.target.closest('.skill-reward-option, .skill-reward-description, #skip-skill-reward, #take-skill-reward')
  ) {
    selectedRewardSkillType = null;
    selectedRewardSkillNumber = null;
    skillRewardOptions.querySelectorAll('.skill-reward-option').forEach((option) => {
      option.classList.remove('is-selected');
      option.setAttribute('aria-pressed', 'false');
    });
    skillRewardDescription.hidden = true;
    takeSkillRewardButton.disabled = true;
  }

  if (
    event.target.closest('[data-skill-type][data-skill-number]') ||
    (selectedBattleSkillType !== null && event.target.closest('.player-turn-slot')) ||
    (battleSkillDetail.hidden && selectedBattleSkillType === null)
  ) return;

  selectedBattleSkillType = null;
  selectedBattleSkillNumber = null;
  selectedBattleSkillInstance = null;
  playerActionSlots.forEach((slot, index) => {
    slot.classList.remove('can-place', 'is-remove-armed', 'is-action-active');
    if (!slot.classList.contains('has-skill')) {
      slot.setAttribute('aria-label', `플레이어 행동 빈칸 ${index + 1}. 기술을 선택한 뒤 이 칸을 눌러 배치하세요.`);
    }
  });
  battleSkillButtons.forEach((button) => {
    button.classList.remove('is-selected');
    button.setAttribute('aria-pressed', 'false');
  });
  enemyActionSlots.forEach((slot) => slot.classList.remove('is-action-active'));
  hideBattleSkillDetail();
});

function removeActionSkill(slot) {
  const identity = getSkillIdentity(slot);
  const instanceId = slot.dataset.skillInstance;
  if (!identity) return;
  setSkillCooldown(instanceId, identity.type, identity.number, false);
  delete slot.dataset.skillType;
  delete slot.dataset.skillNumber;
  delete slot.dataset.skillInstance;
  clearFieldSlotIcon(slot);
  slot.classList.remove('has-skill', 'can-place', 'is-remove-armed', 'is-action-active');
  slot.setAttribute('aria-label', '플레이어 행동 빈칸. 기술을 선택한 뒤 이 칸을 눌러 배치하세요.');
  updateBattleStartNotice();
  if (tutorialBattlePhase && tutorialStep === 9) renderTutorialStep();
}

const STAGE_MAP_SHIELD_SVG = '<svg class="stage-map-shield" viewBox="0 0 24 28" aria-hidden="true" focusable="false"><path d="M12 1.5 21 5v7.2c0 6.4-3.7 10.8-9 14.3-5.3-3.5-9-7.9-9-14.3V5z"></path></svg>';
const STAGE_MAP_STAIRS_SVG = '<svg class="stage-map-stairs" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 19h5v-5h5V9h5V4"></path></svg>';
const STAGE_MAP_STATE_LABELS = {
  unvisited: '미방문',
  visited: '방문 완료',
  current: '현재 위치',
  exit: '출구',
};
const stageMapChoices = document.querySelector('#stage-map-choices');
const stageMapTiles = [
  { id: 'start', zone: 'start', kind: 'start', label: '시작 지점', column: 0, row: 1, layoutColumn: 1, layoutRow: 1, layoutRowSpan: 2, initialState: 'visited' },
  { id: 'path-top-left', zone: 'path', kind: 'tile', label: '이동 경로 왼쪽 위', column: 1, row: 0, layoutColumn: 1, layoutRow: 1, layoutRowSpan: 1, initialState: 'unvisited' },
  { id: 'path-bottom-left', zone: 'path', kind: 'tile', label: '이동 경로 왼쪽 아래', column: 1, row: 2, layoutColumn: 1, layoutRow: 2, layoutRowSpan: 1, initialState: 'unvisited' },
  { id: 'path-top-right', zone: 'path', kind: 'tile', label: '이동 경로 오른쪽 위', column: 2, row: 0, layoutColumn: 2, layoutRow: 1, layoutRowSpan: 1, initialState: 'unvisited' },
  { id: 'path-bottom-right', zone: 'path', kind: 'tile', label: '이동 경로 오른쪽 아래', column: 2, row: 2, layoutColumn: 2, layoutRow: 2, layoutRowSpan: 1, initialState: 'unvisited' },
  { id: 'corridor', zone: 'corridor', kind: 'span', label: '연결 통로', column: 3, row: 1, layoutColumn: 1, layoutRow: 1, layoutRowSpan: 2, initialState: 'unvisited' },
  ...Array.from({ length: 3 }, (_, row) => Array.from({ length: 3 }, (_, column) => ({
    id: `plaza-${row}-${column}`,
    zone: 'plaza',
    kind: 'tile',
    label: `중앙 광장 ${row + 1}행 ${column + 1}열`,
    column: column + 4,
    row,
    layoutColumn: column + 1,
    layoutRow: row + 1,
    layoutRowSpan: 1,
    initialState: 'unvisited',
  }))).flat(),
  { id: 'right-corridor', zone: 'right', kind: 'span', label: '우측 통로', column: 7, row: 1, layoutColumn: 1, layoutRow: 1, layoutRowSpan: 2, initialState: 'unvisited' },
  { id: 'right-top-left', zone: 'right', kind: 'tile', label: '우측 타일 왼쪽 위', column: 8, row: 0, layoutColumn: 2, layoutRow: 1, layoutRowSpan: 1, initialState: 'unvisited' },
  { id: 'right-bottom-left', zone: 'right', kind: 'tile', label: '우측 타일 왼쪽 아래', column: 8, row: 2, layoutColumn: 2, layoutRow: 2, layoutRowSpan: 1, initialState: 'unvisited' },
  { id: 'right-top-right', zone: 'right', kind: 'tile', label: '우측 타일 오른쪽 위', column: 9, row: 0, layoutColumn: 3, layoutRow: 1, layoutRowSpan: 1, initialState: 'unvisited' },
  { id: 'right-bottom-right', zone: 'right', kind: 'tile', label: '우측 타일 오른쪽 아래', column: 9, row: 2, layoutColumn: 3, layoutRow: 2, layoutRowSpan: 1, initialState: 'unvisited' },
  { id: 'exit', zone: 'right', kind: 'exit', label: '출구', column: 10, row: 1, layoutColumn: 4, layoutRow: 1, layoutRowSpan: 2, initialState: 'exit' },
].map((tile) => ({ ...tile, state: tile.initialState, eventId: null }));
const stageMapTileById = new Map(stageMapTiles.map((tile) => [tile.id, tile]));
const stageMapAdjacency = {
  start: ['path-top-left', 'path-bottom-left'],
  'path-top-left': ['start', 'path-bottom-left', 'path-top-right'],
  'path-bottom-left': ['start', 'path-top-left', 'path-bottom-right'],
  'path-top-right': ['path-top-left', 'path-bottom-right', 'corridor'],
  'path-bottom-right': ['path-bottom-left', 'path-top-right', 'corridor'],
  corridor: ['path-top-right', 'path-bottom-right', 'plaza-0-0', 'plaza-1-0', 'plaza-2-0'],
  'right-corridor': ['plaza-0-2', 'plaza-1-2', 'plaza-2-2', 'right-top-left', 'right-bottom-left'],
  'right-top-left': ['right-corridor', 'right-bottom-left', 'right-top-right'],
  'right-bottom-left': ['right-corridor', 'right-top-left', 'right-bottom-right'],
  'right-top-right': ['right-top-left', 'right-bottom-right', 'exit'],
  'right-bottom-right': ['right-bottom-left', 'right-top-right', 'exit'],
  exit: ['right-top-right', 'right-bottom-right'],
};
for (let row = 0; row < 3; row += 1) {
  for (let column = 0; column < 3; column += 1) {
    const id = `plaza-${row}-${column}`;
    const neighbors = [];
    if (row > 0) neighbors.push(`plaza-${row - 1}-${column}`);
    if (row < 2) neighbors.push(`plaza-${row + 1}-${column}`);
    if (column > 0) neighbors.push(`plaza-${row}-${column - 1}`);
    if (column < 2) neighbors.push(`plaza-${row}-${column + 1}`);
    if (column === 0) neighbors.push('corridor');
    if (column === 2) neighbors.push('right-corridor');
    stageMapAdjacency[id] = neighbors;
  }
}
let stageMapCurrentId = 'start';
let stageMapBossDefeated = false;
let stageMapBuilt = false;
const stageMapTileElements = new Map();

function getStageMapTile(tileId) {
  return stageMapTileById.get(tileId) || null;
}

function getStageMapAdjacentIds(tileId) {
  return [...(stageMapAdjacency[tileId] || [])];
}

function getStageMapForwardTargets(tileId = stageMapCurrentId) {
  const current = getStageMapTile(tileId);
  if (!current) return [];
  return getStageMapAdjacentIds(current.id)
    .map(getStageMapTile)
    .filter((tile) => tile && tile.column > current.column)
    .sort((a, b) => (a.row - b.row) || (a.column - b.column));
}

const STAGE_MAP_EVENT_IDS = { battle: 1, treasure: 2, merchant: 3, elite: 4, camp: 5 };
function pickStageMapEvent(eventIds) {
  return eventIds[Math.floor(Math.random() * eventIds.length)];
}

function ensureStageMapEvent(tile) {
  if (!tile || tile.kind === 'exit' || tile.kind === 'start') return null;
  if (tile.eventId) return tile.eventId;
  if (tutorialActive && !tutorialBattlePhase) {
    tile.eventId = STAGE_MAP_EVENT_IDS.battle;
    return tile.eventId;
  }
  if (tile.zone === 'plaza') {
    if (tile.layoutColumn - 1 === tile.row) {
      tile.eventId = STAGE_MAP_EVENT_IDS.camp;
      return tile.eventId;
    }
    const rowTiles = stageMapTiles.filter((candidate) => candidate.zone === 'plaza' && candidate.row === tile.row);
    const merchantSeen = rowTiles.some((candidate) => candidate.eventId === STAGE_MAP_EVENT_IDS.merchant);
    const nonCampTiles = rowTiles
      .filter((candidate) => candidate.layoutColumn - 1 !== candidate.row)
      .sort((a, b) => a.layoutColumn - b.layoutColumn);
    const slotIndex = nonCampTiles.findIndex((candidate) => candidate.id === tile.id);
    tile.eventId = slotIndex === 0
      ? pickStageMapEvent(merchantSeen
        ? [STAGE_MAP_EVENT_IDS.battle, STAGE_MAP_EVENT_IDS.treasure]
        : [STAGE_MAP_EVENT_IDS.battle, STAGE_MAP_EVENT_IDS.treasure, STAGE_MAP_EVENT_IDS.merchant])
      : merchantSeen
        ? pickStageMapEvent([STAGE_MAP_EVENT_IDS.battle, STAGE_MAP_EVENT_IDS.treasure])
        : STAGE_MAP_EVENT_IDS.merchant;
    return tile.eventId;
  }
  tile.eventId = tile.layoutRowSpan > 1
    ? STAGE_MAP_EVENT_IDS.elite
    : pickStageMapEvent([STAGE_MAP_EVENT_IDS.battle, STAGE_MAP_EVENT_IDS.treasure]);
  return tile.eventId;
}

function getStageMapEventDefinition(tile) {
  const eventId = tile?.eventId;
  return eventId ? gameEventLoaders.E[eventId] : null;
}

function getStageMapChoiceLabel(target, current) {
  if (target.kind === 'exit') return '출구';
  if (target.row < current.row) return '위쪽 칸';
  if (target.row > current.row) return '아래쪽 칸';
  if (target.row === 0) return '위쪽 칸';
  if (target.row === 2) return '아래쪽 칸';
  return '앞쪽 칸';
}

function setStageMapTileState(tileId, state) {
  if (!Object.hasOwn(STAGE_MAP_STATE_LABELS, state)) return false;
  const tile = getStageMapTile(tileId);
  if (!tile) return false;
  if (state === 'current') return moveStageMapPlayer(tileId);
  if (tile.id === stageMapCurrentId) {
    adventureMapStatus.textContent = '현재 타일은 이동으로만 변경할 수 있습니다.';
    return false;
  }
  tile.state = state;
  renderStageMap();
  return true;
}

function moveStageMapPlayer(targetId) {
  const target = getStageMapTile(targetId);
  const forwardTargets = getStageMapForwardTargets(stageMapCurrentId);
  if (!target || !forwardTargets.some((tile) => tile.id === targetId)) {
    adventureMapStatus.textContent = '카드 칸의 선택지로만 앞으로 이동할 수 있습니다.';
    return false;
  }
  const previous = getStageMapTile(stageMapCurrentId);
  if (previous) previous.state = 'visited';
  target.state = 'current';
  stageMapCurrentId = targetId;
  const message = target.id === 'exit'
    ? '출구에 도착했습니다. 카드 칸에서 전투를 시작하세요.'
    : `${target.label}으로 이동했습니다. 아래 선택지에서 다음 칸을 고르세요.`;
  renderStageMap(message);
  return true;
}

function loadEmptyStageEvent() {
  renderStageMap('빈칸으로 이동했습니다. 다음 선택지를 고르세요.');
}

function getTreasureCardChoices() {
  const pool = [];
  Object.entries(skillDefinitions).forEach(([type, definitions]) => {
    Object.values(definitions).forEach((definition) => {
      if (definition.level >= 3) pool.push({ type, number: definition.number });
    });
  });
  return shuffleItems(pool).slice(0, 2);
}

async function openTreasureChest() {
  const overlay = document.createElement('div');
  overlay.className = 'treasure-overlay';
  overlay.innerHTML = `<div class="treasure-panel">
      <div class="treasure-chest-icon" aria-hidden="true">🧰</div>
      <p class="treasure-message">보물 상자입니다. 문제를 풀면 열립니다.</p>
      <button class="treasure-open-button" type="button">문제 풀고 열기</button>
      <div class="treasure-card-slots" hidden></div>
    </div>`;
  battleScreen.appendChild(overlay);
  const openButton = overlay.querySelector('.treasure-open-button');
  await new Promise((resolve) => openButton.addEventListener('click', resolve, { once: true }));
  openButton.hidden = true;
  overlay.hidden = true;
  battleSkillsSection.hidden = false;
  await showTreasureMathQuestion();
  battleSkillsSection.hidden = true;
  overlay.hidden = false;
  if (Math.random() < 0.5) {
    await pptExit([overlay]);
    overlay.remove();
    const enemy = selectActiveEnemyStats('normal', 5);
    await loadBattleEvent(null, `vs ${enemy.name}`);
    return;
  }
  overlay.querySelector('.treasure-message').textContent = '상자가 열렸습니다! 카드 하나를 선택하세요.';
  const slots = overlay.querySelector('.treasure-card-slots');
  const picked = await new Promise((resolve) => {
    getTreasureCardChoices().forEach(({ type, number }, index) => {
      const skill = getBattleSkill(type, number);
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'treasure-card-slot';
      slot.innerHTML = `<span class="treasure-card-slot-label">${index + 1}번 칸</span><span class="treasure-card-icon battle-skill-icon"><span class="battle-skill-glyph" aria-hidden="true">${skill.icon}</span><span class="battle-skill-stat" aria-hidden="true">${formatSkillStat(skill)}</span></span><strong>${skill.name}</strong><span class="treasure-card-level">Lv.${skill.level}</span>`;
      slot.addEventListener('click', () => resolve({ type, number, skill }), { once: true });
      slots.append(slot);
    });
    slots.hidden = false;
  });
  addRewardSkill(picked.type, picked.number);
  await pptExit([overlay]);
  overlay.remove();
  renderStageMap(`보물 상자에서 ${picked.skill.name} 카드를 획득했습니다. 다음 선택지를 고르세요.`);
}

async function loadTreasureStageEvent() {
  stageMapChoices.inert = true;
  adventureMapStatus.textContent = '보물을 찾는 중입니다...';
  await new Promise((resolve) => setTimeout(resolve, 3000));
  if (Math.random() < 0.5) {
    await loadBattleEvent();
    return;
  }
  await openTreasureChest();
}

const npc = {
  1: {
    name: '상인',
    cardlevel: [3, 5],
    cost: [0, 16, 32, 48, 64, 80],
    in: '어서오게.',
    out: '잘 가시게.',
    cantbuy: '무언가를 살땐 돈이 필요하고 못 배웠나?',
    buy: '고맙네.',
    rerollcost: 20,
  },
};

function getMerchantCardPrice(npcDefinition, level) {
  const costs = npcDefinition.cost || [];
  const price = costs[level] !== undefined ? costs[level] : (costs[0] || 0);
  return Math.max(0, Math.floor(Number(price) || 0));
}

function getMerchantCardChoices(npcDefinition) {
  const [minLevel, maxLevel] = npcDefinition.cardlevel || [3, 5];
  const pool = [];
  Object.entries(skillDefinitions).forEach(([type, definitions]) => {
    Object.values(definitions).forEach((definition) => {
      if (definition.level >= minLevel && definition.level <= maxLevel) pool.push({ type, number: definition.number });
    });
  });
  return shuffleItems(pool).slice(0, 4);
}

async function loadMerchantStageEvent() {
  const merchant = npc[1];
  stageMapChoices.inert = true;
  const overlay = document.createElement('div');
  overlay.className = 'merchant-overlay';
  overlay.innerHTML = `<div class="merchant-header">
      <div class="merchant-title-block">
        <h3 class="merchant-title">상인</h3>
      </div>
      <div class="merchant-gold"></div>
    </div>
    <p class="merchant-status"></p>
    <div class="merchant-cards"></div>
    <div class="merchant-footer">
      <button class="merchant-reroll-button" type="button">리롤 🪙${merchant.rerollcost || 0}</button>
      <button class="merchant-exit-button" type="button">나가기</button>
    </div>
    <div class="merchant-detail-backdrop" hidden>
      <div class="merchant-detail" role="dialog" aria-modal="true" aria-label="카드 설명">
        <button class="merchant-detail-close" type="button" aria-label="설명 닫기">✕</button>
        <div class="merchant-detail-main">
          <span class="skill-detail-preview merchant-detail-preview"><span class="battle-skill-glyph" aria-hidden="true"></span><span class="battle-skill-stat" aria-hidden="true"></span></span>
          <div class="merchant-detail-copy">
            <span class="skill-detail-level"></span>
            <strong class="merchant-detail-name"></strong>
            <p class="merchant-detail-description"></p>
          </div>
        </div>
        <div class="related-effect-details merchant-detail-related" hidden></div>
        <div class="merchant-detail-footer">
          <span class="merchant-detail-gold"></span>
          <button class="merchant-buy-button" type="button">구입하기</button>
        </div>
      </div>
    </div>`;
  battleScreen.appendChild(overlay);
  const statusEl = overlay.querySelector('.merchant-status');
  const goldEl = overlay.querySelector('.merchant-gold');
  const cardsEl = overlay.querySelector('.merchant-cards');
  const updateMerchantGold = () => { goldEl.textContent = `🪙 ${playerGold}`; };
  const detailBackdrop = overlay.querySelector('.merchant-detail-backdrop');
  const detailGoldEl = overlay.querySelector('.merchant-detail-gold');
  let detailSelection = null;
  const closeMerchantDetail = async () => {
    detailSelection = null;
    await pptExit([detailBackdrop.querySelector('.merchant-detail')]);
    detailBackdrop.hidden = true;
  };
  const openMerchantDetail = (type, number, price, card) => {
    const skill = getBattleSkill(type, number);
    detailSelection = { type, number, price, card };
    detailBackdrop.querySelector('.battle-skill-glyph').textContent = skill.icon;
    detailBackdrop.querySelector('.battle-skill-stat').textContent = formatSkillStat(skill);
    detailBackdrop.querySelector('.skill-detail-level').textContent = `Lv.${skill.level}`;
    detailBackdrop.querySelector('.merchant-detail-name').textContent = skill.name;
    detailBackdrop.querySelector('.merchant-detail-description').textContent = skill.description;
    renderRelatedEffectDetails(detailBackdrop.querySelector('.merchant-detail-related'), getRelatedEffects('skill', type, number));
    detailGoldEl.textContent = `🪙 ${playerGold}>${playerGold - price}`;
    detailBackdrop.hidden = false;
  };
  const renderMerchantCards = () => {
    const cards = [];
    getMerchantCardChoices(merchant).forEach(({ type, number }) => {
      const skill = getBattleSkill(type, number);
      const price = getMerchantCardPrice(merchant, skill.level);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'merchant-card';
      setSkillIdentity(card, type, number);
      card.innerHTML = `<span class="merchant-card-icon battle-skill-icon"><span class="battle-skill-glyph" aria-hidden="true">${skill.icon}</span><span class="battle-skill-stat" aria-hidden="true">${formatSkillStat(skill)}</span></span><span class="merchant-card-info"><strong class="merchant-card-name">${skill.name} <span class="merchant-card-level">Lv.${skill.level}</span></strong><span class="merchant-card-price">🪙 ${price}</span></span>`;
      card.addEventListener('click', () => {
        if (card.disabled) return;
        openMerchantDetail(type, number, price, card);
      });
      cards.push(card);
    });
    return animateSwapChildren(cardsEl, cards);
  };
  statusEl.textContent = merchant.in;
  updateMerchantGold();
  renderMerchantCards();
  overlay.querySelector('.merchant-detail-close').addEventListener('click', closeMerchantDetail);
  detailBackdrop.addEventListener('click', (event) => {
    if (event.target === detailBackdrop) closeMerchantDetail();
  });
  overlay.querySelector('.merchant-buy-button').addEventListener('click', () => {
    if (!detailSelection) return;
    const { type, number, price, card } = detailSelection;
    if (playerGold < price) {
      closeMerchantDetail();
      statusEl.textContent = merchant.cantbuy;
      return;
    }
    playerGold -= price;
    updateGoldDisplay();
    updateMerchantGold();
    addRewardSkill(type, number);
    card.disabled = true;
    card.classList.add('is-sold');
    closeMerchantDetail();
    statusEl.textContent = merchant.buy;
  });
  overlay.querySelector('.merchant-reroll-button').addEventListener('click', async () => {
    const rerollCost = merchant.rerollcost || 0;
    if (playerGold < rerollCost) {
      statusEl.textContent = merchant.cantbuy;
      return;
    }
    playerGold -= rerollCost;
    updateGoldDisplay();
    updateMerchantGold();
    await renderMerchantCards();
  });
  await new Promise((resolve) => {
    overlay.querySelector('.merchant-exit-button').addEventListener('click', async () => {
      statusEl.textContent = merchant.out;
      await new Promise((r) => setTimeout(r, 700));
      await pptExit([overlay]);
      resolve();
    }, { once: true });
  });
  overlay.remove();
  stageMapChoices.inert = false;
  renderStageMap('상인을 떠났습니다. 다음 선택지를 고르세요.');
}

async function loadCampStageEvent() {
  stageMapChoices.inert = true;
  const player = characterStats[selectedCharacterId] || characterStats[1];
  if (!battleState.playerMaxHealth) battleState.playerMaxHealth = player.health;
  const overlay = document.createElement('div');
  overlay.className = 'camp-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', '캠프');
  overlay.innerHTML = `<div class="camp-header">
      <div class="camp-title-block">
        <p class="eyebrow">CAMP</p>
        <h2>캠프</h2>
      </div>
      <div class="battle-topbar-actions">
        <button class="reset-button battle-menu-button camp-menu-button" type="button" aria-label="메뉴 열기" aria-expanded="false">≡</button>
        <div class="battle-gold-display camp-gold" aria-label="보유 골드">🪙 0</div>
      </div>
    </div>
    <p class="camp-status"></p>
    <div class="camp-dismantle-panel" hidden>
      <h3>카드 분해</h3>
      <p class="camp-dismantle-help">분해할 카드를 누르세요. 분해한 카드는 사라집니다. 카드는 ${CAMP_CARD_LIMIT}장 이상이면 나가기 버튼이 잠깁니다.</p>
      <div class="camp-card-list"></div>
    </div>
    <div class="camp-footer">
      <button class="camp-heal-button" type="button">회복 🪙${CAMP_HEAL_COST}</button>
      <button class="camp-dismantle-button" type="button" aria-expanded="false">카드 분해</button>
      <button class="camp-exit-button" type="button">나가기</button>
    </div>`;
  battleScreen.appendChild(overlay);
  const statusEl = overlay.querySelector('.camp-status');
  const healButton = overlay.querySelector('.camp-heal-button');
  const dismantleButton = overlay.querySelector('.camp-dismantle-button');
  const exitButton = overlay.querySelector('.camp-exit-button');
  const dismantlePanel = overlay.querySelector('.camp-dismantle-panel');
  const cardListEl = overlay.querySelector('.camp-card-list');
  const getPlayerMaxHealth = () => battleState.playerMaxHealth || player.health;
  const refreshCampUi = (message = null) => {
    const maxHealth = getPlayerMaxHealth();
    statusEl.textContent = message || `체력 ${battleState.playerHealth}/${maxHealth} · 카드 ${battleSkillButtons.length}장`;
    healButton.disabled = playerGold < CAMP_HEAL_COST;
    dismantleButton.setAttribute('aria-expanded', String(!dismantlePanel.hidden));
    exitButton.disabled = battleSkillButtons.length >= CAMP_CARD_LIMIT;
    updateGoldDisplay();
  };
  const renderDismantleList = () => {
    const dismantlableButtons = [...battleSkillsSection.querySelectorAll('.reward-skill-icon')];
    cardListEl.replaceChildren();
    if (!dismantlableButtons.length) {
      const empty = document.createElement('p');
      empty.className = 'camp-empty';
      empty.textContent = '분해할 수 있는 카드가 없습니다.';
      cardListEl.append(empty);
      return;
    }
    dismantlableButtons.forEach((button) => {
      const identity = getSkillIdentity(button);
      const skill = identity ? getBattleSkill(identity.type, identity.number) : null;
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'camp-card-item';
      const statText = skill ? formatSkillStat(skill) : '';
      item.innerHTML = `<span class="battle-skill-icon"><span class="battle-skill-glyph" aria-hidden="true">${skill?.icon || ''}</span><span class="battle-skill-stat" aria-hidden="true">${statText}</span></span><span class="camp-card-info"><strong>${skill?.name || '카드'}</strong><span>Lv.${skill?.level || ''} · 분해하기</span></span>`;
      item.addEventListener('click', async () => {
        skillCooldowns.delete(getSkillInstanceId(button));
        button.remove();
        refreshBattleSkillButtons();
        await pptExit([item]);
        renderDismantleList();
        refreshCampUi(`${skill?.name || '카드'}을(를) 분해했습니다.`);
      });
      cardListEl.append(item);
    });
  };
  healButton.addEventListener('click', () => {
    if (playerGold < CAMP_HEAL_COST) return;
    playerGold -= CAMP_HEAL_COST;
    battleState.playerHealth = Math.min(getPlayerMaxHealth(), battleState.playerHealth + CAMP_HEAL_AMOUNT);
    reduceSkillCooldowns();
    updateBattleHealthBars();
    battleSkillButtons.forEach((button) => updateSkillCooldownButton(getSkillInstanceId(button)));
    updateGoldDisplay();
    refreshCampUi(`회복했습니다. 체력 ${battleState.playerHealth}/${getPlayerMaxHealth()}`);
  });
  dismantleButton.addEventListener('click', () => {
    dismantlePanel.hidden = !dismantlePanel.hidden;
    if (!dismantlePanel.hidden) renderDismantleList();
    refreshCampUi();
  });
  overlay.querySelector('.camp-menu-button').addEventListener('click', openBattleMenu);
  refreshCampUi();
  await new Promise((resolve) => {
    exitButton.addEventListener('click', async () => {
      await pptExit([overlay]);
      resolve();
    }, { once: true });
  });
  overlay.remove();
  stageMapChoices.inert = false;
  renderStageMap('캠프를 떠났습니다. 다음 선택지를 고르세요.');
}

async function loadEliteBattleEvent() {
  const enemy = selectActiveEnemyStats('elite');
  await loadBattleEvent(null, `vs ${enemy.name}`);
}

function selectStageMapChoice(targetId) {
  const target = getStageMapTile(targetId);
  if (!target || !getStageMapForwardTargets(stageMapCurrentId).some((tile) => tile.id === targetId)) {
    adventureMapStatus.textContent = '카드 칸의 선택지로만 앞으로 이동할 수 있습니다.';
    return false;
  }
  if (tutorialActive && tutorialStep === 5 && !tutorialBattlePhase) {
    if (!tutorialMapChoicesRevealed || !moveStageMapPlayer(targetId)) return false;
    tutorialBattlePhase = true;
    tutorialStep = 6;
    tutorialMapChoicesRevealed = false;
    tutorialSetupDialogueDismissed = false;
    loadEvent(1);
    return true;
  }
  const eventId = ensureStageMapEvent(target);
  if (!moveStageMapPlayer(targetId)) return false;
  if (target.kind === 'exit') return true;
  loadEvent(eventId);
  return true;
}

function buildStageMap() {
  if (stageMapBuilt) return;
  stageMapBuilt = true;
  const zoneElements = new Map(
    [...adventureMap.querySelectorAll('[data-stage-zone]')].map((zone) => [zone.dataset.stageZone, zone]),
  );
  stageMapTiles.forEach((tile) => {
    const zone = zoneElements.get(tile.zone);
    if (!zone) return;
    const element = document.createElement('button');
    element.type = 'button';
    element.className = `stage-map-tile${tile.layoutRowSpan > 1 ? ' is-span-tile' : ''}${tile.id === 'start' ? ' is-start-tile' : ''}`;
    element.dataset.tileId = tile.id;
    element.dataset.kind = tile.kind;
    element.style.gridColumn = String(tile.layoutColumn);
    element.style.gridRow = `${tile.layoutRow} / span ${tile.layoutRowSpan}`;
    element.innerHTML = `${STAGE_MAP_SHIELD_SVG}${tile.kind === 'exit' ? STAGE_MAP_STAIRS_SVG : ''}`;
    element.addEventListener('click', () => {
      if (tile.id !== stageMapCurrentId) {
        adventureMapStatus.textContent = '카드 칸의 선택지로만 앞으로 이동할 수 있습니다.';
      }
    });
    zone.append(element);
    stageMapTileElements.set(tile.id, element);
  });
}

function createStageMapChoiceCard(tile) {
  const current = getStageMapTile(stageMapCurrentId);
  const positionLabel = getStageMapChoiceLabel(tile, current);
  const eventDefinition = tile.kind === 'exit' ? null : gameEventLoaders.E[ensureStageMapEvent(tile)];
  const label = eventDefinition ? eventDefinition.name : '출구';
  const arrow = tile.row < current.row ? '↗' : tile.row > current.row ? '↘' : '→';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'turn-slot stage-map-choice-card';
  button.dataset.targetTileId = tile.id;
  button.dataset.eventId = eventDefinition ? String(eventDefinition.id) : '';
  button.innerHTML = `
    <span class="stage-map-choice-tile${tile.layoutRowSpan > 1 ? ' is-span-tile' : ''}" data-state="${tile.id === 'exit' ? 'exit' : tile.state}" aria-hidden="true">${tile.kind === 'exit' ? STAGE_MAP_STAIRS_SVG : `<span class="stage-map-choice-event-icon">${eventDefinition.icon}</span>`}</span>
    <span class="stage-map-choice-label">${label}</span>
    <span class="stage-map-choice-position">${positionLabel}</span>
    <span class="stage-map-choice-arrow" aria-hidden="true">${arrow}</span>`;
  button.setAttribute('aria-label', `${label} 선택. ${positionLabel}, ${tile.label}으로 이동합니다.`);
  button.addEventListener('click', () => selectStageMapChoice(tile.id));
  return button;
}

function createStageMapExitChoiceCard() {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'turn-slot stage-map-choice-card is-exit-choice';
  button.dataset.targetTileId = 'exit-battle';
  button.disabled = stageMapBossDefeated;
  button.innerHTML = `
    <span class="stage-map-choice-tile is-span-tile" data-state="exit" aria-hidden="true">${STAGE_MAP_STAIRS_SVG}</span>
    <span class="stage-map-choice-label">${stageMapBossDefeated ? '스테이지 클리어' : '출구 전투 시작'}</span>
    <span class="stage-map-choice-arrow" aria-hidden="true">→</span>`;
  button.setAttribute('aria-label', stageMapBossDefeated ? '스테이지 클리어' : '출구에서 전투 시작');
  button.addEventListener('click', startStageMapExitBattle);
  return button;
}

function renderStageMapChoices() {
  stageMapChoices.hidden = false;
  stageMapChoices.inert = false;
  if (stageMapCurrentId === 'exit') {
    stageMapChoices.dataset.count = '1';
    stageMapChoices.dataset.align = 'center';
    return animateSwapChildren(stageMapChoices, [createStageMapExitChoiceCard()]);
  }
  const targets = getStageMapForwardTargets(stageMapCurrentId);
  const choices = targets.map((tile) => createStageMapChoiceCard(tile));
  stageMapChoices.dataset.count = String(targets.length);
  stageMapChoices.dataset.align = targets.length > 1 ? 'spread' : 'center';
  return animateSwapChildren(stageMapChoices, choices);
}

function renderStageMap(statusMessage = null) {
  buildStageMap();
  stageMapTiles.forEach((tile) => {
    const element = stageMapTileElements.get(tile.id);
    if (!element) return;
    const isCurrent = tile.id === stageMapCurrentId;
    const renderedState = isCurrent ? 'current' : tile.state;
    element.dataset.state = renderedState;
    element.classList.toggle('is-current', isCurrent);
    element.tabIndex = isCurrent ? 0 : -1;
    element.setAttribute('aria-label', `${tile.label}. ${STAGE_MAP_STATE_LABELS[renderedState]}`);
  });
  renderStageMapChoices();
  if (statusMessage) {
    adventureMapStatus.textContent = statusMessage;
  } else if (stageMapBossDefeated && stageMapCurrentId === 'exit') {
    adventureMapStatus.textContent = '보스를 처치했습니다. 스테이지를 클리어했습니다.';
  }
}

function resetStageMap() {
  stageMapTiles.forEach((tile) => { tile.state = tile.initialState; tile.eventId = null; });
  stageMapCurrentId = 'start';
  stageMapBossDefeated = false;
  renderStageMap('시작 지점에 파란 방패가 있습니다. 카드 칸의 선택지로 이동하세요.');
}

async function startStageMapExitBattle() {
  if (stageMapCurrentId !== 'exit' || stageMapBossDefeated) return;
  stageMapBossDefeated = true;
  const enemy = selectActiveEnemyStats('normal');
  renderStageMap('보스전 · 출구에서 전투를 시작합니다.');
  await loadBattleEvent(null, `vs ${enemy.name}`);
}

window.RogueMathStageMap = {
  tiles: stageMapTiles,
  adjacency: stageMapAdjacency,
  move: moveStageMapPlayer,
  selectChoice: selectStageMapChoice,
  ensureEvent: ensureStageMapEvent,
  reset: resetStageMap,
  setTileState: setStageMapTileState,
  render: renderStageMap,
  getForwardTargets: getStageMapForwardTargets,
  get currentId() { return stageMapCurrentId; },
};

function showAdventureMap({ reset = false, tutorial = false } = {}) {
  if (reset) resetStageMap();
  const currentTile = getStageMapTile(stageMapCurrentId);
  const resumeMessage = !reset && currentTile && stageMapCurrentId !== 'exit'
    ? `${currentTile.label}으로 돌아왔습니다. 다음 선택지를 고르세요.`
    : null;
  renderBattleScreen();
  battleTitle.textContent = '모험 지도';
  battleEyebrow.textContent = 'STAGE MAP · STAGE 1';
  homeHero.hidden = true;
  mainMenu.hidden = true;
  homeFooter.hidden = true;
  testScreen.hidden = true;
  characterScreen.hidden = true;
  detailScreen.hidden = true;
  modeScreen.hidden = true;
  tutorialScreen.hidden = true;
  victoryScreen.hidden = true;
  defeatScreen.hidden = true;
  battleScreen.hidden = false;
  battleScreen.classList.add('is-map-open', 'is-stage-map-open');
  battleLayout.hidden = false;
  battleTurnOrder.hidden = true;
  dungeonMapOverlay.hidden = true;
  dungeonMapChoiceOverlay.hidden = true;
  stageMapOverlay.hidden = false;
  battleSkillsSection.hidden = !tutorial;
  battleSkillsSection.setAttribute('aria-label', tutorial ? '이벤트 선택' : '전투 기술');
  battleSkillGroups.forEach((group) => { group.hidden = true; });
  tutorialDialogueBox.hidden = true;
  renderStageMap(resumeMessage);
  if (tutorial) openBattleResetButton.focus();
  else focusAdventureMap();
}

function focusAdventureMap() {
  const choice = stageMapChoices.querySelector('.stage-map-choice-card:not(:disabled)');
  if (choice) {
    choice.focus({ preventScroll: true });
    return;
  }
  stageMapTileElements.get(stageMapCurrentId)?.focus({ preventScroll: true });
}

function showDungeonMap() {
  showAdventureMap({ reset: true, tutorial: true });
}

function isBattleTurnReady() {
  const occupiedInstances = new Set(playerActionSlots.map((slot) => slot.dataset.skillInstance).filter(Boolean));
  const availableSkillCount = [...battleSkillButtons].filter((button) =>
    !button.disabled || occupiedInstances.has(getSkillInstanceId(button))
  ).length;
  const requiredCards = Math.min(2, availableSkillCount);
  return occupiedInstances.size >= requiredCards;
}

function clearActionSlotAfterTurn(slot, index) {
  delete slot.dataset.skillType;
  delete slot.dataset.skillNumber;
  delete slot.dataset.skillInstance;
  clearFieldSlotIcon(slot);
  slot.classList.remove('has-skill', 'can-place', 'is-remove-armed', 'is-action-active', 'is-casting');
  slot.setAttribute('aria-label', `플레이어 행동 빈칸 ${index + 1}. 기술을 선택한 뒤 이 칸을 눌러 배치하세요.`);
}

function updateBattleStartNotice() {
  battleStartNotice.hidden = battleState.resolving ||
    battleState.resolved ||
    !isBattleTurnReady() ||
    (tutorialBattlePhase && tutorialStep < 9);
  battleTurnOverlay.hidden = !battleState.resolving;
}

function configureEnemyActionsForTurn(turnCount) {
  const turnConfig = activeEnemyStats.turn;
  const turnNumber = ((turnCount - 1) % 4) + 1;
  const skillGroups = turnConfig[turnNumber];
  if (!skillGroups || typeof skillGroups !== 'object') {
    throw new Error(`${activeEnemyStats.name} has no skill groups configured for turn ${turnNumber}.`);
  }

  const groupNames = Object.keys(skillGroups);
  if (groupNames.length === 0) {
    throw new Error(`${activeEnemyStats.name} has no skill groups configured for turn ${turnNumber}.`);
  }

  const selectedGroupName = groupNames[Math.floor(Math.random() * groupNames.length)];
  const selectedGroup = skillGroups[selectedGroupName];
  if (!Array.isArray(selectedGroup) || selectedGroup.length !== enemyActionSlots.length) {
    throw new Error(`${activeEnemyStats.name} skill groups must contain ${enemyActionSlots.length} skills.`);
  }

  shuffleItems(selectedGroup).forEach((skillIdentity, index) => {
    if (!skillIdentity || typeof skillIdentity.skillType !== 'string' || !Number.isInteger(skillIdentity.skillNumber)) {
      throw new TypeError(`${activeEnemyStats.name} has an invalid skill configured for turn ${turnNumber}.`);
    }

    const skill = getBattleSkill(skillIdentity.skillType, skillIdentity.skillNumber, 'enemy');
    if (!skill) {
      throw new RangeError(`Unknown enemy skill: ${skillIdentity.skillType}${skillIdentity.skillNumber}`);
    }

    const slot = enemyActionSlots[index];
    setSkillIdentity(slot, skillIdentity.skillType, skillIdentity.skillNumber);
    slot.setAttribute('aria-label', `적 행동: ${skill.name}`);
    updateFieldSlotIcon(slot, skill);
  });
}

function configureBattleTurnOrder() {
  const player = characterStats[selectedCharacterId] || characterStats[1];
  const playerActsFirst = player.speed > activeEnemyStats.speed;
  const possibleOrders = playerActsFirst
    ? [
      [playerActionSlots[0], playerActionSlots[1], enemyActionSlots[0], enemyActionSlots[1]],
      [playerActionSlots[0], enemyActionSlots[0], playerActionSlots[1], enemyActionSlots[1]],
      [playerActionSlots[0], enemyActionSlots[0], enemyActionSlots[1], playerActionSlots[1]],
    ]
    : [
      [enemyActionSlots[0], enemyActionSlots[1], playerActionSlots[0], playerActionSlots[1]],
      [enemyActionSlots[0], playerActionSlots[0], enemyActionSlots[1], playerActionSlots[1]],
      [enemyActionSlots[0], playerActionSlots[0], playerActionSlots[1], enemyActionSlots[1]],
    ];
  const previousOrder = [...battleTurnOrder.children];
  const differentOrders = possibleOrders.filter((order) =>
    order.some((slot, index) => slot !== previousOrder[index])
  );
  const availableOrders = differentOrders.length > 0 ? differentOrders : possibleOrders;
  const orderedSlots = availableOrders[Math.floor(Math.random() * availableOrders.length)];
  orderedSlots.forEach((slot) => battleTurnOrder.append(slot));
}

function calculateDamage(attacker, skill, target) {
  const defense = Math.max(1, target.defense);
  const randomFactor = GAME_CONFIG.battle.damageFactorMin + Math.random() * GAME_CONFIG.battle.damageFactorRange;
  return Math.floor((attacker.attack * skill.power / defense) * randomFactor);
}

function applyBattleDamage(targetKey, damage, sourceStatusIcon = '') {
  const healthKey = `${targetKey}Health`;
  const barrierKey = `${targetKey}Barrier`;
  const absorbed = Math.min(battleState[barrierKey], damage);
  battleState[barrierKey] -= absorbed;
  battleState[healthKey] = Math.max(0, battleState[healthKey] - (damage - absorbed));
  updateBattleHealthBars();
  if (damage > 0) showCombatFloat(targetKey, 'damage', damage, sourceStatusIcon);
}

function getSkillBarrierAmount(skill, casterId, targetId, multiplier = 1, fieldOrder = 0) {
  const variables = { ...getStatusEffectVariables(casterId, targetId, fieldOrder), multiplier };
  if (typeof skill.barrierValue === 'function') {
    return Math.max(0, Math.floor(Number(skill.barrierValue(variables)) || 0));
  }
  if (typeof skill.barrierValue === 'string') {
    const resolved = resolveStatusEffectStacks(skill.barrierValue, variables, 'B', true, targetId);
    return Math.max(0, Math.floor(Number(resolved) * multiplier) || 0);
  }
  return Math.max(0, Math.floor((Number(skill.barrierValue) || 0) * multiplier));
}

function grantBattleBarrier(targetKey, amount) {
  const barrier = Math.floor(amount);
  if (barrier < 1) return;
  const barrierKey = `${targetKey}Barrier`;
  battleState[barrierKey] += barrier;
  updateBattleHealthBars();
  showCombatFloat(targetKey, 'barrier', barrier);
}

function shakeBattleScreen() {
  battleScreen.classList.remove('is-screen-shaking');
  void battleScreen.offsetWidth;
  battleScreen.classList.add('is-screen-shaking');
  setTimeout(() => battleScreen.classList.remove('is-screen-shaking'), 340);
}

async function applyBattleSkillHits(targetKey, attacker, skill, target, multiplier = 1, fieldOrder = 0) {
  const healthKey = `${targetKey}Health`;
  const attackerId = targetKey === 'enemy' ? 'player' : 'enemy';
  const scaledSkill = { ...skill, power: skill.power * multiplier };
  for (let hit = 0; hit < skill.hitCount; hit += 1) {
    if (battleState[healthKey] <= 0) break;
    applyBattleDamage(targetKey, calculateDamage(attacker, scaledSkill, target));
    shakeBattleScreen();
    await triggerStatusAttackEffects(attackerId, targetKey, fieldOrder, multiplier);
    applyStatusEffects(targetKey, skill.effectsOnHit, multiplier, attackerId, fieldOrder);
    await applySkillEffectEntries(skill.effectsOnHit, attackerId, targetKey, multiplier, fieldOrder);
    if (hit < skill.hitCount - 1 && battleState[healthKey] > 0) {
      await new Promise((resolve) => setTimeout(resolve, GAME_CONFIG.battle.hitIntervalMs));
    }
  }
}

async function executeBattleAction(slot) {
  const fieldOrder = [...battleTurnOrder.children].indexOf(slot) + 1;
  if (slot.classList.contains('enemy-turn-slot')) {
    if (battleState.playerHealth <= 0) return;
    const identity = getSkillIdentity(slot);
    const skill = identity ? getBattleSkill(identity.type, identity.number, 'enemy') : null;
    if (!skill) return;

    if (skill.effectType === 'status') {
      applyStatusEffects('enemy', skill.effectsOnUse, 1, 'enemy', fieldOrder);
      await applySkillEffectEntries(skill.effectsOnUse, 'enemy', 'player', 1, fieldOrder);
      await castAdditionalSkills(skill.skills, 'enemy', 1, fieldOrder);
      return;
    }

    if (skill.effectType === 'barrier') {
      grantBattleBarrier('enemy', getSkillBarrierAmount(skill, 'enemy', 'player', 1, fieldOrder));
      applyStatusEffects('enemy', skill.effectsOnUse, 1, 'enemy', fieldOrder);
      await applySkillEffectEntries(skill.effectsOnUse, 'enemy', 'player', 1, fieldOrder);
      await castAdditionalSkills(skill.skills, 'enemy', 1, fieldOrder);
      return;
    }

    if (skill.effectType === 'heal') {
      const previousHealth = battleState.enemyHealth;
      battleState.enemyHealth = Math.min(battleState.enemyMaxHealth, battleState.enemyHealth + skill.healAmount);
      updateBattleHealthBars();
      const recovered = battleState.enemyHealth - previousHealth;
      if (recovered > 0) showCombatFloat('enemy', 'heal', recovered);
      applyStatusEffects('enemy', skill.effectsOnUse, 1, 'enemy', fieldOrder);
      await applySkillEffectEntries(skill.effectsOnUse, 'enemy', 'player', 1, fieldOrder);
      await castAdditionalSkills(skill.skills, 'enemy', 1, fieldOrder);
      return;
    }

    const player = characterStats[selectedCharacterId] || characterStats[1];
    applyStatusEffects('enemy', skill.effectsOnUse, 1, 'enemy', fieldOrder);
    await applySkillEffectEntries(skill.effectsOnUse, 'enemy', 'player', 1, fieldOrder);
    await castAdditionalSkills(skill.skills, 'enemy', 1, fieldOrder);
    if (skill.power > 0) await applyBattleSkillHits('player', activeEnemyStats, skill, player, 1, fieldOrder);
    const enemyBarrierAmount = getSkillBarrierAmount(skill, 'enemy', 'player', 1, fieldOrder);
    if (enemyBarrierAmount > 0) grantBattleBarrier('enemy', enemyBarrierAmount);
    return;
  }

  const identity = getSkillIdentity(slot);
  const skill = identity ? getBattleSkill(identity.type, identity.number, 'player') : null;
  if (!skill) return;
  const multiplier = await showBattleMathQuestion(skill.category, skill.difficulty);
  showCombatFloat(skill.power > 0 ? 'enemy' : 'player', 'multiplier', multiplier);
  await new Promise((resolve) => setTimeout(resolve, GAME_CONFIG.battle.multiplierDisplayMs));

  if (skill.effectType === 'barrier') {
    grantBattleBarrier('player', getSkillBarrierAmount(skill, 'player', 'enemy', multiplier, fieldOrder));
    applyStatusEffects('player', skill.effectsOnUse, multiplier, 'player', fieldOrder);
    await applySkillEffectEntries(skill.effectsOnUse, 'player', 'enemy', multiplier, fieldOrder);
    await castAdditionalSkills(skill.skills, 'player', multiplier, fieldOrder);
    return;
  }

  if (skill.effectType === 'heal') {
    const previousHealth = battleState.playerHealth;
    const healing = Math.floor(skill.healAmount * multiplier);
    battleState.playerHealth = Math.min(battleState.playerMaxHealth, battleState.playerHealth + healing);
    updateBattleHealthBars();
    const recovered = battleState.playerHealth - previousHealth;
    if (recovered > 0) showCombatFloat('player', 'heal', recovered);
    applyStatusEffects('player', skill.effectsOnUse, multiplier, 'player', fieldOrder);
    await applySkillEffectEntries(skill.effectsOnUse, 'player', 'enemy', multiplier, fieldOrder);
    await castAdditionalSkills(skill.skills, 'player', multiplier, fieldOrder);
    return;
  }

  if (skill.effectType === 'status') {
    applyStatusEffects('player', skill.effectsOnUse, multiplier, 'player', fieldOrder);
    await applySkillEffectEntries(skill.effectsOnUse, 'player', 'enemy', multiplier, fieldOrder);
    await castAdditionalSkills(skill.skills, 'player', multiplier, fieldOrder);
    return;
  }

  applyStatusEffects('player', skill.effectsOnUse, multiplier, 'player', fieldOrder);
  await applySkillEffectEntries(skill.effectsOnUse, 'player', 'enemy', multiplier, fieldOrder);
  await castAdditionalSkills(skill.skills, 'player', multiplier, fieldOrder);

  if (battleState.enemyHealth > 0 && skill.power > 0) {
    const player = characterStats[selectedCharacterId] || characterStats[1];
    await applyBattleSkillHits('enemy', player, skill, activeEnemyStats, multiplier, fieldOrder);
  }
  const playerBarrierAmount = getSkillBarrierAmount(skill, 'player', 'enemy', multiplier, fieldOrder);
  if (playerBarrierAmount > 0) grantBattleBarrier('player', playerBarrierAmount);
}

async function startBattle() {
  if (tutorialBattlePhase && tutorialStep < 9) return;
  if (battleState.resolving || battleState.resolved || !isBattleTurnReady()) return;

  battleState.resolving = true;
  battleSkillsSection.setAttribute('aria-busy', 'true');
  battleSkillButtons.forEach((button) => updateSkillCooldownButton(getSkillInstanceId(button)));
  updateBattleStartNotice();
  hideBattleSkillDetail();
  selectedBattleSkillType = null;
  selectedBattleSkillNumber = null;
  selectedBattleSkillInstance = null;
  const orderedActions = [...battleTurnOrder.children];
  let completedActions = 0;
  for (const slot of orderedActions) {
    const hasAction = slot.classList.contains('enemy-turn-slot') || Boolean(getSkillIdentity(slot));
    if (!hasAction) {
      completedActions += 1;
      continue;
    }
    slot.classList.add('is-casting');
    await new Promise((resolve) => setTimeout(resolve, GAME_CONFIG.battle.actionCastMs));
    await executeBattleAction(slot);
    slot.classList.remove('is-casting');
    completedActions += 1;
    if (battleState.playerHealth <= 0 || battleState.enemyHealth <= 0) break;
  }

  await applyTurnEndStatuses();
  const battleEnded = battleState.playerHealth <= 0 || battleState.enemyHealth <= 0;
  const fullTurnCompleted = completedActions === orderedActions.length;
  if (fullTurnCompleted && !battleEnded) {
    activeEnemyStats.turn.turncount += 1;
    battleTurnCount.textContent = `${activeEnemyStats.turn.turncount}턴`;
    configureEnemyActionsForTurn(activeEnemyStats.turn.turncount);
    configureBattleTurnOrder();
  }
  if (fullTurnCompleted || battleState.enemyHealth <= 0) {
    reduceSkillCooldowns();
  }
  playerActionSlots.forEach(clearActionSlotAfterTurn);
  battleState.resolving = false;
  battleState.resolved = battleEnded;
  battleSkillsSection.removeAttribute('aria-busy');
  battleSkillButtons.forEach((button) => updateSkillCooldownButton(getSkillInstanceId(button)));
  updateBattleStartNotice();
  if (tutorialBattlePhase && !battleEnded && fullTurnCompleted && tutorialStep < 15) {
    tutorialStep = 15;
    renderTutorialStep();
  }
  if (battleState.enemyHealth <= 0) {
    await new Promise((resolve) => setTimeout(resolve, GAME_CONFIG.battle.resultDisplayMs));
    battleScreen.hidden = true;
    showSkillReward();
  } else if (battleState.playerHealth <= 0) {
    await new Promise((resolve) => setTimeout(resolve, GAME_CONFIG.battle.resultDisplayMs));
    battleScreen.hidden = true;
    defeatScreen.hidden = false;
    defeatReturnButton.focus();
  }
}

battleStartNotice.addEventListener('click', (event) => {
  event.stopPropagation();
  startBattle();
});

battleStartNotice.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  event.stopPropagation();
  startBattle();
});

playerActionSlots.forEach((playerActionSlot) => playerActionSlot.addEventListener('click', (event) => {
  if (battleState.resolving) return;
  const currentIdentity = getSkillIdentity(playerActionSlot);
  if (event.target.closest('.slot-remove')) {
    removeActionSkill(playerActionSlot);
    return;
  }
  if (selectedBattleSkillType === null) {
    if (!currentIdentity) {
      playerActionSlots.forEach((slot) => slot.classList.remove('is-remove-armed', 'is-action-active'));
      return;
    }
    playerActionSlots.forEach((slot) => slot.classList.toggle('is-remove-armed', slot === playerActionSlot));
    [...enemyActionSlots].forEach((slot) => slot.classList.remove('is-action-active'));
    playerActionSlot.classList.add('is-action-active');
    const placedSkill = getBattleSkill(currentIdentity.type, currentIdentity.number, 'player');
    if (placedSkill) showBattleSkillDetail(placedSkill);
    event.stopPropagation();
    return;
  }

  const skill = getBattleSkill(selectedBattleSkillType, selectedBattleSkillNumber, 'player');
  if (!skill) return;
  if (currentIdentity) {
    setSkillCooldown(
      playerActionSlot.dataset.skillInstance,
      currentIdentity.type,
      currentIdentity.number,
      false,
    );
  }

  setSkillIdentity(playerActionSlot, selectedBattleSkillType, selectedBattleSkillNumber);
  playerActionSlot.dataset.skillInstance = selectedBattleSkillInstance;
  updateFieldSlotIcon(playerActionSlot, skill);
  playerActionSlot.classList.add('has-skill');
  setSkillCooldown(selectedBattleSkillInstance, selectedBattleSkillType, selectedBattleSkillNumber, true);
  updateBattleStartNotice();
  playerActionSlots.forEach((slot) => slot.classList.remove('can-place'));
  playerActionSlots.forEach((slot) => slot.classList.remove('is-remove-armed'));
  [...playerActionSlots, ...enemyActionSlots].forEach((slot) => slot.classList.remove('is-action-active'));
  playerActionSlot.classList.add('is-action-active');
  playerActionSlot.setAttribute('aria-label', `플레이어 행동: ${skill.name}`);
  selectedBattleSkillType = null;
  selectedBattleSkillNumber = null;
  selectedBattleSkillInstance = null;
  battleSkillButtons.forEach((button) => {
    button.classList.remove('is-selected');
    button.setAttribute('aria-pressed', 'false');
  });
  if (tutorialBattlePhase && tutorialStep === 9) renderTutorialStep();
  event.stopPropagation();
}));

enemyActionSlots.forEach((enemyActionSlot) => {
  const showEnemyAction = () => {
    if (battleState.resolving) return;
    selectedBattleSkillType = null;
    selectedBattleSkillNumber = null;
    selectedBattleSkillInstance = null;
    playerActionSlots.forEach((slot) => slot.classList.remove('can-place', 'is-remove-armed'));
    battleSkillButtons.forEach((button) => {
      button.classList.remove('is-selected');
      button.setAttribute('aria-pressed', 'false');
    });
    [...playerActionSlots, ...enemyActionSlots].forEach((slot) => slot.classList.remove('is-action-active', 'is-remove-armed'));
    enemyActionSlot.classList.add('is-action-active');
    const identity = getSkillIdentity(enemyActionSlot);
    showBattleSkillDetail(identity ? getBattleSkill(identity.type, identity.number, 'enemy') : null);
  };

  enemyActionSlot.addEventListener('click', (event) => {
    event.stopPropagation();
    showEnemyAction();
  });
  enemyActionSlot.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    showEnemyAction();
  });
});

tutorialButton.addEventListener('click', async () => {
  await pptExit([modeScreen]);
  tutorialActive = true;
  tutorialBattlePhase = false;
  tutorialStep = 0;
  tutorialResumeStep = 3;
  tutorialMapChoicesRevealed = false;
  tutorialSetupDialogueDismissed = false;
  showDungeonMap();
  renderTutorialStep();
  dialogueNextButton.focus();
});

skipTutorialButton.addEventListener('click', async () => {
  await pptExit([modeScreen, tutorialScreen, battleScreen].filter((screen) => screen && !screen.hidden));
  tutorialActive = false;
  tutorialBattlePhase = false;
  tutorialMapChoicesRevealed = false;
  tutorialSetupDialogueDismissed = false;
  showAdventureMap({ reset: true });
});

dungeonMapChoices.forEach((choice) => {
  choice.addEventListener('click', () => {
    if (tutorialActive && tutorialStep === 5) {
      tutorialBattlePhase = true;
      tutorialStep = 6;
      tutorialMapChoicesRevealed = false;
      tutorialSetupDialogueDismissed = false;
    }
    loadEvent(Number(choice.dataset.event));
  });
});

dialogueNextButton.addEventListener('click', (event) => {
  event.stopPropagation();
  if (tutorialActive && tutorialStep === 5 && !tutorialBattlePhase && !tutorialMapChoicesRevealed) {
    tutorialMapChoicesRevealed = true;
    renderTutorialStep();
    return;
  }
  if (tutorialActive && tutorialBattlePhase && tutorialStep === 9 && !tutorialSetupDialogueDismissed) {
    tutorialSetupDialogueDismissed = true;
    renderTutorialStep();
    return;
  }
  if (tutorialActive && tutorialBattlePhase && tutorialStep === 21) {
    tutorialKillPromptDismissed = true;
    tutorialDialogueBox.hidden = true;
    return;
  }

  if (tutorialStep < tutorialSteps.length - 1) {
    tutorialStep += 1;
    if (tutorialBattlePhase && tutorialStep === 9) tutorialSetupDialogueDismissed = false;
    renderTutorialStep();
    return;
  }

  tutorialActive = false;
  tutorialBattlePhase = false;
  tutorialScreen.hidden = true;
  tutorialStep = 0;
  showAdventureMap({ reset: true });
});

document.addEventListener('click', (event) => {
  if (!tutorialActive || tutorialDialogueBox.hidden || dialogueNextButton.disabled) return;
  if (!(event.target instanceof Element) ||
      event.target.closest(
        '#dialogue-next, .battle-math-option, .reset-button, .confirm-overlay, .defeat-overlay, .vs-overlay',
      )) return;
  dialogueNextButton.click();
}, true);

function openResetConfirmation(event) {
  resetDialogReturnTarget = event.currentTarget;
  resetDialog.hidden = false;
  cancelResetButton.focus();
}

openResetDialogButton.addEventListener('click', openResetConfirmation);
openBattleResetButton.addEventListener('click', openBattleMenu);
victoryMenuButton?.addEventListener('click', openBattleMenu);
battleMenuCloseButton.addEventListener('click', closeBattleMenu);
battleMenuGiveupButton.addEventListener('click', () => {
  returnToMainMenu();
});

cancelResetButton.addEventListener('click', () => {
  resetDialog.hidden = true;
  resetDialogReturnTarget.focus();
});

function dismissTransientOverlays() {
  document.querySelectorAll('.merchant-overlay, .treasure-overlay, .vs-overlay, .camp-overlay').forEach((overlay) => overlay.remove());
  battleMathOverlay.hidden = true;
  battleMathOverlay.classList.remove('has-tutorial-dialogue');
  battleMathOptions.replaceChildren();
  dungeonMapChoiceOverlay.classList.remove('has-tutorial-dialogue');
  dungeonMapOverlay.hidden = true;
  dungeonMapChoiceOverlay.hidden = true;
  battleTurnOverlay.hidden = true;
  battleStartNotice.hidden = true;
  battleSkillsSection.removeAttribute('aria-busy');
  battleScreen.classList.remove('is-map-open', 'is-stage-map-open', 'is-screen-shaking');
  hideBattleSkillDetail();
  hideCharacterSkillDetail();
  skillRewardDescription.hidden = true;
  skillRewardOptions.replaceChildren();
  resetDialog.hidden = true;
  battleMenuOverlay.hidden = true;
  defeatScreen.hidden = true;
  victoryScreen.hidden = true;
  resetCombatFloats();
  if (tutorialDialogueBox) {
    battleSkillsSection.append(tutorialDialogueBox);
    tutorialDialogueBox.hidden = true;
    tutorialDialogueBox.classList.remove(
      'tutorial-dialogue-in-field',
      'tutorial-dialogue-in-skills',
      'tutorial-dialogue-in-math',
      'tutorial-dialogue-in-reward',
      'tutorial-dialogue-in-choices',
    );
  }
  stageMapChoices.inert = false;
  stageMapChoices.replaceChildren();
  selectedBattleSkillType = null;
  selectedBattleSkillNumber = null;
  selectedBattleSkillInstance = null;
  battleState.resolving = false;
  battleState.resolved = false;
  battleState.playerBarrier = 0;
  battleState.enemyBarrier = 0;
  battleState.goldAwarded = false;
  battleState.playerHealth = 0;
  battleState.playerMaxHealth = 0;
  battleState.enemyHealth = 0;
  battleState.enemyMaxHealth = 0;
  Object.keys(combatStatusSlots).forEach((targetId) => {
    battleState.statusStacks[targetId] = {};
    Object.keys(statusDefinitions).forEach((type) => {
      battleState.statusStacks[targetId][type] = {};
      Object.keys(statusDefinitions[type]).forEach((number) => {
        battleState.statusStacks[targetId][type][number] = 0;
      });
    });
  });
  skillCooldowns.clear();
  playerItems.length = 0;
  [playerActionSlots, enemyActionSlots].forEach((slots) => slots.forEach((slot, index) => {
    clearFieldSlotIcon(slot);
    slot.classList.remove('has-skill', 'can-place', 'is-remove-armed', 'is-action-active');
    delete slot.dataset.skillType;
    delete slot.dataset.skillNumber;
    delete slot.dataset.skillInstance;
    slot.setAttribute('aria-label', slot.classList.contains('player-turn-slot')
      ? `플레이어 행동 빈칸 ${index + 1}. 기술을 선택한 뒤 이 칸을 눌러 배치하세요.`
      : `적 행동 칸 ${index + 1}`);
  }));
  battleSkillButtons.forEach((button) => {
    button.classList.remove('is-selected', 'on-cooldown');
    button.setAttribute('aria-pressed', 'false');
    button.disabled = false;
    updateSkillCooldownButton(getSkillInstanceId(button));
  });
  updateBattleHealthBars();
  updateBattleStatusIndicators();
  selectedMathDifficulty = null;
  mathDifficultyButtons.forEach((button) => button.setAttribute('aria-pressed', 'false'));
  mathNumberCardList.replaceChildren();
  currentMathCategory = 1;
  mathCategoryLabel.textContent = `현재 카테고리: ${mathCategoryNames[currentMathCategory]} ${currentMathCategory}`;
  mathCategoryButton.setAttribute('aria-label', `카테고리 변경. 현재 ${mathCategoryNames[currentMathCategory]}`);
  renderBattleMenuItems();
  document.querySelectorAll('.ppt-enter, .ppt-exit').forEach((element) => {
    element.classList.remove('ppt-enter', 'ppt-exit');
  });
}

async function returnToMainMenu() {
  const exitingScreens = [battleScreen, victoryScreen, tutorialScreen, characterScreen, detailScreen, modeScreen, testScreen, battleMenuOverlay]
    .filter((screen) => screen && !screen.hidden);
  if (exitingScreens.length) await pptExit(exitingScreens);
  dismissTransientOverlays();
  resetDialog.hidden = true;
  defeatScreen.hidden = true;
  clearRewardSkills();
  testModeActive = false;
  practiceModeActive = false;
  testReturnButton.hidden = true;
  testScreen.hidden = true;
  tutorialScreen.hidden = true;
  battleScreen.hidden = true;
  stageMapOverlay.hidden = true;
  victoryScreen.hidden = true;
  modeScreen.hidden = true;
  detailScreen.hidden = true;
  characterScreen.hidden = true;
  homeHero.hidden = false;
  mainMenu.hidden = false;
  homeFooter.hidden = false;
  tutorialActive = false;
  tutorialBattlePhase = false;
  tutorialStep = 0;
  selectedCharacterId = null;
  battleState.cardPowerModifiers = { player: 0, enemy: 0 };
  playerGold = 0;
  updateGoldDisplay();
  battleMenuOverlay.hidden = true;
  openBattleResetButton.setAttribute('aria-expanded', 'false');
  newAdventureButton.focus();
}

confirmResetButton.addEventListener('click', returnToMainMenu);
defeatReturnButton.addEventListener('click', returnToMainMenu);

skipSkillRewardButton.addEventListener('click', () => {
  selectedRewardSkillType = null;
  selectedRewardSkillNumber = null;
  closeVictoryScreen();
});
takeSkillRewardButton.addEventListener('click', finishSkillReward);
victoryRerollButton.addEventListener('click', async () => {
  if (playerGold < VICTORY_REROLL_COST) return;
  victoryRerollButton.disabled = true;
  playerGold -= VICTORY_REROLL_COST;
  updateGoldDisplay();
  await renderSkillRewardOptions();
  updateVictoryRerollButton();
});

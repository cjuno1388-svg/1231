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
  resolving: false,
  resolved: false,
};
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
const appScreens = [testScreen, characterScreen, detailScreen, modeScreen, tutorialScreen, battleScreen, victoryScreen];
const skillRewardOptions = document.querySelector('#skill-reward-options');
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
const cancelResetButton = document.querySelector('#cancel-reset');
const confirmResetButton = document.querySelector('#confirm-reset');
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
let resetDialogReturnTarget = openResetDialogButton;
let selectedBattleSkillType = null;
let selectedBattleSkillNumber = null;
let selectedBattleSkillInstance = null;
const tutorialSteps = [
  { title: '', text: '기말고사 성적을 만회하기 위해 던전에 오신 것을 환영합니다.' },
  { title: '', text: '던전에서는 각종 적이 들끓는 스케이지를 클리어해야 합니다.' },
  { title: '', text: '여기에서 시작해서...', cueSelector: '.dungeon-map-start' },
  { title: '', text: '여기까지가 한 스테이지입니다.', cueSelector: '.dungeon-map-exit' },
  { title: '', text: '설명은 갖다 치우고, 일단 저 만만한 슬라임과 전투나 해 봅시다.' },
  { title: '', text: '아래 선택지에서 몬스터와 전투할 경로를 선택해 봅시다.', dialogueTarget: 'choices', showChoices: true, cueSelector: '.dungeon-map-choice' },
  { title: '', text: '필드에는 적의 행동 카드가 있습니다.', dialogueTarget: 'skills', enlargeSelector: '.enemy-turn-slot' },
  { title: '', text: '여기에 당신의 카드를 배치합니다.', dialogueTarget: 'skills', enlargeSelector: '.player-turn-slot:not(.has-skill)' },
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
  2: { name: '마법사', listDescription: '화력이 센 딜러', description: '화력이 매우 세며, 기술의 시전 난이도가 낮아집니다. 대신 방어력과 스피드가 낮습니다.', symbol: '◇', basicSkillType: 'A', basicSkillNumber: 2, health: 300, attack: 170, defense: 70, speed: 50 },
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
      name: '슬라임',
      symbol: '◉',
      health: characterStats[2].attack*3+180,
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
    }
  }
};
const activeEnemyStats = enemyStats.normal[1];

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
      description: '5번 공격',
      power: 20,
      barrierValue: 0,
      hitCount: 5,
      level: 2,
      cooldownTurns: 2,
    },
    6: {
      number: 6,
      name: '버스트',
      category: 2,
      difficulty: 3,
      icon: '💥',
      description: '공격',
      power: 240,
      barrierValue: 0,
      hitCount: 1,
      level: 3,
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
      effectsOnUse: [{ statusType: 'B', statusNumber: 1, stacks: 4 }],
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
      effectsOnUse: [{ statusType: 'D', statusNumber: 3, stacks: 4 }],
      effectsOnUseTarget: 'all',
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
      effectsOnUse: [{ statusType: 'D', statusNumber: 4, stacks: 3 }],
      effectsOnUseTarget: 'enemy',
      level: 3,
      cooldownTurns: 3,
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
      stacksPerTrigger: 3,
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
function loadBattleEvent() {
  renderBattleScreen();
  tutorialScreen.hidden = true;
  tutorialDialogueBox.hidden = true;
  modeScreen.hidden = true;
  battleScreen.hidden = false;
  if (tutorialActive && tutorialBattlePhase) renderTutorialStep();
  openBattleResetButton.focus();
}

const gameEventLoaders = {
  E: {
    1: loadBattleEvent,
  },
};

function loadEvent(eventNumber) {
  const load = gameEventLoaders.E[eventNumber];
  if (!load) throw new Error(`Unknown event number: ${eventNumber}`);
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
  return identity ? getBattleSkill(identity.type, identity.number) : null;
}

function hideCharacterSkillDetail() {
  characterSkillDetail.hidden = true;
  [detailBasicSkill, detailBarrierSkill, detailHealSkill].forEach((icon) => {
    icon.setAttribute('aria-expanded', 'false');
  });
}

function showCharacterDetail(characterId) {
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

  characterScreen.hidden = true;
  detailScreen.hidden = false;
  detailBackButton.focus();
}

function openTestMenu(clearRewards = true) {
  if (clearRewards) clearRewardSkills();
  testModeActive = true;
  practiceModeActive = false;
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
      option.addEventListener('click', () => {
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

function openTestPreview(screenName) {
  testModeActive = true;
  practiceModeActive = false;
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
testMenuBackButton.addEventListener('click', () => {
  clearRewardSkills();
  testModeActive = false;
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

newAdventureButton.addEventListener('click', () => {
  testModeActive = false;
  practiceModeActive = false;
  homeHero.hidden = true;
  mainMenu.hidden = true;
  homeFooter.hidden = true;
  characterScreen.hidden = false;
  backButton.focus();
});

practiceModeButton.addEventListener('click', () => {
  testModeActive = false;
  practiceModeActive = true;
  homeHero.hidden = true;
  mainMenu.hidden = true;
  homeFooter.hidden = true;
  characterScreen.hidden = false;
  document.querySelector('[data-character="1"]').focus();
});

backButton.addEventListener('click', () => {
  practiceModeActive = false;
  characterScreen.hidden = true;
  homeHero.hidden = false;
  mainMenu.hidden = false;
  homeFooter.hidden = false;
  newAdventureButton.focus();
});

characterCards.forEach((card) => {
  card.addEventListener('click', () => showCharacterDetail(card.dataset.character));
});

detailBackButton.addEventListener('click', () => {
  detailScreen.hidden = true;
  characterScreen.hidden = false;
  document.querySelector('[data-character="1"]').focus();
});

startCharacterButton.addEventListener('click', () => {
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

modeBackButton.addEventListener('click', () => {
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
  clearTutorialCues();
  tutorialStepLabel.textContent = step.title;
  dialogueText.textContent = step.text;
  tutorialProgressFill.style.width = `${((tutorialStep + 1) / tutorialSteps.length) * 100}%`;
  const mapChoicePromptDismissed = tutorialActive && tutorialStep === 5 && tutorialMapChoicesRevealed;
  const showingMapChoicePrompt = tutorialActive && tutorialStep === 5 && !tutorialMapChoicesRevealed;
  const setupPromptDismissed =
    tutorialActive && tutorialBattlePhase && tutorialStep === 9 && tutorialSetupDialogueDismissed;
  tutorialDialogueBox.hidden = !tutorialActive || mapChoicePromptDismissed || setupPromptDismissed;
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
  applyTutorialCue(step.cueSelector);
  if (step.enlargeSelector) {
    document.querySelectorAll(step.enlargeSelector).forEach((element) => {
      element.classList.add('is-tutorial-enlarged');
    });
  }

  if (step.detailSkill === 'basic') {
    const player = characterStats[selectedCharacterId] || characterStats[1];
    showBattleSkillDetail(getBattleSkill(player.basicSkillType, player.basicSkillNumber));
  } else hideBattleSkillDetail();

  const choosingMapEvent =
    tutorialActive && tutorialStep === 5 && !tutorialBattlePhase && tutorialMapChoicesRevealed;
  const choosingMultiplier = tutorialBattlePhase && tutorialStep === 14 && !battleMathOverlay.hidden;
  const solvingTutorialMath = tutorialBattlePhase && tutorialStep >= 14 && !battleMathOverlay.hidden;
  const waitingForBattleStart = tutorialBattlePhase && tutorialStep === 9;
  const waitingForVictory = tutorialBattlePhase && tutorialStep === 21 && battleState.enemyHealth > 0;
  const choosingReward = tutorialBattlePhase && tutorialStep === 23;
  dialogueNextButton.disabled =
    choosingMapEvent || solvingTutorialMath || waitingForVictory || choosingReward;
  let nextLabel = '다음';
  if (choosingMapEvent) nextLabel = '경로 선택';
  else if (choosingMultiplier) nextLabel = '배율 선택';
  else if (solvingTutorialMath) nextLabel = '문제 풀이';
  else if (waitingForBattleStart && tutorialSetupDialogueDismissed) nextLabel = '전투를 시작하세요';
  else if (waitingForVictory) nextLabel = '적 처치';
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

function applyStatusEffects(targetId, effects, multiplier = 1) {
  (effects || []).forEach(({ statusType, statusNumber, stacks }) => {
    applyStatusStacks(targetId, statusType, statusNumber, stacks * multiplier);
  });
}

function getSkillUseTargets(skill, casterId) {
  const targetId = skill.effectsOnUseTarget || 'player';
  if (targetId === 'all') return ['player', 'enemy'];
  if (casterId === 'player') return [targetId];
  return [targetId === 'player' ? 'enemy' : targetId === 'enemy' ? 'player' : targetId];
}

function triggerStatusAttackEffects(attackerId, targetId) {
  getStatusEntries().forEach(({ type, number, definition }) => {
    const availableStacks = getStatusStacks(attackerId, type, number);
    if (definition.trigger !== 'onAttack' || availableStacks < 1) return;
    applyStatusStacks(
      targetId,
      definition.appliesStatusType,
      definition.appliesStatusNumber,
      definition.stacksPerTrigger,
    );
  });
}

async function applyTurnEndStatuses() {
  const canApplyTurnEndDamage = battleState.playerHealth > 0 && battleState.enemyHealth > 0;
  const statuses = getStatusEntries();
  if (canApplyTurnEndDamage) {
    for (const { type, number, definition } of statuses) {
      if (definition.tick !== 'turnEnd') continue;
      for (const targetId of Object.keys(combatStatusSlots)) {
        const damage = getStatusStacks(targetId, type, number) * definition.damagePerStack;
        if (damage <= 0) continue;
        await new Promise((resolve) => setTimeout(resolve, GAME_CONFIG.battle.turnIntervalMs));
        applyBattleDamage(targetId, damage, definition.icon);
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
  battleScreen.classList.remove('is-map-open');
  battleTitle.textContent = '전투';
  battleEyebrow.textContent = 'TUTORIAL ENCOUNTER';
  battleLayout.hidden = false;
  battleTurnOrder.hidden = false;
  dungeonMapOverlay.hidden = true;
  dungeonMapChoiceOverlay.hidden = true;
  battleSkillsSection.setAttribute('aria-label', '전투 기술');
  battleSkillGroups.forEach((group) => { group.hidden = false; });
  const player = characterStats[selectedCharacterId] || characterStats[1];
  activeEnemyStats.turn.turncount = 1;
  battleTurnCount.textContent = '1턴';
  battlePlayerSymbol.textContent = player.symbol;
  battleState.playerHealth = preservePlayerState ? Math.min(battleState.playerHealth, player.health) : player.health;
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
  if (!preservePlayerState) skillCooldowns.clear();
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
  const basicSkill = getBattleSkill(player.basicSkillType, player.basicSkillNumber);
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
    slot.querySelector('.slot-icon').hidden = true;
    slot.querySelector('.slot-icon').textContent = '';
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

function getBattleSkill(type, number) {
  const player = characterStats[selectedCharacterId] || characterStats[1];
  const definitions = skillDefinitions[type];
  const definition = definitions && definitions[number];
  if (!definition || definition.number !== number) return null;
  const resolve = (value) => typeof value === 'function' ? value(player, selectedCharacterId) : value;
  return {
    type,
    number: definition.number,
    ...definition,
    name: resolve(definition.name),
    description: resolve(definition.description),
    power: resolve(definition.power),
    barrierValue: resolve(definition.barrierValue),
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

function closeVictoryScreen() {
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
    showDungeonMap();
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

function showSkillReward() {
  selectedRewardSkillType = null;
  selectedRewardSkillNumber = null;
  skillRewardDescription.hidden = true;
  takeSkillRewardButton.disabled = true;
  skillRewardOptions.replaceChildren();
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
    skillRewardOptions.append(option);
  });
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
  renderRelatedEffectDetails(detail.relatedEffects, getRelatedEffects('skill', skill.type, skill.number));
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

function getRelatedEffects(entryKind, type, number) {
  const related = [];
  const visit = (kind, effectType, effectNumber, depth, ancestors) => {
    const id = `${kind}:${effectType}${effectNumber}`;
    if (ancestors.has(id)) return;
    const nextAncestors = new Set(ancestors);
    nextAncestors.add(id);

    const definition = kind === 'skill'
      ? getBattleSkill(effectType, effectNumber)
      : statusDefinitions[effectType] && statusDefinitions[effectType][effectNumber];
    if (!definition) return;

    const children = kind === 'skill'
      ? [...(definition.effectsOnUse || []), ...(definition.effectsOnHit || [])]
        .map(({ statusType, statusNumber }) => ({ kind: 'status', type: statusType, number: statusNumber }))
      : definition.appliesStatusType && definition.appliesStatusNumber
        ? [{ kind: 'status', type: definition.appliesStatusType, number: definition.appliesStatusNumber }]
        : [];
    const uniqueChildren = new Map(children.map((child) => [`${child.kind}:${child.type}${child.number}`, child]));

    uniqueChildren.forEach((child) => {
      const childId = `${child.kind}:${child.type}${child.number}`;
      if (nextAncestors.has(childId)) return;
      const childDefinition = child.kind === 'skill'
        ? getBattleSkill(child.type, child.number)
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
  const skill = getBattleSkill(type, number);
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
  slot.querySelector('.slot-icon').hidden = true;
  slot.querySelector('.slot-icon').textContent = '';
  slot.classList.remove('has-skill', 'can-place', 'is-remove-armed', 'is-action-active');
  slot.setAttribute('aria-label', '플레이어 행동 빈칸. 기술을 선택한 뒤 이 칸을 눌러 배치하세요.');
  updateBattleStartNotice();
  if (tutorialBattlePhase && tutorialStep === 9) renderTutorialStep();
}

function showDungeonMap() {
  renderBattleScreen();
  clearTutorialCues();
  tutorialScreen.hidden = true;
  modeScreen.hidden = true;
  battleScreen.hidden = false;
  battleScreen.classList.add('is-map-open');
  battleLayout.hidden = false;
  battleTurnOrder.hidden = true;
  dungeonMapOverlay.hidden = false;
  dungeonMapChoiceOverlay.hidden = false;
  dungeonMapChoiceOverlay.classList.remove('has-tutorial-dialogue');
  dungeonMapChoices.forEach((choice) => { choice.hidden = false; });
  tutorialDialogueBox.hidden = true;
  tutorialDialogueBox.classList.remove(
    'tutorial-dialogue-in-field',
    'tutorial-dialogue-in-skills',
    'tutorial-dialogue-in-math',
    'tutorial-dialogue-in-reward',
    'tutorial-dialogue-in-choices',
  );
  battleSkillsSection.setAttribute('aria-label', '이벤트 선택');
  battleSkillGroups.forEach((group) => { group.hidden = true; });
  openBattleResetButton.focus();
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
  slot.querySelector('.slot-icon').hidden = true;
  slot.querySelector('.slot-icon').textContent = '';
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

    const skill = getBattleSkill(skillIdentity.skillType, skillIdentity.skillNumber);
    if (!skill) {
      throw new RangeError(`Unknown enemy skill: ${skillIdentity.skillType}${skillIdentity.skillNumber}`);
    }

    const slot = enemyActionSlots[index];
    setSkillIdentity(slot, skillIdentity.skillType, skillIdentity.skillNumber);
    slot.setAttribute('aria-label', `적 행동: ${skill.name}`);
    slot.querySelector('.slot-icon').textContent = skill.icon;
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

function grantBattleBarrier(targetKey, amount) {
  const barrier = Math.floor(amount);
  if (barrier < 1) return;
  const barrierKey = `${targetKey}Barrier`;
  battleState[barrierKey] += barrier;
  updateBattleHealthBars();
  showCombatFloat(targetKey, 'barrier', barrier);
}

async function applyBattleSkillHits(targetKey, attacker, skill, target, multiplier = 1) {
  const healthKey = `${targetKey}Health`;
  const attackerId = targetKey === 'enemy' ? 'player' : 'enemy';
  const scaledSkill = { ...skill, power: skill.power * multiplier };
  for (let hit = 0; hit < skill.hitCount; hit += 1) {
    if (battleState[healthKey] <= 0) break;
    applyBattleDamage(targetKey, calculateDamage(attacker, scaledSkill, target));
    triggerStatusAttackEffects(attackerId, targetKey);
    applyStatusEffects(targetKey, skill.effectsOnHit, multiplier);
    if (hit < skill.hitCount - 1 && battleState[healthKey] > 0) {
      await new Promise((resolve) => setTimeout(resolve, GAME_CONFIG.battle.hitIntervalMs));
    }
  }
}

async function executeBattleAction(slot) {
  if (slot.classList.contains('enemy-turn-slot')) {
    if (battleState.playerHealth <= 0) return;
    const identity = getSkillIdentity(slot);
    const skill = identity ? getBattleSkill(identity.type, identity.number) : null;
    if (!skill) return;

    if (skill.effectType === 'status') {
      getSkillUseTargets(skill, 'enemy').forEach((targetId) => {
        applyStatusEffects(targetId, skill.effectsOnUse);
      });
      return;
    }

    if (skill.effectType === 'barrier') {
      grantBattleBarrier('enemy', skill.barrierValue);
      return;
    }

    if (skill.effectType === 'heal') {
      const previousHealth = battleState.enemyHealth;
      battleState.enemyHealth = Math.min(battleState.enemyMaxHealth, battleState.enemyHealth + skill.healAmount);
      updateBattleHealthBars();
      const recovered = battleState.enemyHealth - previousHealth;
      if (recovered > 0) showCombatFloat('enemy', 'heal', recovered);
      return;
    }

    const player = characterStats[selectedCharacterId] || characterStats[1];
    if (skill.power > 0) await applyBattleSkillHits('player', activeEnemyStats, skill, player);
    if (skill.barrierValue > 0) grantBattleBarrier('enemy', skill.barrierValue);
    return;
  }

  const identity = getSkillIdentity(slot);
  const skill = identity ? getBattleSkill(identity.type, identity.number) : null;
  if (!skill) return;
  const multiplier = await showBattleMathQuestion(skill.category, skill.difficulty);
  showCombatFloat(skill.power > 0 ? 'enemy' : 'player', 'multiplier', multiplier);
  await new Promise((resolve) => setTimeout(resolve, GAME_CONFIG.battle.multiplierDisplayMs));

  if (skill.effectType === 'barrier') {
    grantBattleBarrier('player', skill.barrierValue * multiplier);
    return;
  }

  if (skill.effectType === 'heal') {
    const previousHealth = battleState.playerHealth;
    const healing = Math.floor(skill.healAmount * multiplier);
    battleState.playerHealth = Math.min(battleState.playerMaxHealth, battleState.playerHealth + healing);
    updateBattleHealthBars();
    const recovered = battleState.playerHealth - previousHealth;
    if (recovered > 0) showCombatFloat('player', 'heal', recovered);
    return;
  }

  if (skill.effectType === 'status') {
    getSkillUseTargets(skill, 'player').forEach((targetId) => {
      applyStatusEffects(targetId, skill.effectsOnUse, multiplier);
    });
    return;
  }

  if (battleState.enemyHealth > 0 && skill.power > 0) {
    const player = characterStats[selectedCharacterId] || characterStats[1];
    await applyBattleSkillHits('enemy', player, skill, activeEnemyStats, multiplier);
  }
  if (skill.barrierValue > 0) grantBattleBarrier('player', skill.barrierValue * multiplier);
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
    const placedSkill = getBattleSkill(currentIdentity.type, currentIdentity.number);
    if (placedSkill) showBattleSkillDetail(placedSkill);
    event.stopPropagation();
    return;
  }

  const skill = getBattleSkill(selectedBattleSkillType, selectedBattleSkillNumber);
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
  playerActionSlot.querySelector('.slot-icon').textContent = skill.icon;
  playerActionSlot.querySelector('.slot-icon').hidden = false;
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
    showBattleSkillDetail(identity ? getBattleSkill(identity.type, identity.number) : null);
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

tutorialButton.addEventListener('click', () => {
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

skipTutorialButton.addEventListener('click', () => {
  tutorialActive = false;
  tutorialBattlePhase = false;
  tutorialMapChoicesRevealed = false;
  tutorialSetupDialogueDismissed = false;
  showDungeonMap();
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
  showDungeonMap();
});

document.addEventListener('click', (event) => {
  if (!tutorialActive || tutorialDialogueBox.hidden || dialogueNextButton.disabled) return;
  if (!(event.target instanceof Element) ||
      event.target.closest(
        '#dialogue-next, .battle-math-option, .reset-button, .confirm-overlay, .defeat-overlay',
      )) return;
  dialogueNextButton.click();
}, true);

function openResetConfirmation(event) {
  resetDialogReturnTarget = event.currentTarget;
  resetDialog.hidden = false;
  cancelResetButton.focus();
}

openResetDialogButton.addEventListener('click', openResetConfirmation);
openBattleResetButton.addEventListener('click', openResetConfirmation);

cancelResetButton.addEventListener('click', () => {
  resetDialog.hidden = true;
  resetDialogReturnTarget.focus();
});

function returnToMainMenu() {
  resetDialog.hidden = true;
  defeatScreen.hidden = true;
  clearRewardSkills();
  testModeActive = false;
  practiceModeActive = false;
  testReturnButton.hidden = true;
  testScreen.hidden = true;
  tutorialScreen.hidden = true;
  battleScreen.hidden = true;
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

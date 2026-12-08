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
const tutorialButton = document.querySelector('#tutorial-button');
const tutorialScreen = document.querySelector('#tutorial-screen');
const tutorialStepLabel = document.querySelector('#tutorial-step-label');
const tutorialProgressFill = document.querySelector('#tutorial-progress-fill');
const dialogueText = document.querySelector('#dialogue-text');
const dialogueNextButton = document.querySelector('#dialogue-next');
const battleScreen = document.querySelector('#battle-screen');
const battlePlayerSymbol = document.querySelector('#battle-player-symbol');
const battlePlayerHealth = document.querySelector('#battle-player-health');
const battlePlayerMeter = document.querySelector('.player-fighter .fighter-health-track');
const playerBarrierIndicator = document.querySelector('#player-barrier-indicator');
const playerCombatFloat = document.querySelector('#player-combat-float');
const battleEnemySymbol = document.querySelector('#battle-enemy-symbol');
const battleEnemyName = document.querySelector('#battle-enemy-name');
const battleEnemyHealth = document.querySelector('#battle-enemy-health');
const battleEnemyMeter = document.querySelector('#battle-enemy-meter');
const enemyBarrierIndicator = document.querySelector('#enemy-barrier-indicator');
const enemyCombatFloat = document.querySelector('#enemy-combat-float');
const battleTurnOrder = document.querySelector('#turn-order-slots');
const playerActionSlots = [...document.querySelectorAll('.player-turn-slot')];
const enemyActionSlots = [...document.querySelectorAll('.enemy-turn-slot')];
let selectedPlayerActionSlot = null;
const battleState = { playerHealth: 0, playerMaxHealth: 0, playerBarrier: 0, enemyHealth: 0, enemyMaxHealth: 0, enemyBarrier: 0, turnsCompleted: 0, resolving: false, resolved: false };
const skillCooldowns = new Map();
let rewardSkillInstanceId = 0;
let battleSkillButtons = [...document.querySelectorAll('[data-battle-skill]')];
const battleSkillsSection = document.querySelector('.battle-skills');
const battleSkillButtonTemplate = document.querySelector('#battle-skill-button-template');
const battleSkillDetail = document.querySelector('#battle-skill-detail');
const battleSkillDetailIcon = document.querySelector('#battle-skill-detail-icon');
const battleSkillDetailStat = document.querySelector('#battle-skill-detail-stat');
const battleSkillDetailLevel = document.querySelector('#battle-skill-detail-level');
const battleSkillDetailName = document.querySelector('#battle-skill-detail-name');
const battleSkillDetailDescription = document.querySelector('#battle-skill-detail-description');
const battleStartNotice = document.querySelector('#battle-start-notice');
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
const skipSkillRewardButton = document.querySelector('#skip-skill-reward');
const takeSkillRewardButton = document.querySelector('#take-skill-reward');
let selectedRewardSkillKey = null;
const resetDialog = document.querySelector('#reset-dialog');
const openResetDialogButton = document.querySelector('#open-reset-dialog');
const openBattleResetButton = document.querySelector('#open-battle-reset');
const cancelResetButton = document.querySelector('#cancel-reset');
const confirmResetButton = document.querySelector('#confirm-reset');
const detailTitle = document.querySelector('#detail-title');
const detailDescription = document.querySelector('#detail-description');
const detailSymbol = document.querySelector('#detail-symbol');
const detailBasicSkill = document.querySelector('#detail-basic-skill');
const detailBasicSkillStat = document.querySelector('#detail-basic-skill-stat');
const detailBarrierSkill = document.querySelector('#detail-barrier-skill');
const detailBarrierSkillStat = document.querySelector('#detail-barrier-skill-stat');
const detailHealSkill = document.querySelector('#detail-heal-skill');
const characterSkillDetail = document.querySelector('#character-skill-detail');
const characterSkillDetailIcon = document.querySelector('#character-skill-detail-icon');
const characterSkillDetailStat = document.querySelector('#character-skill-detail-stat');
const characterSkillDetailLevel = document.querySelector('#character-skill-detail-level');
const characterSkillDetailName = document.querySelector('#character-skill-detail-name');
const characterSkillDetailDescription = document.querySelector('#character-skill-detail-description');
const characterCards = document.querySelectorAll('[data-character]');
let selectedCharacterId = null;
let tutorialStep = 0;
let resetDialogReturnTarget = openResetDialogButton;
let selectedBattleSkillKey = null;
let selectedBattleSkillInstance = null;
const tutorialSteps = [
  { title: '여정의 시작', text: '어서 오세요, 모험가님. 이 안내를 따라가며 던전 탐험의 기본을 익혀 봅시다.' },
  { title: '던전 탐험', text: '던전의 각 방을 살펴보고 길을 찾아 나아가세요. 구석구석에는 보물과 위험이 기다리고 있습니다.' },
  { title: '전투 준비', text: '적을 만나면 공격 기술을 사용해 맞서 싸우세요. 마침 저기 만만한 슬라임 하나가 지나가네요.' },
  { title: '특수 기술', text: '위험할 때는 배리어로 피해를 줄이고, 체력이 부족하면 힐로 회복하세요. 알맞은 순간에 쓰면 큰 도움이 됩니다.' },
  { title: '안내 완료', text: '기본 안내가 끝났습니다. 준비가 되면 시작 방식 선택 화면으로 돌아가 모험을 시작하세요.' },
];

const characterStats = {
  1: { name: '전사', description: '가장 무난합니다. 기본 스탯이 높지만, 제약도, 특별한 것도 없습니다.', symbol: '✦', basicSkillKey: 'warriorStrike', health: 200, attack: 100, defense: 100, speed: 100 },
  2: { name: '마법사', description: '화력이 매우 세며, 기술의 시전 난이도가 낮아집니다. 대신 마법 기술만 사용할 수 있으며, 맷집과 스피드가 영 좋지 않습니다.', symbol: '◇', basicSkillKey: 'arcaneArrow', health: 120, attack: 170, defense: 70, speed: 50 },
  3: { name: '크루세이더', description: '맷집이 아주 세며, hp가 최대일 때 1의 체력으로 공격을 버팁니다. 대신 반드시 후공을 해야 하며, 근접 기술만 사용할 수 있습니다.', symbol: '☾', basicSkillKey: 'holyStrike', health: 260, attack: 90, defense: 130, speed: 0 },
  4: { name: '아처', description: '스피드가 아주 높고, 기술이 빗나가지 않으며, 원거리 기술의 타격 횟수가 늘어나고, 크리티컬이 더 자주 터집니다. 대신 기술의 시전 난이도가 높아지고, 맷집이 처참합니다.', symbol: '♧', basicSkillKey: 'precisionShot', health: 80, attack: 100, defense: 40, speed: 170 },
};

const enemyStats = {
  name: '슬라임',
  symbol: '◉',
  health: 200,
  attack: 80,
  defense: 80,
  speed: 80,
};

const skillDefinitions = {
  warriorStrike: {
    name: '강타',
    category: 1,
    difficulty: 1,
    icon: '⚔',
    description: '공격',
    power: 120,
    barrierValue: 0,
    hitCount: 1,
    level: 2,
    cooldownTurns: 2,
  },
  arcaneArrow: {
    name: '비전 화살',
    category: 3,
    difficulty: 1,
    icon: '⚔',
    description: '공격',
    power: 160,
    barrierValue: 0,
    hitCount: 1,
    level: 2,
    cooldownTurns: 2,
  },
  holyStrike: {
    name: '성스러운 일격',
    category: 1,
    difficulty: 1,
    icon: '⚔',
    description: '공격 후 방어력의 25% 만큼 배리어 획득',
    power: 110,
    barrierValue: (player) => Math.floor(player.defense * 0.25),
    hitCount: 1,
    level: 2,
    cooldownTurns: 2,
  },
  precisionShot: {
    name: '정밀 사격',
    category: 2,
    difficulty: 2,
    icon: '⚔',
    description: '회피 불가 공격',
    power: 130,
    barrierValue: 0,
    hitCount: 2,
    level: 2,
    cooldownTurns: 2,
  },
  barrier: {
    name: '배리어',
    category: 4,
    difficulty: 1,
    icon: '⬡',
    description: '방어력의 절반 만큼 배리어 획득',
    power: 0,
    barrierValue: (player) => Math.floor(player.defense / 2),
    hitCount: 1,
    level: 2,
    cooldownTurns: 2,
  },
  heal: {
    name: '힐',
    category: 5,
    difficulty: 2,
    icon: '✚',
    description: 'HP 30% 회복',
    power: 0,
    barrierValue: 0,
    hitCount: 1,
    level: 2,
    cooldownTurns: 2,
  },
  sweepingSlash: {
    name: '회전 베기', category: 1, difficulty: 2, icon: '⟳', description: '적에게 강한 물리 피해를 준다.',
    power: 20, barrierValue: 0, hitCount: 10, level: 2, cooldownTurns: 2,
  },
  magicBolt: {
    name: '마력탄', category: 2, difficulty: 3, icon: '✦', description: '적에게 마법 피해를 준다.',
    power: 175, barrierValue: 0, hitCount: 1, level: 2, cooldownTurns: 3,
  },
  enemyAttack: {
    name: '몸통 박치기',
    category: 1,
    difficulty: 1,
    icon: '⚡',
    description: '몸을 부딪쳐 플레이어를 공격한다.',
    power: 50,
    barrierValue: 0,
    hitCount: 1,
    level: 1,
    cooldownTurns: 0,
  },
};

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
  const basicSkill = getBattleSkill(stats.basicSkillKey);
  const barrierSkill = getBattleSkill('barrier');
  const healSkill = getBattleSkill('heal');
  detailBasicSkill.dataset.skillKey = stats.basicSkillKey;
  detailBarrierSkill.dataset.skillKey = 'barrier';
  detailHealSkill.dataset.skillKey = 'heal';
  const updateSkillIcon = (icon, skill, stat) => {
    icon.setAttribute('aria-label', `${skill.name}: ${skill.description}`);
    icon.title = `${skill.name} — ${skill.description}`;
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
    meter.querySelector('span').style.width = `${(value / 200) * 100}%`;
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

function randomMathConstant(max = 5) {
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
  const givenValue = randomMathInteger(1, 3);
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
      const totalCases = randomMathInteger(1, 10) * 20;
      const favorableCases = Math.round((answer / 2) * totalCases);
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

function getMathAnswerOptions() {
  const answerRanges = [[5, 8], [9, 12], [13, 16], [17, 20]];
  const answers = answerRanges.map(([min, max]) => (min + Math.floor(Math.random() * (max - min + 1))) / 10);
  for (let index = answers.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [answers[index], answers[swapIndex]] = [answers[swapIndex], answers[index]];
  }
  return answers;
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
  battleMathOverlay.style.top = `${Math.max(0, questionTop)}px`;

  const choicePromise = new Promise((resolve) => {
    getMathAnswerOptions().forEach((value) => {
      const problemData = createMathProblem(category, difficulty, value);
      const option = document.createElement('button');
      const prompt = document.createElement('span');
      const equations = document.createElement('span');
      const target = document.createElement('span');
      option.className = 'battle-math-option';
      option.type = 'button';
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
        resolve(value);
      }, { once: true });
      battleMathOptions.append(option);
    });
  });

  battleMathOverlay.hidden = false;
  battleMathOptions.querySelector('button').focus();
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
    tutorialStep = 0;
    renderTutorialStep();
    tutorialScreen.hidden = false;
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
  currentMathCategory = currentMathCategory % 5 + 1;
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

function renderTutorialStep() {
  const step = tutorialSteps[tutorialStep];
  tutorialStepLabel.textContent = step.title;
  dialogueText.textContent = step.text;
  tutorialProgressFill.style.width = `${((tutorialStep + 1) / tutorialSteps.length) * 100}%`;
  const nextLabel = tutorialStep === 2
    ? '전투 화면 보기'
    : tutorialStep === tutorialSteps.length - 1
      ? '튜토리얼 마치기'
      : '다음';
  dialogueNextButton.innerHTML = `${nextLabel} <span aria-hidden="true">→</span>`;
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

function showCombatFloat(targetKey, type, value) {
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
    number.textContent = `-${value}`;
  }
  number.addEventListener('animationend', () => number.remove(), { once: true });
  container.append(number);
  number.classList.add('is-floating');
}

function resetCombatFloats() {
  [playerCombatFloat, enemyCombatFloat].forEach((number) => {
    number.replaceChildren();
  });
}

function renderBattleScreen({ preservePlayerState = false } = {}) {
  resetCombatFloats();
  const player = characterStats[selectedCharacterId] || characterStats[1];
  const enemyAttack = getBattleSkill('enemyAttack');
  battlePlayerSymbol.textContent = player.symbol;
  battleState.playerHealth = preservePlayerState ? Math.min(battleState.playerHealth, player.health) : player.health;
  battleState.playerMaxHealth = player.health;
  battleState.playerBarrier = 0;
  battleState.enemyHealth = enemyStats.health;
  battleState.enemyMaxHealth = enemyStats.health;
  battleState.enemyBarrier = 0;
  battleState.resolving = false;
  battleState.resolved = false;
  battleState.turnsCompleted = 0;
  if (!preservePlayerState) skillCooldowns.clear();
  victoryScreen.hidden = true;
  battlePlayerMeter.setAttribute('aria-label', `${player.name} 체력`);
  battlePlayerMeter.setAttribute('aria-valuemax', player.health);
  battleEnemySymbol.textContent = enemyStats.symbol;
  battleEnemyName.textContent = enemyStats.name;
  battleEnemyMeter.setAttribute('aria-label', `${enemyStats.name} 체력`);
  battleEnemyMeter.setAttribute('aria-valuemax', enemyStats.health);
  updateBattleHealthBars();
  enemyActionSlots.forEach((slot) => {
    slot.setAttribute('aria-label', `적 행동: ${enemyAttack.name}`);
    slot.querySelector('.slot-icon').textContent = enemyAttack.icon;
  });
  const attackButton = document.querySelector('#basic-attack-skill');
  const basicSkill = getBattleSkill(player.basicSkillKey);
  attackButton.dataset.battleSkill = player.basicSkillKey;
  attackButton.setAttribute('aria-label', `${basicSkill.name} 설명 보기`);
  attackButton.title = `${basicSkill.name} 설명 보기`;
  document.querySelector('#attack-skill-stat').textContent = formatSkillStat(basicSkill, basicSkill.power);
  const barrierSkill = getBattleSkill('barrier');
  document.querySelector('#barrier-skill-stat').textContent = formatSkillStat(barrierSkill, barrierSkill.barrierValue);
  playerActionSlots.forEach((slot, index) => {
    slot.querySelector('.slot-icon').hidden = true;
    slot.querySelector('.slot-icon').textContent = '';
    slot.classList.remove('has-skill', 'can-place');
    delete slot.dataset.skillKey;
    delete slot.dataset.skillInstance;
    slot.setAttribute('aria-label', `플레이어 행동 빈칸 ${index + 1}. 기술을 선택한 뒤 이 칸을 눌러 배치하세요.`);
  });
  battleStartNotice.hidden = true;
  selectedPlayerActionSlot = null;
  selectedBattleSkillKey = null;
  selectedBattleSkillInstance = null;
  battleSkillButtons.forEach((button) => {
    button.classList.remove('is-selected');
    button.setAttribute('aria-pressed', 'false');
    updateSkillCooldownButton(button.dataset.skillInstance || button.dataset.battleSkill);
  });

  const playerActsFirst = player.speed > enemyStats.speed;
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
  const orderedSlots = possibleOrders[Math.floor(Math.random() * possibleOrders.length)];
  orderedSlots.forEach((slot) => battleTurnOrder.append(slot));
  hideBattleSkillDetail();
}

function getBattleSkill(skillKey) {
  const player = characterStats[selectedCharacterId] || characterStats[1];
  const definition = skillDefinitions[skillKey];
  if (!definition) return null;
  const resolve = (value) => typeof value === 'function' ? value(player, selectedCharacterId) : value;
  return {
    ...definition,
    name: resolve(definition.name),
    description: resolve(definition.description),
    power: resolve(definition.power),
    barrierValue: resolve(definition.barrierValue),
  };
}

function formatSkillStat(skill, stat = skill.power || skill.barrierValue) {
  if (!stat) return '';
  return `${stat}${skill.hitCount > 1 ? `×${skill.hitCount}` : ''}`;
}

function bindBattleSkillButton(button) {
  button.setAttribute('aria-pressed', 'false');
}

function refreshBattleSkillButtons() {
  battleSkillButtons = [...battleSkillsSection.querySelectorAll('[data-battle-skill]')];
}

function addRewardSkill(skillKey) {
  const skill = getBattleSkill(skillKey);
  if (!skill) return;
  const button = battleSkillButtonTemplate.content.firstElementChild.cloneNode(true);
  button.classList.add('reward-skill-icon');
  button.dataset.battleSkill = skillKey;
  button.dataset.skillInstance = `${skillKey}-reward-${++rewardSkillInstanceId}`;
  button.setAttribute('aria-label', `${skill.name} 설명 보기`);
  button.title = `${skill.name} 설명 보기`;
  button.querySelector('.battle-skill-glyph').textContent = skill.icon;
  const stat = skill.power || skill.barrierValue;
  const statBadge = button.querySelector('.battle-skill-stat');
  statBadge.textContent = formatSkillStat(skill, stat);
  statBadge.hidden = !stat;
  battleSkillsSection.querySelector('.battle-skill-group .battle-skill-icons').append(button);
  bindBattleSkillButton(button);
  refreshBattleSkillButtons();
}

function clearRewardSkills() {
  document.querySelectorAll('.reward-skill-icon').forEach((button) => {
    skillCooldowns.delete(button.dataset.skillInstance || button.dataset.battleSkill);
    button.remove();
  });
  refreshBattleSkillButtons();
  if (selectedBattleSkillKey === 'sweepingSlash' || selectedBattleSkillKey === 'magicBolt') {
    selectedBattleSkillKey = null;
    selectedBattleSkillInstance = null;
  }
  selectedRewardSkillKey = null;
}

function finishSkillReward() {
  if (!selectedRewardSkillKey) return;
  const skillKey = selectedRewardSkillKey;
  selectedRewardSkillKey = null;
  addRewardSkill(skillKey);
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
  tutorialScreen.hidden = false;
  tutorialStep = 3;
  renderTutorialStep();
  dialogueNextButton.focus();
}

function selectRewardSkill(skillKey, option, showDescription = false) {
  const skill = getBattleSkill(skillKey);
  selectedRewardSkillKey = skillKey;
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
    });
  }
  takeSkillRewardButton.disabled = false;
}

function showSkillReward() {
  selectedRewardSkillKey = null;
  skillRewardDescription.hidden = true;
  takeSkillRewardButton.disabled = true;
  skillRewardOptions.replaceChildren();
  ['sweepingSlash', 'magicBolt'].forEach((skillKey) => {
    const skill = getBattleSkill(skillKey);
    const option = document.createElement('button');
    option.className = 'skill-reward-option';
    option.type = 'button';
    option.setAttribute('aria-pressed', 'false');
    option.innerHTML = '<span class="skill-reward-preview battle-skill-icon"><span class="battle-skill-glyph" aria-hidden="true"></span><span class="battle-skill-stat" aria-hidden="true"></span></span>';
    option.querySelector('.battle-skill-glyph').textContent = skill.icon;
    option.querySelector('.battle-skill-stat').textContent = formatSkillStat(skill, skill.power);
    option.addEventListener('click', (event) => {
      const clickedIcon = event.target.closest('.skill-reward-preview');
      selectRewardSkill(skillKey, option, Boolean(clickedIcon));
    });
    skillRewardOptions.append(option);
  });
  victoryScreen.hidden = false;
  skipSkillRewardButton.focus();
}

function getSkillInstanceId(button) {
  return button.dataset.skillInstance || button.dataset.battleSkill;
}

function updateSkillCooldownButton(instanceId) {
  const button = battleSkillButtons.find((item) => getSkillInstanceId(item) === instanceId);
  const skill = button ? getBattleSkill(button.dataset.battleSkill) : null;
  if (!button || !skill) return;

  const turnsLeft = skillCooldowns.get(instanceId) || 0;
  const active = turnsLeft > 0;
  const cooldown = button.querySelector('.skill-cooldown');
  button.classList.toggle('on-cooldown', active);
  button.disabled = active;
  cooldown.hidden = !active;
  cooldown.textContent = active ? String(turnsLeft) : '';
  button.title = active ? `${skill.name} · 쿨타임 ${turnsLeft}턴` : `${skill.name} 설명 보기`;
  button.setAttribute('aria-label', active
    ? `${skill.name}, 쿨타임 ${turnsLeft}턴. 행동 칸에서 빼면 초기화됩니다.`
    : `${skill.name} 설명 보기`);
}

function setSkillCooldown(instanceId, skillKey, active) {
  const skill = getBattleSkill(skillKey);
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
}

function fillSkillDetail(skill, detail) {
  detail.icon.textContent = skill.icon;
  detail.stat.textContent = formatSkillStat(skill);
  detail.level.textContent = `Lv.${skill.level}`;
  detail.name.textContent = skill.name;
  detail.description.textContent = skill.description;
}

detailScreen.addEventListener('click', (event) => {
  const icon = event.target.closest('.character-skill-icon');
  if (icon) {
    const skill = getBattleSkill(icon.dataset.skillKey);
    if (!skill) return;
    fillSkillDetail(skill, {
      icon: characterSkillDetailIcon,
      stat: characterSkillDetailStat,
      level: characterSkillDetailLevel,
      name: characterSkillDetailName,
      description: characterSkillDetailDescription,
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
  });
  battleSkillDetail.hidden = false;
}

function selectBattleSkill(skillKey, selectedButton) {
  const skill = getBattleSkill(skillKey);
  if (!skill) return;

  [...playerActionSlots, ...enemyActionSlots].forEach((slot) => slot.classList.remove('is-action-active', 'is-remove-armed'));
  selectedBattleSkillKey = skillKey;
  selectedBattleSkillInstance = getSkillInstanceId(selectedButton);
  selectedPlayerActionSlot = null;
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
  button.dataset.skillInstance ||= button.dataset.battleSkill;
});
refreshBattleSkillButtons();

battleSkillsSection.addEventListener('click', (event) => {
  const button = event.target.closest('[data-battle-skill]');
  if (!button || !battleSkillsSection.contains(button) || button.disabled) return;
  selectBattleSkill(button.dataset.battleSkill, button);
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
    selectedRewardSkillKey &&
    !event.target.closest('.skill-reward-option, .skill-reward-description, #skip-skill-reward, #take-skill-reward')
  ) {
    selectedRewardSkillKey = null;
    skillRewardOptions.querySelectorAll('.skill-reward-option').forEach((option) => {
      option.classList.remove('is-selected');
      option.setAttribute('aria-pressed', 'false');
    });
    skillRewardDescription.hidden = true;
    takeSkillRewardButton.disabled = true;
  }

  if (
    event.target.closest('[data-battle-skill]') ||
    (selectedBattleSkillKey && event.target.closest('.player-turn-slot')) ||
    (battleSkillDetail.hidden && !selectedBattleSkillKey)
  ) return;

  selectedBattleSkillKey = null;
  selectedBattleSkillInstance = null;
  selectedPlayerActionSlot = null;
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
  const skillKey = slot.dataset.skillKey;
  const instanceId = slot.dataset.skillInstance;
  if (!skillKey) return;
  setSkillCooldown(instanceId || skillKey, skillKey, false);
  delete slot.dataset.skillKey;
  delete slot.dataset.skillInstance;
  slot.querySelector('.slot-icon').hidden = true;
  slot.querySelector('.slot-icon').textContent = '';
  slot.classList.remove('has-skill', 'can-place', 'is-remove-armed', 'is-action-active');
  slot.setAttribute('aria-label', '플레이어 행동 빈칸. 기술을 선택한 뒤 이 칸을 눌러 배치하세요.');
  updateBattleStartNotice();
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
  delete slot.dataset.skillKey;
  delete slot.dataset.skillInstance;
  slot.querySelector('.slot-icon').hidden = true;
  slot.querySelector('.slot-icon').textContent = '';
  slot.classList.remove('has-skill', 'can-place', 'is-remove-armed', 'is-action-active', 'is-casting');
  slot.setAttribute('aria-label', `플레이어 행동 빈칸 ${index + 1}. 기술을 선택한 뒤 이 칸을 눌러 배치하세요.`);
}

function updateBattleStartNotice() {
  battleStartNotice.hidden = battleState.resolved || !isBattleTurnReady();
}

function calculateDamage(attacker, skill, target) {
  const defense = Math.max(1, target.defense);
  const randomFactor = 0.8 + Math.random() * 0.2;
  return Math.floor((attacker.attack * skill.power / defense) * randomFactor);
}

function applyBattleDamage(targetKey, damage) {
  const healthKey = `${targetKey}Health`;
  const barrierKey = `${targetKey}Barrier`;
  const absorbed = Math.min(battleState[barrierKey], damage);
  battleState[barrierKey] -= absorbed;
  battleState[healthKey] = Math.max(0, battleState[healthKey] - (damage - absorbed));
  updateBattleHealthBars();
  if (damage > 0) showCombatFloat(targetKey, 'damage', damage);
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
  const scaledSkill = { ...skill, power: skill.power * multiplier };
  for (let hit = 0; hit < skill.hitCount; hit += 1) {
    if (battleState[healthKey] <= 0) break;
    applyBattleDamage(targetKey, calculateDamage(attacker, scaledSkill, target));
    if (hit < skill.hitCount - 1 && battleState[healthKey] > 0) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
}

async function executeBattleAction(slot) {
  if (slot.classList.contains('enemy-turn-slot')) {
    if (battleState.playerHealth <= 0) return;
    const skill = getBattleSkill('enemyAttack');
    const player = characterStats[selectedCharacterId] || characterStats[1];
    await applyBattleSkillHits('player', enemyStats, skill, player);
    return;
  }

  const skillKey = slot.dataset.skillKey;
  const skill = getBattleSkill(skillKey);
  if (!skill) return;
  const multiplier = await showBattleMathQuestion(skill.category, skill.difficulty);
  showCombatFloat(skill.power > 0 ? 'enemy' : 'player', 'multiplier', multiplier);
  await new Promise((resolve) => setTimeout(resolve, 650));

  if (skillKey === 'barrier') {
    grantBattleBarrier('player', skill.barrierValue * multiplier);
    return;
  }

  if (skillKey === 'heal') {
    const previousHealth = battleState.playerHealth;
    const healing = Math.floor(battleState.playerMaxHealth * 0.3 * multiplier);
    battleState.playerHealth = Math.min(battleState.playerMaxHealth, battleState.playerHealth + healing);
    updateBattleHealthBars();
    const recovered = battleState.playerHealth - previousHealth;
    if (recovered > 0) showCombatFloat('player', 'heal', recovered);
    return;
  }

  if (battleState.enemyHealth > 0 && skill.power > 0) {
    const player = characterStats[selectedCharacterId] || characterStats[1];
    await applyBattleSkillHits('enemy', player, skill, enemyStats, multiplier);
  }
  if (skill.barrierValue > 0) grantBattleBarrier('player', skill.barrierValue * multiplier);
}

async function startBattle() {
  if (battleState.resolving || battleState.resolved || !isBattleTurnReady()) return;

  battleState.resolving = true;
  battleStartNotice.setAttribute('aria-busy', 'true');
  hideBattleSkillDetail();
  selectedBattleSkillKey = null;
  selectedBattleSkillInstance = null;
  selectedPlayerActionSlot = null;
  const orderedActions = [...battleTurnOrder.children];
  let completedActions = 0;
  for (const slot of orderedActions) {
    const hasAction = slot.classList.contains('enemy-turn-slot') || Boolean(slot.dataset.skillKey);
    if (!hasAction) {
      completedActions += 1;
      continue;
    }
    slot.classList.add('is-casting');
    await new Promise((resolve) => setTimeout(resolve, 1200));
    await executeBattleAction(slot);
    slot.classList.remove('is-casting');
    completedActions += 1;
    if (battleState.playerHealth <= 0 || battleState.enemyHealth <= 0) break;
  }

  const battleEnded = battleState.playerHealth <= 0 || battleState.enemyHealth <= 0;
  const fullTurnCompleted = completedActions === orderedActions.length;
  if (fullTurnCompleted || battleState.enemyHealth <= 0) {
    reduceSkillCooldowns();
  }
  if (fullTurnCompleted && !battleEnded) {
    battleState.turnsCompleted += 1;
  }
  playerActionSlots.forEach(clearActionSlotAfterTurn);
  battleState.resolving = false;
  battleState.resolved = battleEnded;
  battleStartNotice.removeAttribute('aria-busy');
  updateBattleStartNotice();
  if (battleState.enemyHealth <= 0) {
    await new Promise((resolve) => setTimeout(resolve, 1250));
    battleScreen.hidden = true;
    showSkillReward();
  } else if (battleState.playerHealth <= 0) {
    await new Promise((resolve) => setTimeout(resolve, 1250));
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
  const currentSkillKey = playerActionSlot.dataset.skillKey;
  if (event.target.closest('.slot-remove')) {
    removeActionSkill(playerActionSlot);
    return;
  }
  if (!selectedBattleSkillKey) {
    if (!currentSkillKey) {
      playerActionSlots.forEach((slot) => slot.classList.remove('is-remove-armed', 'is-action-active'));
      return;
    }
    playerActionSlots.forEach((slot) => slot.classList.toggle('is-remove-armed', slot === playerActionSlot));
    [...enemyActionSlots].forEach((slot) => slot.classList.remove('is-action-active'));
    playerActionSlot.classList.add('is-action-active');
    const placedSkill = getBattleSkill(currentSkillKey);
    if (placedSkill) showBattleSkillDetail(placedSkill);
    event.stopPropagation();
    return;
  }

  const skill = getBattleSkill(selectedBattleSkillKey);
  if (!skill) return;
  if (currentSkillKey) {
    setSkillCooldown(playerActionSlot.dataset.skillInstance || currentSkillKey, currentSkillKey, false);
  }

  playerActionSlot.dataset.skillKey = selectedBattleSkillKey;
  playerActionSlot.dataset.skillInstance = selectedBattleSkillInstance;
  playerActionSlot.querySelector('.slot-icon').textContent = skill.icon;
  playerActionSlot.querySelector('.slot-icon').hidden = false;
  playerActionSlot.classList.add('has-skill');
  setSkillCooldown(selectedBattleSkillInstance, selectedBattleSkillKey, true);
  updateBattleStartNotice();
  playerActionSlots.forEach((slot) => slot.classList.remove('can-place'));
  playerActionSlots.forEach((slot) => slot.classList.remove('is-remove-armed'));
  [...playerActionSlots, ...enemyActionSlots].forEach((slot) => slot.classList.remove('is-action-active'));
  playerActionSlot.classList.add('is-action-active');
  playerActionSlot.setAttribute('aria-label', `플레이어 행동: ${skill.name}`);
  selectedPlayerActionSlot = null;
  selectedBattleSkillKey = null;
  selectedBattleSkillInstance = null;
  battleSkillButtons.forEach((button) => {
    button.classList.remove('is-selected');
    button.setAttribute('aria-pressed', 'false');
  });
  event.stopPropagation();
}));

enemyActionSlots.forEach((enemyActionSlot) => {
  const showEnemyAction = () => {
    if (battleState.resolving) return;
    selectedBattleSkillKey = null;
    selectedBattleSkillInstance = null;
    selectedPlayerActionSlot = null;
    playerActionSlots.forEach((slot) => slot.classList.remove('can-place', 'is-remove-armed'));
    battleSkillButtons.forEach((button) => {
      button.classList.remove('is-selected');
      button.setAttribute('aria-pressed', 'false');
    });
    [...playerActionSlots, ...enemyActionSlots].forEach((slot) => slot.classList.remove('is-action-active', 'is-remove-armed'));
    enemyActionSlot.classList.add('is-action-active');
    showBattleSkillDetail(getBattleSkill('enemyAttack'));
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
  tutorialStep = 0;
  renderTutorialStep();
  modeScreen.hidden = true;
  tutorialScreen.hidden = false;
  dialogueNextButton.focus();
});

dialogueNextButton.addEventListener('click', () => {
  if (tutorialStep === 2) {
    renderBattleScreen();
    tutorialScreen.hidden = true;
    battleScreen.hidden = false;
    return;
  }

  if (tutorialStep < tutorialSteps.length - 1) {
    tutorialStep += 1;
    renderTutorialStep();
    return;
  }

  tutorialScreen.hidden = true;
  modeScreen.hidden = false;
  tutorialStep = 0;
  tutorialButton.focus();
});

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
  tutorialStep = 0;
  selectedCharacterId = null;
  newAdventureButton.focus();
}

confirmResetButton.addEventListener('click', returnToMainMenu);
defeatReturnButton.addEventListener('click', returnToMainMenu);

skipSkillRewardButton.addEventListener('click', () => {
  selectedRewardSkillKey = null;
  closeVictoryScreen();
});
takeSkillRewardButton.addEventListener('click', finishSkillReward);

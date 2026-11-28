import type { TheorySection } from '../types';

export const theorySections: TheorySection[] = [
  {
    id: 'position', titleRu: 'Позиция и очередность', titleEn: 'Position and action order',
    bodyRu: 'Чем позже вы действуете, тем больше знаете о решениях соперников. На баттоне можно открывать больше рук, чем в ранней позиции. После флопа игрок в позиции действует последним и лучше контролирует размер банка.',
    bodyEn: 'Acting later reveals more about opponents’ choices. The button can open more hands than early position. Postflop, the player in position acts last and can better control pot size.',
    terms: [
      { ru: 'Ранняя позиция', en: 'Early position', definitionRu: 'Место, где приходится действовать до большинства игроков.', definitionEn: 'A seat that acts before most players.' },
      { ru: 'Баттон', en: 'Button', definitionRu: 'Место дилера; после флопа обычно действует последним.', definitionEn: 'Dealer seat; usually acts last after the flop.' },
      { ru: 'В позиции', en: 'In position', definitionRu: 'Действовать после конкретного соперника на следующих улицах.', definitionEn: 'Act after a particular opponent on later streets.' },
    ],
  },
  {
    id: 'starting-hands', titleRu: 'Стартовые руки и коннекторы', titleEn: 'Starting hands and connectors',
    bodyRu: 'Сила руки до флопа зависит от позиции, числа игроков, предшествующих ставок и стека. Одномастные коннекторы вроде 7♥6♥ могут собрать флеш или стрит, но слабая пара с ними часто не готова к крупному банку. В полном составе ранние позиции обычно играют уже.',
    bodyEn: 'Preflop strength depends on position, players, prior bets and stack depth. Suited connectors such as 7♥6♥ can make a flush or straight, but a weak pair is rarely fit for a large pot. Early positions at a full table are usually tighter.',
    terms: [
      { ru: 'Коннектор', en: 'Connector', definitionRu: 'Две карты соседних достоинств, например 7-6.', definitionEn: 'Two adjacent ranks, such as 7-6.' },
      { ru: 'Одномастная рука', en: 'Suited hand', definitionRu: 'Обе карманные карты одной масти.', definitionEn: 'Both hole cards share a suit.' },
      { ru: 'Гэппер', en: 'Gapper', definitionRu: 'Карты с пропуском между достоинствами, например 8-6.', definitionEn: 'Cards separated by one or more ranks, such as 8-6.' },
    ],
  },
  {
    id: 'ranges', titleRu: 'Диапазоны вместо одной руки', titleEn: 'Ranges rather than one hand',
    bodyRu: 'Карты соперника скрыты. Вместо попытки угадать одну комбинацию составьте список правдоподобных рук по его позиции и действиям. Диапазон — модель: если предположение изменится, изменится и расчёт вероятности.',
    bodyEn: 'Villain’s cards are hidden. Rather than guessing one hand, list plausible hands from position and actions. A range is a model: change the assumption and the equity estimate changes.',
    terms: [
      { ru: 'Диапазон', en: 'Range', definitionRu: 'Набор рук, которые могут быть у игрока в данной ситуации.', definitionEn: 'The set of hands a player may hold in a situation.' },
      { ru: 'Доминирование', en: 'Domination', definitionRu: 'Ситуация, где похожая рука соперника имеет более сильный кикер, например AK против A9.', definitionEn: 'A similar hand has a stronger kicker, such as AK versus A9.' },
      { ru: 'Комбинации рук', en: 'Hand combinations', definitionRu: 'Конкретные сочетания мастей внутри типа руки; без видимых карт AA имеет C(4,2) = 6 вариантов.', definitionEn: 'Specific suit pairings within a hand type; without visible aces AA has C(4,2) = 6 combinations.' },
    ],
  },
  {
    id: 'board', titleRu: 'Структура доски', titleEn: 'Board texture',
    bodyRu: 'На сухой доске мало очевидных дро; на связанной доске много возможных стритов и флешей. Одна и та же топ-пара меняет ценность в зависимости от общих карт, числа соперников и силы их диапазонов.',
    bodyEn: 'A dry board has few obvious draws; a connected board has many possible straights and flushes. The same top pair changes value with the board, opponent count and their ranges.',
    terms: [
      { ru: 'Сухая доска', en: 'Dry board', definitionRu: 'Доска с малым числом очевидных сильных дро.', definitionEn: 'A board with few obvious strong draws.' },
      { ru: 'Связанная доска', en: 'Connected board', definitionRu: 'Общие карты близких достоинств, создающие стритовые возможности.', definitionEn: 'Board cards with nearby ranks that permit straight draws.' },
      { ru: 'Топ-пара', en: 'Top pair', definitionRu: 'Пара с самой высокой картой доски.', definitionEn: 'A pair using the highest board rank.' },
    ],
  },
  {
    id: 'outs', titleRu: 'Ауты и дро', titleEn: 'Outs and draws',
    bodyRu: 'Аут — неизвестная карта, способная дать вам нужную комбинацию. На флопе известно 5 карт и остаётся 47 неизвестных; на тёрне известно 6 и остаётся 46. Быстрая оценка на одну карту: ауты × 2. Например, 9 × 2 ≈ 18%, а точно на тёрне 9/46 ≈ 19,6%. Если с флопа гарантированно откроются обе карты без новой платы, используйте ауты × 4: 9 × 4 ≈ 36%, точно около 35%. Сбор комбинации не гарантирует победу.',
    bodyEn: 'An out is an unseen card that completes the target hand. Five cards are known on the flop, leaving 47 unseen; six are known on the turn, leaving 46. Quick one-card estimate: outs × 2. For example, 9 × 2 ≈ 18%, while the exact turn chance is 9/46 ≈ 19.6%. If both remaining cards are guaranteed from the flop at no extra cost, use outs × 4: 9 × 4 ≈ 36%, versus about 35% exactly. Making a hand does not guarantee victory.',
    terms: [
      { ru: 'Аут', en: 'Out', definitionRu: 'Карта, которая может улучшить вашу руку до нужной комбинации.', definitionEn: 'A card that may improve your hand to the target combination.' },
      { ru: 'Гатшот', en: 'Gutshot', definitionRu: 'Недостающая карта находится внутри стритовой последовательности; обычно четыре аута.', definitionEn: 'A missing rank inside a straight sequence; usually four outs.' },
      { ru: 'Двустороннее стрит-дро', en: 'Open-ended straight draw', definitionRu: 'Стрит можно достроить с двух концов; обычно восемь аутов.', definitionEn: 'A straight can complete at either end; usually eight outs.' },
      { ru: 'Грязный аут', en: 'Dirty out', definitionRu: 'Карта усиливает вашу руку, но может не дать победу.', definitionEn: 'A card that improves your hand but may not make it the winner.' },
    ],
  },
  {
    id: 'equity', titleRu: 'Эквити и число соперников', titleEn: 'Equity and opponent count',
    bodyRu: 'Эквити — ожидаемая доля банка на вскрытии против заданных рук или диапазонов; делёж банка учитывается дробной долей. Это не то же самое, что шанс попасть в дро. При дополнительных соперниках шанс получить нужную карту остаётся прежним, но готовая рука может проиграть чаще. Для нескольких диапазонов расчёт делается перебором или моделированием исходов.',
    bodyEn: 'Equity is your expected share of the showdown pot versus specified hands or ranges, with split pots counted fractionally. It differs from the chance to hit a draw. More opponents do not change the chance to receive a given card, but a made hand may lose more often. Multiple ranges are evaluated by enumeration or simulation.',
    terms: [
      { ru: 'Эквити', en: 'Equity', definitionRu: 'Ожидаемая доля банка с учётом побед и дележа.', definitionEn: 'Expected pot share including wins and ties.' },
      { ru: 'Делёж банка', en: 'Split pot', definitionRu: 'Поровну или по правилам банка делится между равными лучшими руками.', definitionEn: 'The pot is shared among tied best hands.' },
      { ru: 'Моделирование', en: 'Monte Carlo simulation', definitionRu: 'Многократная случайная раздача допустимых неизвестных карт для оценки эквити.', definitionEn: 'Repeated random dealing of legal unknown cards to estimate equity.' },
    ],
  },
  {
    id: 'pot-odds', titleRu: 'Шансы банка', titleEn: 'Pot odds',
    bodyRu: 'Быстрый способ: сравните текущий банк после ставки с ценой колла. Банк 150 и колл 50 дают 3:1 — нужно выигрывать один раз из четырёх, то есть 25%. Точная формула: 50/(150+50) = 25%. Если соперник ставит половину банка, порог колла 25%; если целый банк — 33,3%. На флопе один колл обычно покупает только следующую карту: ривер бесплатно не гарантирован.',
    bodyEn: 'Quick method: compare the current pot after the bet with the call cost. A pot of 150 and a call of 50 give 3:1 odds: one win in four, or 25%, is needed. Exact formula: 50/(150+50) = 25%. A half-pot bet needs 25% to call; a pot-sized bet needs 33.3%. On the flop, one call usually buys only the next card: a free river is not guaranteed.',
    terms: [
      { ru: 'Шансы банка', en: 'Pot odds', definitionRu: 'Сравнение цены колла с итоговым размером банка.', definitionEn: 'The price of a call compared with the final pot.' },
      { ru: 'Порог колла', en: 'Calling threshold', definitionRu: 'Минимальная ожидаемая доля банка: цена колла / банк после колла.', definitionEn: 'Minimum expected pot share: call cost / pot after calling.' },
      { ru: 'Предполагаемые шансы', en: 'Implied odds', definitionRu: 'Возможные дополнительные выигрыши на следующих улицах после попадания.', definitionEn: 'Possible additional future winnings after hitting.' },
    ],
  },
  {
    id: 'blockers', titleRu: 'Блокеры и комбинации', titleEn: 'Blockers and combinations',
    bodyRu: 'Ваша карта и карты доски уменьшают число конкретных рук, доступных сопернику. Если вы держите A♥, у соперника остаются три туза и только C(3,2) = 3 комбинации AA вместо шести. Блокер меняет относительную вероятность, но ничего не доказывает наверняка.',
    bodyEn: 'Your cards and the board remove specific holdings from villain’s possible hands. If you hold A♥, villain can use three aces and has only C(3,2) = 3 AA combinations rather than six. A blocker changes likelihood but proves nothing by itself.',
    terms: [
      { ru: 'Блокер', en: 'Blocker', definitionRu: 'Видимая вам карта, исключающая часть возможных рук соперника.', definitionEn: 'A visible card that removes some opponent hand combinations.' },
      { ru: 'Натсовая рука', en: 'Nuts', definitionRu: 'Максимально сильная возможная рука на данной доске.', definitionEn: 'The strongest possible hand on the current board.' },
    ],
  },
  {
    id: 'river', titleRu: 'Решения на ривере', titleEn: 'River decisions',
    bodyRu: 'После ривера аутов и будущих карт нет. Для колла сравнивайте порог шансов банка с долей рук соперника, которые вы обыгрываете, включая блефы. Если заданный диапазон состоит только из рук сильнее вашей, правильный колл не появится от того, что банк уже велик.',
    bodyEn: 'After the river there are no outs or future cards. For a call, compare the pot-odds threshold with the portion of villain’s range you beat, including bluffs. If the stated range contains only stronger hands, a large existing pot does not make calling profitable.',
    terms: [
      { ru: 'Блеф-кэтчер', en: 'Bluff catcher', definitionRu: 'Рука, которая обыгрывает блефы, но обычно проигрывает ставкам на ценность.', definitionEn: 'A hand that beats bluffs but usually loses to value bets.' },
      { ru: 'Ставка на ценность', en: 'Value bet', definitionRu: 'Ставка, которую могут оплатить более слабые руки.', definitionEn: 'A bet that weaker hands may call.' },
      { ru: 'Полярный диапазон', en: 'Polarized range', definitionRu: 'Диапазон из очень сильных рук и блефов с малой долей средних рук.', definitionEn: 'A range with strong hands and bluffs, and relatively few medium hands.' },
    ],
  },
  {
    id: 'advanced', titleRu: 'Пределы быстрого расчёта', titleEn: 'Limits of quick estimates',
    bodyRu: 'Правило «ауты × 2» для одной карты и «ауты × 4» для двух даёт грубую оценку. Оно не учитывает грязные ауты, изменение числа аутов на тёрне и новые ставки. Для оценки решения важны эквити против диапазона и то, сможете ли вы реализовать его до вскрытия.',
    bodyEn: 'The “outs × 2” one-card and “outs × 4” two-card rules give rough estimates. They do not account for dirty outs, changing turn outs or future bets. A decision also depends on range equity and whether you can realize it at showdown.',
    terms: [
      { ru: 'Реализация эквити', en: 'Equity realization', definitionRu: 'Доля рассчитанного эквити, которую реально удаётся получить при дальнейшей игре.', definitionEn: 'The portion of calculated equity actually captured through future play.' },
      { ru: 'Полублеф', en: 'Semi-bluff', definitionRu: 'Ставка или рейз с рукой, которая может усилиться, если соперник не сбросит.', definitionEn: 'A bet or raise with a hand that can improve if called.' },
      { ru: 'Обратные предполагаемые шансы', en: 'Reverse implied odds', definitionRu: 'Риск потерять дополнительные фишки, даже улучшив руку.', definitionEn: 'The risk of losing additional chips even after improving.' },
    ],
  },
];

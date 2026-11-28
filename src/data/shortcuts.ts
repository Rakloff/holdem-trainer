/** A concise alternative method for one authored scenario. */
export interface Shortcut {
  /** The quick method in ordinary language. */
  methodRu: string;
  methodEn: string;
  /** Numerical shortcut or decision rule with the scenario's values substituted. */
  formula?: string;
  /** Limits of the shortcut, including assumptions that could change the answer. */
  caveatRu: string;
  caveatEn: string;
}

/** Keyed by Scenario.id. Content is authored alongside the scenario set. */
export const shortcuts: Partial<Record<string, Shortcut>> = {
  'pf-01': {
    methodRu: 'Быстрая проверка позиции: после UTG ещё пять игроков. Слабый разномастный король часто попадёт под более сильного короля.',
    methodEn: 'Quick position check: five players act after UTG. A weak offsuit king is often dominated by a better king.',
    caveatRu: 'Процент против одной случайной руки не показывает, выгодно ли открываться против пяти игроков.',
    caveatEn: 'Equity against one random hand does not tell you whether opening into five players is profitable.',
  },
  'pf-02': {
    methodRu: 'На баттоне после вас только два блайнда. Одномастный коннектор удобно открывать в позиции со стеком 100 BB.',
    methodEn: 'Only two blinds remain after the button. A suited connector can be opened in position with a 100 BB stack.',
    caveatRu: 'Это правило выбора руки, а не гарантия выигрыша: одна пара у 76s часто слаба.',
    caveatEn: 'This is a hand selection rule, not a win guarantee: one pair with 76s is often weak.',
  },
  'pf-03': {
    methodRu: 'Сначала оцените диапазон открывающего: UTG за полным столом обычно играет узко. ATo часто проигрывает более сильным тузам.',
    methodEn: 'Start with the opener’s range: full-ring UTG is usually tight. ATo is often dominated by better aces.',
    caveatRu: 'Против необычно широкого открытия решение может измениться.',
    caveatEn: 'An unusually wide opening range can change the decision.',
  },
  'pf-04': {
    methodRu: 'Прикиньте шансы банка как отношение текущего банка к коллу: 4 : 1,5 ≈ 2,67 : 1. Для безубыточного колла нужна примерно одна победа из 3,67.',
    methodEn: 'Think of pot odds as current pot to call: 4 : 1.5 ≈ 2.67 : 1. A break-even call needs about one win in 3.67.',
    formula: '1 / (2.67 + 1) × 100 ≈ 27.3%',
    caveatRu: 'Это только прямой порог: вне позиции не всё эквити удастся реализовать.',
    caveatEn: 'This is only the direct threshold; out of position you may not realize all your equity.',
  },
  'pf-05': {
    methodRu: 'Сравните количество игроков позади: у UTG их восемь, у CO — три. Поэтому раннее открытие обычно представляет более сильный диапазон.',
    methodEn: 'Count players behind: eight after UTG, three after CO. An early open therefore usually represents a stronger range.',
    caveatRu: 'Отдельная рука героя не описывает весь диапазон открытия соперника.',
    caveatEn: 'One hero hand does not describe an opponent’s entire opening range.',
  },
  'pf-06': {
    methodRu: 'Без видимых тузов возможны шесть пар AA. Ваш туз оставляет сопернику три туза, из которых можно составить только три пары.',
    methodEn: 'With no visible aces there are six AA pairs. Your ace leaves villain three aces, which make only three pairs.',
    formula: 'C(4, 2) = 6 → C(3, 2) = 3',
    caveatRu: 'Блокер сокращает число комбинаций, но не исключает AA.',
    caveatEn: 'A blocker reduces combinations but does not rule out AA.',
  },
  'fl-01': {
    methodRu: 'У каждой масти 13 карт. Из них четыре червы уже видны: две у вас и две на столе.',
    methodEn: 'Each suit has 13 cards. Four hearts are visible: two in your hand and two on the board.',
    formula: '13 − 4 = 9 outs',
    caveatRu: 'Аут достраивает флеш, но не обязательно приносит победу.',
    caveatEn: 'An out completes a flush but does not necessarily win the hand.',
  },
  'fl-02': {
    methodRu: 'Восемь аутов на одну следующую карту: правило «ауты × 2» даёт быструю оценку около 16%.',
    methodEn: 'Eight outs with one card to come: the “outs × 2” rule gives a quick estimate of about 16%.',
    formula: '8 × 2 ≈ 16%; exact: 8 / 47 × 100 ≈ 17.0%',
    caveatRu: 'Здесь спрашивают только тёрн. Множитель 4 относится к двум будущим картам.',
    caveatEn: 'This asks about the turn only. The multiplier 4 refers to two future cards.',
  },
  'fl-03': {
    methodRu: 'Начните с девяти карт флеша и добавьте только шесть новых карт стрита. Две стритовые червы уже входят в флешевые ауты.',
    methodEn: 'Start with nine flush cards and add only six new straight cards. Two straight-making hearts already count as flush outs.',
    formula: '9 + (8 − 2) = 15 outs',
    caveatRu: 'Одну и ту же карту нельзя считать дважды. Здесь считаем сбор комбинации, не вероятность победы.',
    caveatEn: 'Do not count the same card twice. This counts made hands, not win probability.',
  },
  'fl-04': {
    methodRu: 'Колл 50 при текущем банке 150 даёт 3:1. Из четырёх равных частей итогового банка одну вносите вы: нужен выигрыш в одном случае из четырёх.',
    methodEn: 'Calling 50 into a current pot of 150 gives 3:1. You supply one of four equal parts of the final pot, so you need one win in four.',
    formula: '150 : 50 = 3 : 1 → 1 / (3 + 1) = 25%',
    caveatRu: 'Порог нельзя считать как 50 / 150: ваш колл тоже входит в итоговый банк.',
    caveatEn: 'Do not use 50 / 150: your call is part of the final pot.',
  },
  'fl-05': {
    methodRu: 'На флопе девять аутов и гарантированно две будущие карты: правило «ауты × 4» даёт около 36%.',
    methodEn: 'On the flop, nine outs and two guaranteed future cards: the “outs × 4” rule gives about 36%.',
    formula: '9 × 4 ≈ 36%; exact: 1 − (38 / 47 × 37 / 46) ≈ 35.0%',
    caveatRu: 'Это шанс собрать флеш, а не победить. ×4 неприменимо к обычному коллу, если за ривер придётся платить снова.',
    caveatEn: 'This is the chance to make a flush, not to win. ×4 does not justify a normal call if seeing the river may cost more.',
  },
  'fl-06': {
    methodRu: 'Колл 8 в текущий банк 24 означает итоговый банк 32: порог 25%. Затем проверьте диапазон: в нём есть более слабые Kx и дро.',
    methodEn: 'Calling 8 into a current pot of 24 makes a final pot of 32: threshold 25%. Then check the range for weaker Kx and draws.',
    formula: '8 / (24 + 8) = 25%',
    caveatRu: 'Сам порог не доказывает прибыльность колла; важна доля рук соперника, которые вы обыгрываете.',
    caveatEn: 'The threshold alone does not prove a profitable call; the share of villain hands you beat matters.',
  },
  'tu-01': {
    methodRu: 'На тёрне остаётся одна карта. Для девяти аутов правило «×2» даёт около 18%.',
    methodEn: 'Only one card remains on the turn. For nine outs, the “×2” rule gives about 18%.',
    formula: '9 × 2 ≈ 18%; exact: 9 / 46 × 100 ≈ 19.6%',
    caveatRu: 'Быстрая оценка приблизительна; собранный флеш не обязательно победит.',
    caveatEn: 'This is an approximation; making a flush does not guarantee a win.',
  },
  'tu-02': {
    methodRu: 'Четыре десятки на одну будущую карту: умножьте число аутов на 2.',
    methodEn: 'Four tens with one card to come: multiply the outs by 2.',
    formula: '4 × 2 ≈ 8%; exact: 4 / 46 × 100 ≈ 8.7%',
    caveatRu: 'В этом вопросе учитываем именно десятки, которые завершают стрит.',
    caveatEn: 'This question counts only tens that complete the straight.',
  },
  'tu-03': {
    methodRu: 'Четыре тройки и четыре восьмёрки дают восемь аутов. Быстрый шанс на одну карту — около 16%.',
    methodEn: 'Four threes and four eights give eight outs. The quick one-card estimate is about 16%.',
    formula: '8 × 2 ≈ 16%; exact: 8 / 46 × 100 ≈ 17.4%',
    caveatRu: 'Число соперников не меняет шанс выхода карты, но может снизить шанс победить готовым стритом.',
    caveatEn: 'Opponent count does not change the card hit chance but can reduce the chance to win with the made straight.',
  },
  'tu-04': {
    methodRu: 'Девять аутов на одну карту — примерно 18–20%. Ставка в половину банка требует 25% для колла: дро не хватает.',
    methodEn: 'Nine outs for one card are about 18–20%. A half-pot bet requires 25% to call: the draw falls short.',
    formula: '9 × 2 ≈ 18% < 25%; exact: 19.6% < 25%',
    caveatRu: 'Вывод верен при условии задачи: выигрывают только флешевые ауты и будущих выплат нет.',
    caveatEn: 'This conclusion uses the exercise assumption: only flush outs win and there is no future payoff.',
  },
  'tu-05': {
    methodRu: 'Считайте от обратного: из 44 оставшихся карт только два короля дают сопернику победу. Это около 4,5% проигрышей.',
    methodEn: 'Use the complement: among 44 remaining cards, only two kings make villain win. That is about 4.5% losses.',
    formula: '100% − 2 / 44 × 100 ≈ 95.5%',
    caveatRu: 'Знаменатель 44, потому что обе руки открыты. Правило «×2» здесь не заменяет точный подсчёт.',
    caveatEn: 'The denominator is 44 because both hands are known. The “×2” rule does not replace exact counting here.',
  },
  'tu-06': {
    methodRu: 'Ставка 60 в банк 30 требует 40% на колл. Даже две оставшиеся девятки дают лишь около 4% шанса собрать сет.',
    methodEn: 'A 60 bet into a 30 pot requires 40% to call. Even the two remaining nines give only about a 4% chance to make a set.',
    formula: '60 / (90 + 60) = 40%; 2 / 46 × 100 ≈ 4.3%',
    caveatRu: '4,3% — грубый ориентир, не точное эквити: сет девяток может проиграть сету соперника.',
    caveatEn: '4.3% is a rough guide, not exact equity: a set of nines can lose to a bigger set.',
  },
  'tu-07': {
    methodRu: 'Считайте опасные риверы: у каждой из пяти пар есть по два оставшихся ранга. Из 36 карт десять дают сопернику сет.',
    methodEn: 'Count dangerous rivers: each of five pocket pairs has two remaining cards of its rank. Ten of 36 cards make villain a set.',
    formula: '5 × 2 = 10; 1 − 10 / 36 ≈ 72.2%',
    caveatRu: 'Руки соперников известны: не умножайте независимые оценки против одного игрока.',
    caveatEn: 'Opponents’ hands are known: do not multiply separate heads-up estimates.',
  },
  'ri-01': {
    methodRu: 'На ривере известны все карты. Сравните лучшие пять: ваш флеш старше пары соперника, значит исход уже определён.',
    methodEn: 'All cards are known on the river. Compare the best five: your flush beats villain’s pair, so the outcome is fixed.',
    formula: '1 win / 1 known outcome = 100%',
    caveatRu: '100% относится только к указанной открытой руке соперника.',
    caveatEn: 'The 100% applies only against the stated revealed villain hand.',
  },
  'ri-02': {
    methodRu: 'На столе общий роял-флеш. Разделите банк поровну между тремя игроками: каждому достанется треть.',
    methodEn: 'The board is a shared royal flush. Split the pot evenly among three players: each gets one third.',
    formula: '90 / 3 = 30; 30 / 90 × 100 ≈ 33.3%',
    caveatRu: 'Делёж происходит со 100% вероятностью, но ваша доля банка — около 33,3%.',
    caveatEn: 'The split is certain, but your pot share is about 33.3%.',
  },
  'ri-03': {
    methodRu: 'Будущих карт уже нет: T соперника завершает стрит, а ваши 2 и 3 не улучшают общую руку.',
    methodEn: 'There are no future cards: villain’s T completes a straight, while your 2 and 3 do not improve the board hand.',
    formula: '0 wins / 1 known outcome = 0%',
    caveatRu: 'После ривера правило аутов «×2/×4» не применяется.',
    caveatEn: 'After the river, the “outs × 2/×4” rule does not apply.',
  },
  'ri-04': {
    methodRu: 'Банк 120 и колл 40 дают 3:1. Для безубыточного колла достаточно выигрывать один раз из четырёх.',
    methodEn: 'A pot of 120 and a call of 40 give 3:1 odds. A break-even call needs one win in four.',
    formula: '120 : 40 = 3 : 1 → 1 / 4 = 25%',
    caveatRu: 'Для решения о колле нужны руки соперника, которые вы обыгрываете; на ривере будущих карт нет.',
    caveatEn: 'A call decision needs villain hands you beat; there are no future cards on the river.',
  },
  'ri-05': {
    methodRu: 'Два туза видны, два остаются. Из двух карт можно составить ровно одну пару AA.',
    methodEn: 'Two aces are visible and two remain. Those two cards make exactly one AA pair.',
    formula: 'C(2, 2) = 1',
    caveatRu: 'Нельзя вычитать две видимые карты из шести комбинаций: каждая убирает несколько пар.',
    caveatEn: 'Do not subtract two visible cards from six combinations: each removes several pairs.',
  },
  'ri-06': {
    methodRu: 'Колл требует 25%, но вы не обыгрываете ни одну руку из заданного диапазона ставок: выигрышных исходов ноль.',
    methodEn: 'A call needs 25%, but you beat no hand in the stated betting range: there are zero winning outcomes.',
    formula: '40 / (120 + 40) = 25%; 0% < 25%',
    caveatRu: 'Если соперник добавит блефы, вывод может измениться.',
    caveatEn: 'Adding bluffs to villain’s range could change the conclusion.',
  },
};

// Scores read off the screens above the lanes (two games per player). Totals, the winner and each lane's best single
// game are worked out here, never typed in, so a corrected score fixes every place that shows it.

export interface Player {
  name: string;
  games: [number, number];
}

export interface Lane {
  id: string;
  lane: string;
  intro?: string;
  facts: string[];
  players: Player[];
}

export interface RankedPlayer extends Player {
  total: number;
  isWinner: boolean;
  bestGameIndex: number | null;
}

export const lanes: Lane[] = [
  {
    id: 'tor-1',
    lane: 'Tor 1',
    facts: [
      'Hawran wygrywa dwiema wyrównanymi grami: 90 i\u00a084.',
      'Najlepsza gra na torze: Sylwia, 106.',
      'Największy postęp: Szymon, z\u00a039 na 72 (+33).',
      'Powrót wieczoru: Łukasz, z\u00a067 na 90 (+23).',
    ],
    players: [
      { name: 'Sylwia', games: [106, 60] },
      { name: 'Hawran', games: [90, 84] },
      { name: 'Łukasz', games: [67, 90] },
      { name: 'Szymon', games: [39, 72] },
    ],
  },
  {
    id: 'tor-2',
    lane: 'Tor 2',
    intro: 'Panie i\u00a0panowie, na torze drugim: Pan Paweł, Łukasz „Złoty”, Orzech… i\u00a0prosto z\u00a0Kleczy Dolnej – Seba!',
    facts: [
      'Złoty prowadził po pierwszej grze (104:87), ale Pan Paweł odpowiedział 121\u00a0punktami.',
      'Najlepsza gra wieczoru: Pan Paweł, 121.',
      'Złoty medal za pierwszą grę zostaje przy kierowniku zespołu.',
    ],
    players: [
      { name: 'Seba z\u00a0Kleczy Dolnej', games: [72, 53] },
      { name: 'Łukasz „Złoty”', games: [104, 82] },
      { name: 'Pan Paweł', games: [87, 121] },
      { name: 'Orzech', games: [85, 32] },
    ],
  },
];

const totalOf = (player: Player) => player.games[0] + player.games[1];

/** Players by total, highest first; marks the winner and the lane's best single game. */
export function rankLane(lane: Lane): RankedPlayer[] {
  const bestGame = Math.max(...lane.players.flatMap((player) => player.games));
  const ranked = lane.players.toSorted((first, second) => totalOf(second) - totalOf(first));
  return ranked.map((player, place) => {
    const bestIndex = player.games.indexOf(bestGame);
    return { ...player, total: totalOf(player), isWinner: place === 0, bestGameIndex: bestIndex === -1 ? null : bestIndex };
  });
}

/** Whole-evening numbers for the counters. */
export function eveningTotals() {
  const players = lanes.flatMap((lane) => lane.players);
  const games = players.flatMap((player) => player.games);
  return {
    lanes: lanes.length,
    players: players.length,
    games: games.length,
    points: games.reduce((sum, score) => sum + score, 0),
    bestGame: Math.max(...games),
  };
}

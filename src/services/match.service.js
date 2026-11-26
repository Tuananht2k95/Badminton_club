import MatchRepository from "../repositories/match.repository.js";
import UserRepository from "../repositories/user.repository.js";
import { calcElo } from "../helper/helper.js";

class MatchService {
  static matchRepository = new MatchRepository();
  static userRepository = new UserRepository();

  async store(matches = []) {
    const idSet = new Set();
    matches.forEach((match) => {
      match.teamA.forEach((id) => idSet.add(id));
      match.teamB.forEach((id) => idSet.add(id));
    });
    const allUsers = await MatchService.userRepository.findManyIds([...idSet]);
    const eloMap = new Map(allUsers.map((user) => [user.id, user.elo]));
    matches.forEach(({ teamA, teamB, whoWin }) => {
      const eloTeamA = teamA.map((id) => eloMap.get(id));
      const eloTeamB = teamB.map((id) => eloMap.get(id));
      const [newEloTeamA, newEloTeamB] = calcElo(eloTeamA, eloTeamB, whoWin);
      for (let index = 0; index < eloTeamA.length; index++) {
        eloMap.set(teamA[index], newEloTeamA[index]);
      }
      for (let index = 0; index < eloTeamB.length; index++) {
        eloMap.set(teamB[index], newEloTeamB[index]);
      }
    });
    const updates = [...eloMap.entries()].map(([id, elo]) => ({
      id,
      elo,
    }));
    const bulkUpdateEloResult =
      await MatchService.userRepository.bulkUpdateElo(updates);
    const creatMatchResult =
      await MatchService.matchRepository.createMany(matches);

    return { bulkUpdateEloResult, creatMatchResult };
  }

  async reset() {
    const result = await MatchService.matchRepository.reset();

    return result;
  }
}

export default MatchService;

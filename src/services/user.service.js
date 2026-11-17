import UserRepository from "../repositories/user.repository.js";

class UserService {
  static userRepository = new UserRepository();

  async store(user) {
    const newUser = await UserService.userRepository.store(user);

    return newUser;
  }

  async resetElo() {
    const allUsers = await UserService.userRepository.findAll();
    const updates = [];
    allUsers.forEach((element) => {
      updates.push({
        id: element.id,
        elo: element.gender === 1 ? 1000 : 800,
      });
    });
    return await UserService.userRepository.bulkUpdateElo(updates);
  }

  async getAllName() {
    const allUsers = await UserService.userRepository.findAll();
    const data = new Map(allUsers.map((user) => [user.name, user.id]));
    const dataReturn = Object.fromEntries(data);

    return dataReturn;
  }
}

export default UserService;

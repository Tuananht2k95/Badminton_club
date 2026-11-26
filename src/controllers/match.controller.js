import MatchService from "../services/match.service.js";

class MatchController {
  static matchService = new MatchService();

  async store(req, res) {
    const result = await MatchController.matchService.store(req.body);

    return res.status(200).json(result);
  }

  async reset(req, res) {
    const result = await MatchController.matchService.reset();

    return res.status(200).json(result);
  }
}

export default MatchController;

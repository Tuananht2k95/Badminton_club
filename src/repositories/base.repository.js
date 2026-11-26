class BaseRepository {
  constructor(model) {
    this.setModel(model);
  }

  getModel() {
    return this.model;
  }

  setModel(model) {
    this.model = model;
  }

  store(data) {
    return this.getModel().create({
      ...data,
    });
  }

  createMany(data) {
    return this.getModel().insertMany(data, { ordered: false });
  }

  findManyIds(ids) {
    return this.getModel().find({
      _id: { $in: ids },
    });
  }

  findById(userId) {
    return this.getModel().findById(userId);
  }

  findAll() {
    return this.getModel().find({});
  }

  findOne(conditions) {
    return this.getModel().findOne(conditions);
  }

  findByIdAndUpdate(userId, data, authUserId = "") {
    const newData = { ...data, updateBy: authUserId };

    return this.getModel().findByIdAndUpdate(
      userId,
      { $set: newData },
      { new: true },
    );
  }

  findByIdAndDelete(userId) {
    return this.getModel().findByIdAndDelete(userId);
  }

  reset() {
    return this.getModel().deleteMany({});
  }

  index(
    conditions,
    pagination = {
      page: 1,
      limit: 10,
    },
  ) {
    return this.getModel()
      .find(conditions)
      .skip((pagination.page - 1) * pagination.limit)
      .limit(pagination.limit);
  }
}

export default BaseRepository;

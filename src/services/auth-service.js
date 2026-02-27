const { UserModel } = require('../models/user-model');

class AuthService {
  // Task: T006
  constructor(userModel = new UserModel()) {
    this.userModel = userModel;
  }

  // Task: T014
  login({ username, password }) {
    const user = this.userModel.verifyCredentials(username, password);

    if (!user) {
      return {
        ok: false,
        statusCode: 401,
        body: {
          error: 'invalid_credentials',
          message: 'Invalid username or password.'
        }
      };
    }

    const session = this.userModel.createSession(user);
    return {
      ok: true,
      statusCode: 200,
      body: {
        userId: user.userId,
        role: user.role,
        homePath: session.homePath
      }
    };
  }
}

module.exports = {
  AuthService
};

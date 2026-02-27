const { AuthService } = require('../services/auth-service');

class LoginController {
  // Task: T007
  constructor(service = new AuthService()) {
    this.service = service;
  }

  // Task: T015
  post(request = {}) {
    const body = request.body || {};
    return this.service.login({ username: body.username, password: body.password });
  }
}

module.exports = {
  LoginController
};

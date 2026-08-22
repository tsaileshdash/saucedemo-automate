export class ApiClient {
  constructor(request) {
    this.request = request;
  }

  async getUsers() {
    return this.request.get('https://dummyjson.com/users?limit=10');
  }
}

export default ApiClient;

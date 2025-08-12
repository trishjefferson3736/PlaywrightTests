class APIUtils
{
    constructor(apiContext,loginPayLoad)
    {
        this.apiContext = apiContext;
        this.loginPayLoad = this.loginPayLoad;
    }
    async getToken()
    {
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login/",
        {
            data:this.loginPayLoad

        } )//200,201
        //expect(loginResponse.ok()).toBeTruthy();
        //parse the json
        const loginResponseJson = await loginResponse.json();
  
        //get the token
        const token = loginResponseJson.token;
        console.log(token);
        return token;
    }
    //create an order for the test and call this method to get the order
    async createOrder(orderPayLoad)
    {
        let response = {};
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
          data : orderPayLoad,
          headers:{
                    'Authorization' :response.token,
                    'Content-Type'  :'application/json'
                  },
        })
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        const orderId = orderResponseJson.orders[0];
        response.orderId = orderId;
        return response; //holds orderId and token
    }

}
//make class visible to all other classes in project
module.exports = {APIUtils};
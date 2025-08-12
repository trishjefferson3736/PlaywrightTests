const {LoginPage} = require('./loginPage');
const {DashboardPage} = require('./dashboardPage');
const {OrdersReviewPage} = require('./ordersReviewPage');
const {CartPage} = require('./cartPage');
const {OrdersHistoryPage} = require('./OrdersHistoryPage');

class POManager
{

constructor(page)  //initializing all the pages used in the tests in a single class
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.OrdersReviewPage = new OrdersReviewPage(this.page);
    this.OrdersHistoryPage = new OrdersHistoryPage(this.page);
    this.cartPage = new CartPage (this.page);
    
}



getLoginPage()
{
    return this.loginPage;
   
}

getDashboardPage()
{
    return this.dashboardPage;//
}

getOrdersReviewPage()
{
    return this.OrdersReviewPage;
}

getCartPage()
{
    return this.cartPage;
}

getOrdersHistoryPage()
{
    return this.OrdersHistoryPage;
}

}
module.exports = {POManager};
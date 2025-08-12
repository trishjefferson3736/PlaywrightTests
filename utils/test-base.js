const base = require('@playwright/test');
//make class visible to all other classes in project
exports.customtest = base.test.extend(
    {
    testDataForOrder :    {
        username : "trish_jefferson@verizon.net",
        password : "Dyk4Hdr$WxATb9H7g9KZ",
        productName:"ADIDAS ORIGINAL"
        
        }
    
    }
    
    )
Feature: Ecommerce validations
Scenario: Placing the order
Given a login to Ecommerce application with "trish_jefferson@verizon.net" and "Dyk4Hdr$WxATb9H7g9KZ"
When Add "ZARA COAT 3" to Cart
Then Verify "ZARA COAT 3" is displayed in the cart
When Enter valid details and place the order
Then Verify order is present in history

Feature: Prodcuts Add to cart test

Background:
Given User navigated to the application

@addToCart
Scenario Outline: Add to cart
And User enter the username as "<username>"
And User enter the password as "<password>"
When User click on the login button
And user add the "<item>" to the cart
Then the cart badge should get updated

Examples:

|username | password | item |
|standard_user|secret_sauce|Sauce Labs Backpack|
|standard_user|secret_sauce|Sauce Labs Bike Light|





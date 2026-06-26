@inventory
Feature: Inventory Page Functionality

   
  Background:
    Given User navigated to the application
    And User enter the username as "standard_user"
    And User enter the password as "secret_sauce"
    When User click on the login button

  # ─── Page Display ───────────────────────────────────────────────

  @smoke
  Scenario: Verify inventory page is displayed after login
    Then the inventory page should be displayed

# ─── Navigation ─────────────────────────────────────────────────

  @navigation

  Scenario: Verify user can navigate to cart page
    When User clicks on the shopping cart icon
    Then the user should be navigated to the cart page

  @navigation
  Scenario: Verify burger menu opens and closes
    When User clicks on the burger menu button
    Then the burger menu should be displayed
    When User clicks on the close button
    Then the burger menu should be closed

  @navigation,@test1
  Scenario: Verify user can logout from inventory page
    When User clicks on the burger menu button
    And User clicks on the logout link
    Then the user should be navigated to the login page

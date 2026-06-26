Feature: User Authentication tests

  Background:
    Given User navigated to the application

  @smoke @reg @onlythis
  Scenario: Login should be success
    And User enter the username as "standard_user"
    And User enter the password as "secret_sauce"
    When User click on the login button
    Then Login should be success

  @smoke @reg
  Scenario: Login should not be success
    Given User enter the username as "koushik"
    Given User enter the password as "Passkoushik"
    When User click on the login button
    But Login should fail

  
  Scenario: Verify username required validation
    When User click on the login button
    Then the usernameRequired error message should be displayed

  
  Scenario: Verify username required validation when only password is entered
    Given the user enters a valid password
    When User click on the login button
    Then the usernameRequired error message should be displayed

  
  Scenario: Verify password required validation when only username is entered
    Given the user enters a valid username
    When User click on the login button
    Then the passwordRequired error message should be displayed

  
  Scenario: Verify error message for invalid username and password
    Given the user enters an invalid username
    Given the user enters an invalid password
    When User click on the login button
    Then the usernamePasswordMismatch error message should be displayed

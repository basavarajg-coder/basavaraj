@allure.epic.Authentication
@allure.feature.Login
Feature: Login Functionality
  As a user
  I want to login to the application
  So that I can access DaVinci Commerce products after authentication

  Background:
    Given I navigate to the login page

  @allure.severity.critical
  @allure.owner.QA_Team
  @smoke @critical @sequential @login @sanity
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be on the DaVinci Commerce platform home page
    And I should see all three DaVinci Commerce products on the page
    And I should see the profile dropdown

  @allure.severity.normal
  @negative @validation @sequential @login @sanity
  Scenario: Sign in button disabled when email is empty
    Given I am on the login page
    When I enter valid password
    Then the Sign In button should be disabled

  @allure.severity.normal
  @negative @validation @sequential @login @sanity
  Scenario: Sign in button disabled when password is empty
    Given I am on the login page
    When I enter valid email
    Then the Sign In button should be disabled

  @allure.severity.normal
  @negative @sequential @login @validation @sanity
  Scenario: Login fails with invalid email
    Given I am on the login page
    When I enter email "invalid@example.com"
    And I enter password "WrongPassword123"
    And I click the Sign In button expecting an error
    Then I should see the error message "The credentials entered are invalid"
    And I should remain on the login page

  @allure.severity.normal
  @negative @sequential @login @validation @sanity
  Scenario: Login fails with invalid password
    Given I am on the login page
    When I enter valid email
    And I enter password "WrongPassword123"
    And I click the Sign In button expecting an error
    Then I should see the error message "The credentials entered are invalid"
    And I should remain on the login page

  @allure.severity.critical
  @smoke @sequential @login @logout @sanity
  Scenario: Logout after successful login
    Given I am on the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be on the DaVinci Commerce platform home page
    And I should see all three DaVinci Commerce products on the page
    And I should see the profile dropdown
    When I open the profile menu and log out
    Then I should be on the login page

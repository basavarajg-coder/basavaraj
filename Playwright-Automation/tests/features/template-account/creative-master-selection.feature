Feature: Creative Master Selection
  As a user
  I want to interact with Creative Master section
  So that I can select creative masters for advertisements

  Background:
    Given I navigate to the login page
    When I enter valid email
    And I enter valid password
    And I click the Sign In button
    Then I should be redirected to the dashboard
    Given I am on the dashboard
    When I navigate to Template Account
    And I navigate to Ads page
    And I click Create new Ad button

  @sequential @login @creative-master
  Scenario: Display Creative Master section
    Then Creative Master section should be visible

  @sequential @login @creative-master
  Scenario: Search for Creative Masters
    When I search for Creative Master with term "test"
    Then search input should be functional

  @sequential @login @creative-master @critical
  Scenario: Click Select Master button
    When I click Select Master button
    Then button click should be successful


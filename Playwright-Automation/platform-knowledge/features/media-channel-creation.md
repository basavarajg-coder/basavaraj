# Media Channel Creation - Platform Knowledge

## Campaign Activation Default Behavior

### Tag Generation Default Selection

**CRITICAL:** Tag Generation is selected by default for campaign activation and cannot be deselected.

**Behavior:**
- When the Media Channel Creation form loads, "Tag Generation" checkbox/radio is automatically selected
- Users cannot deselect Tag Generation - it remains selected at all times
- This means users can create media channels without explicitly selecting a campaign activation option
- Creative Generation can be selected in addition to Tag Generation (for non-integrated channels), but Tag Generation cannot be unchecked

**Implementation Notes:**
- Tag Generation checkbox/radio is always checked/selected by default
- Attempting to uncheck Tag Generation will not work - it remains selected
- This is true for both Non-Integrated (checkboxes) and Integrated (radio buttons) channels
- For Integrated channels, Tag Generation radio button is selected by default and cannot be changed

**Test Implications:**
- Scenario testing "no campaign activation selection" should verify Tag Generation is selected by default
- Media channels can be created successfully with default Tag Generation selection
- No error message appears when saving with only Tag Generation selected (default state)

## Error Messages

### Error Message Structure
- Uses redux-toastr structure
- Container: `div.toastr.animated.rrt-error`
- Title: `div.rrt-title` with text "Error"
- Description: `div.rrt-text` with error message text
- Error messages disappear within 3 seconds

### Error Messages:
- "Error Please enter a Media Channel name." - When media channel name field is empty
- "Error Please select what should happen on campaign activation." - This error will NOT appear if Tag Generation is selected by default (which it always is)

## Success Messages

### Success Message Structure
- Uses redux-toastr structure
- Container: `div.toastr.animated.rrt-success`
- Title: `div.rrt-title` with text "Success"
- Description: `div.rrt-text` with text "Media Channel created successfully"
- Success messages disappear within 5 seconds

## Form Behavior

### Campaign Activation Options

**Non-Integrated Channels:**
- Type: Checkboxes
- Options: "Creative Generation", "Tag Generation"
- Default: Tag Generation is checked and cannot be unchecked
- Can select both options simultaneously

**Integrated Channels (after TTD verification):**
- Type: Radio buttons
- Options: "Creative Generation", "Tag Generation"
- Default: Tag Generation is selected and cannot be deselected
- Can only select one option (but Tag Generation is always selected)


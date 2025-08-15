



1. DOM Manipulation**
Initially struggled with dynamically creating and updating post elements. The main challenge was ensuring the HTML structure remained consistent and properly styled.

Solution: Used template literals and innerHTML to create post elements, which made the code more readable and maintainable.

2. State Management
Managing the editing state and keeping track of which post was being edited proved tricky at first.

Solution: Implemented global state variables (`isEditing`, `editingPostId`) to track the current application state.

3. LocalStorage Integration**
Had some initial issues with data persistence and handling cases where localStorage might be empty.

Solution*: Added proper checks for existing data and used JSON stringify/parse for data conversion.

4. Form Validation**
Ensuring proper validation without being too restrictive was a balance to strike.

Solution*: Kept validation simple but effective - just checking for required fields to maintain good user experience.

### What I Learned

DOM Manipulation: Gained solid understanding of creating, modifying, and removing DOM elements
Event Handling: Learned to work with form submissions, button clicks, and input events
LocalStorage: Understood how to persist data in the browser for a better user experience




*This project was created as part of a Skills-Based Assessment (SBA) focusing on DOM manipulation, event handling, and client-side data persistence.*

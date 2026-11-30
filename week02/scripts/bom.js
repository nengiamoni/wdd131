
// Select the HTML elements
const input = document.querySelector('#favchap');
const button = document.querySelector('button');
const list = document.querySelector('#list');

// Get the saved chapters or start with an empty array
let chaptersArray = getChapterList() || [];

// Display the saved chapters when the page loads
chaptersArray.forEach(chapter => {
    displayList(chapter);
});

// Listen for clicks on the Add Chapter button
button.addEventListener('click', () => {

    // Check that the input is not empty
    if (input.value.trim() !== '') {

        // Get the chapter entered by the user
        const chapter = input.value.trim();

        // Display the new chapter
        displayList(chapter);

        // Add the chapter to the array
        chaptersArray.push(chapter);

        // Save the updated array in localStorage
        setChapterList();

        // Clear the input field
        input.value = '';

        // Return focus to the input field
        input.focus();
    } else {
        input.focus();
    }
});

// Function to display a chapter in the list
function displayList(item) {

    // Create a list item
    const li = document.createElement('li');

    // Create a delete button
    const deleteButton = document.createElement('button');

    // Add the chapter name
    li.textContent = item;

    // Add the delete symbol
    deleteButton.textContent = '❌';

    // Add a CSS class to the delete button
    deleteButton.classList.add('delete');

    // Add an accessible label
    deleteButton.setAttribute('aria-label', 'Remove ' + item);

    // Add the delete button to the list item
    li.append(deleteButton);

    // Add the list item to the page
    list.append(li);

    // Listen for clicks on the delete button
    deleteButton.addEventListener('click', () => {

        // Remove the chapter from the displayed list
        list.removeChild(li);

        // Remove the chapter from the array and localStorage
        deleteChapter(li.textContent);

        // Return focus to the input field
        input.focus();
    });
}

// Function to save chapters in localStorage
function setChapterList() {
    localStorage.setItem(
        'myFavBOMList',
        JSON.stringify(chaptersArray)
    );
}

// Function to retrieve chapters from localStorage
function getChapterList() {
    return JSON.parse(localStorage.getItem('myFavBOMList'));
}

// Function to delete a chapter
function deleteChapter(chapter) {

    // Remove the ❌ symbol from the chapter text
    chapter = chapter.slice(0, chapter.length - 1);

    // Create a new array without the deleted chapter
    chaptersArray = chaptersArray.filter(item => item !== chapter);

    // Update localStorage
    setChapterList();
}

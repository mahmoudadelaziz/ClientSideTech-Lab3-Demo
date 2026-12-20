function question1() {
    var text = prompt("Enter a string:");
    var char = prompt("Enter the character to count:");
    var caseSensitive = confirm("Maintain Case sensitivity?");

    if (!caseSensitive) {
        text = text.toLowerCase();
        char = char.toLowerCase();
    }

    // Loop over the string 
    // and count how many times the character appears
    var count = 0;
    for (var i = 0; i < text.length; i++) {
        if (text[i] === char) {
            count++;
        }
    }

    alert(`The character "${char}" appears ${count} times in the string.`);
}


function question2() {
    var text = prompt("Enter a string:");
    var caseSensitive = confirm("Maintain Case sensitivity?");

    if (!caseSensitive) {
        text = text.toLowerCase();
    }

    // Build the reversed string and compare it with the original
    var reversedArray = text.split('').reverse();
    var reversedString = reversedArray.join('');

    if (text === reversedString) {
        alert("The string is a palindrome.");
    } else {
        alert("The string is not a palindrome.");
    }
}


function getLargestWord(str) {
    // Takes a string 
    // and returns the longest word (first one if there is a tie)

    // keep an array of the words in the string
    var words = str.split(" ");
    var longest = ""; // to keep track of the longest word
    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i]; // update the longest word
        }
    }
    return longest;
}

function question3() {
    // Invokes the getLargestWord function and alerts the result
    var text = prompt("Enter a string:");
    alert(`The largest word is: ${getLargestWord(text)}`);
}





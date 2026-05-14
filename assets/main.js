function runPalindromeCheck() {
    //  Get input and change into an array 
    var inputVal = document.getElementById('userInput').value;
    var arr = inputVal.split(/[ ,]+/).filter(Boolean);
    var displayArea = document.getElementById('displayArea');
    
    // Clear previous results
    displayArea.innerHTML = "";

    // --- logic---
    for (var arryloop = 0; arryloop < arr.length; arryloop++) {
        var array2 = arr[arryloop];
        var ispalindrome = true;

        for (var palindromeloop = 0; palindromeloop < array2.length / 2; palindromeloop++) {
            if (array2[palindromeloop] !== array2[array2.length - 1 - palindromeloop]) {
                ispalindrome = false;
                break;
            }
        }

        // ui display portion
        var resultDiv = document.createElement('div');
        resultDiv.className = 'result-item ' + (ispalindrome ? 'success' : 'fail');
        
        if (ispalindrome == true) {
            resultDiv.innerText = "Hurray! " + array2 + " is a palindrome";
        } else {
            resultDiv.innerText = "oops " + array2 + " is not palindrome";
        }
        
        displayArea.appendChild(resultDiv);
    }
}
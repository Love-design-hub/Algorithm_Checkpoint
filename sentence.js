function analyzeSentence() {
    let sentence = document.getElementById("sentenceinput").value;

    if (!sentence) {
        alert("please type a sentence first");
        return;
    }

    let length = 0;
    let words = 1;
    let vowels =0;
    
    for (let i = 0; i < sentence.length; i++) {
       let char = sentence[i];

       length++;

       if (char === " ") words++;

       if ("aeiouAEIOU".includes(char)) vowels++;

       if (char === ".") break;
        
      
    }

    // Display results in the page
    document.getElementById("results").innerHTML =
       "Sentence length: " + length  + "<br>" +
       "Number of words: " + words +  "<br>" +
       "Number of vowels: " + vowels;

}
function countVowels(text) {
  return typeof text === "string" 
    ? (() => {

        text = text.toLowerCase();
        let count = 0;

        for (let i = 0; i < text.length; i++) {
          count += (
            text[i] === "a" ||
            text[i] === "e" ||
            text[i] === "i" ||
            text[i] === "o" ||
            text[i] === "u"
          ) ? 1 : 0;
        }

        return count;
      })()
    : 0;
}


console.log(countVowels("compassion"));
console.log(countVowels("Education"));
console.log(countVowels("03945"));

/** Textual markov chain generator */

class MarkovMachine {

  /** build markov machine; read in text.*/

  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter(c => c !== "");
    this.makeChains();
  }

  makeChains() {
    this.chains = {};

    for (let i = 0; i < this.words.length; i++) {

      let currentWord = this.words[i];
      let nextWord = this.words[i + 1];

      if (!(currentWord in this.chains)) {
        this.chains[currentWord] = [];
      }

      if (nextWord !== undefined) {
        this.chains[currentWord].push(nextWord);
      } else {
        this.chains[currentWord].push(null);
      }
    }
  }


  /** return random text from chains */

  *makeText(numWords = 100) {

    let randomIndex = Math.floor(Math.random() * this.words.length);

    let currentWord = this.words[randomIndex];

    let count = 0;

    while (currentWord !== null && count < numWords) {

      yield currentWord;

      let possibleWords = this.chains[currentWord];

      let nextRandomIndex = Math.floor(
        Math.random() * possibleWords.length
      );

      currentWord = possibleWords[nextRandomIndex];

      count++;
    }
  }
}

let mm = new MarkovMachine("the cat in the hat");

let generated = [...mm.makeText(10)];

console.log(generated.join(" "));
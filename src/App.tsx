import { Header } from "./components/Header";
import './global.css';
import styles from './app.module.css';
import { Tip } from "./components/Tip";
import { Letter } from "./components/Letter";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { LettersUsed, type LettersUsedProps } from "./components/LettersUsed";
import { WORDS, type Challenge } from "./utils/words"
import { useEffect, useState } from "react";

export function App() {
  const [score, setScore] = useState(0)
  const [letter, setLetter] = useState("")
  const [attempts, setAttempts] = useState(0)
  const [lettersUsed, setLettersUsed] = useState<LettersUsedProps[]>([]) // letras usadas
  const [challenge, setChallenge] = useState<Challenge | null>(null)

  function startGame() {
    const index = Math.floor(Math.random() * WORDS.length);
    const randomWord = WORDS[index];
    setChallenge(randomWord);
    setScore(0);
    setAttempts(0);
    setLetter("");
    setLettersUsed([]);
  }
  function handleRestart() {
    if (confirm('Reiniciar o jogo?')) {
      startGame();
    }
  }
  function endGame(message: string) {
    alert(message);
    startGame();
  }
  function handleConfirm() {
    if (!challenge) {
      return alert('Desafio não encontrado')
    }
    if (!letter.trim()) {
      setLetter("");
      return alert('Por favor, insira uma letra')
    }
    const value = letter.toUpperCase();
    const exists = lettersUsed.find(
      (used) => used.value.toUpperCase() === value
    )
    if (exists) {
      setLetter("");
      return alert('Você já tentou a letra: ' + value)
    }
    const hits = challenge.word.split('').filter((char) => char === value).length;
    const correct = hits > 0;
    const currentScore = score + hits;


    setLettersUsed((prevState) => [...prevState, { value, correct }])
    setAttempts((prevState) => prevState + 1);

    setScore(currentScore);
    setLetter("");
  }

  useEffect(() => {
    startGame();
  }, [])

  useEffect(() => {
    if (!challenge) {
      return;
    }
    setTimeout(() => {
      const wordLetters = challenge.word.split('');
      const correctLetters = lettersUsed.filter((letter) => letter.correct).map((letter) => letter.value.toUpperCase());
      const hasWon = wordLetters.every((letter) => correctLetters.includes(letter.toUpperCase()));
      if (hasWon) {
        endGame('Parabéns, você ganhou! A palavra era: ' + challenge.word);
        startGame();
      } else if (attempts >= challenge.word.length + 5) {
        endGame('Que pena, você perdeu! A palavra era: ' + challenge.word);
        startGame();
      }
    }, 500)
  }, [score, lettersUsed.length])
  if (!challenge) {
    return;
  }
  return (
    <div className={styles.container}>
      <main>
        <Header current={attempts} max={challenge.word.length + 5} onRestart={handleRestart} />
        <Tip tip={challenge.tip} />
        <div className={styles.word}>
          {
            challenge.word.split("").map((letter, index) => {
              const letterUsed = lettersUsed.find(
                (used) => used.value.toUpperCase() === letter.toUpperCase()
              )
              return (<Letter key={index} value={letterUsed?.value} color={letterUsed?.correct ? 'correct' : 'default'} />)
            })
          }
        </div>

        <h4>Palpite</h4>
        <div className={styles.guess}>
          <Input autoFocus maxLength={1} placeholder="?" onChange={(e) => setLetter(e.target.value)} value={letter} />
          <Button title="Confirmar" onClick={handleConfirm} />
        </div>

        <LettersUsed data={lettersUsed} />
      </main>
    </div>
  )
}

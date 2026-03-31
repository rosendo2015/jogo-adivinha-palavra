import styles from './stiles.module.css';
type PropsLetter = {
    value?: string
    size?: 'default' | 'small'
    color?: 'default' | 'default' | 'correct' | 'wrong'
}
export function Letter({ value = "", size = "default", color = "default" }: PropsLetter) {
    return (
        <div className={`
            ${styles.letter}
            ${size === "small" && styles.letterSmall}
            ${color === "correct" && styles.letterCorrect}
            ${color === "wrong" && styles.letterWrong}
            `}>
            <span>{value}</span>
        </div>
    );
}
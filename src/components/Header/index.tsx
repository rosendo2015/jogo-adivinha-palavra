import Logo from '../../assets/logo.png';
import Restart from "../../assets/restart.svg";
import styles from './styles.module.css';

type HeaderProps = {
    current: number
    max: number
    onRestart: () => void
}

export function Header({ current, max, onRestart }: HeaderProps) {
    return (
        <div className={styles.container}>
            <img src={Logo} alt="Logo" />

            <header>
                <span>
                    <strong> {current}</strong> de {max} tentativas
                </span>
                <button type="button" onClick={onRestart}>
                    <img src={Restart} alt="icone de reiniciar" />
                </button>
            </header>
        </div>

    );
}
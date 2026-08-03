import Link from 'next/link';
import styles from "./notfound.module.css";

export default function MinhaPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.titulo}>
                Error 404 - NOT FOUND
            </h1>
            <Link href={"/"} className = {styles.botaoHome}>
                Home
            </Link>
        </div>
    );
}

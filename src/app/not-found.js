import styles from "./notfound.module.css";
import Image from "next/image";

export default function MinhaPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.titulo}>
                NOT FOUND
            </h1>
            <Image
                src={"/images/gato.png"}
                alt={"Imagem de um gato"}
                width={800}
                height={600}
                loading="eager"
                style={{
        width: '100%',
        height: 'auto'
    }}
            />
        </div>
    );
}

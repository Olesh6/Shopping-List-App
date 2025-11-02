import styles from "../styles/Navbar.module.css"

export default function Navbar (){
    return (
        <div className={styles["navbar"]}>
            <button className={styles["signIn-button"]}>
                Sign In
            </button>
            <button className={styles["signIn-button"]}>
                Log In
            </button>
        </div>
    )
}
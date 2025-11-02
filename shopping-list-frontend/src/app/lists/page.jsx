"use client"


import Link from "next/link";
import { useAuth } from "../../context/AuthContext.jsx";
import styles from "../../styles/allListsPage.module.css";
import {allLists} from "../../data/allLists.js";

export default function ListsPage() {
    const {user} = useAuth();
    
    if(!user) return <p>Please login first</p>
    const currentUserId = user.id;

    // server call through useEffect()
    const ownedLists = allLists.filter(list => list.ownerId === currentUserId);

    const memberLists = allLists.filter(list => list.membersId.some(member => 
        member.id ===currentUserId) && list.ownerId !== currentUserId);
        
    return (
        <div className={styles["lists-screen"]}>
            <h1 className={styles["h1"]}>My Shopping Lists</h1>
            
            <section className={styles["section"]}>
                <h2 className={styles["h2"]}>Lists I own:</h2>
                
                {ownedLists.map((list) => { 
                    return (
                    <Link key={list.id} href={`/lists/${list.id}`} className={styles["list-card"]}> 

                        <p className={styles["list-name"]}>{list.name}</p>
                        <p className={styles["list-items"]}>{list.items.length} items</p>
                    </Link>
                )})}
            </section>

            <section className={styles["section"]}>
                <h2 className={styles["h2"]}>Lists I'm member of:</h2>
                {memberLists.map((list) => { 
                    return (
                    <Link key={list.id} href={`/lists/${list.id}`} className={styles["list-card"]}> 

                        <p className={styles["list-name"]}>{list.name}</p>
                        <p className={styles["list-items"]}>{list.items.length} items</p>
                    </Link>
                )})}
            </section>
            
        </div>
    )
}
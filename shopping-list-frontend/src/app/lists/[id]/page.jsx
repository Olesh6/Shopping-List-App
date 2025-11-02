"use client";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "../../../styles/listDetail.module.css";
import {allLists, updateMainList, updateListMembers, updateListMetadata} from "../../../data/allLists.js";
import { useAuth } from "../../../context/AuthContext.jsx";
import { useRouter } from "next/navigation";

export default function ListDetailPage() {
    const {id} = useParams();
    const {user} = useAuth();
    const router = useRouter();
    const [list, setList] = useState(null);
    const [items, setItems] = useState([]);

    // server call through useEffect() to get List by Id
    useEffect(() => {
        const foundList = allLists.find((l) => l.id === parseInt(id));
        if (foundList) {
            setList(foundList);
            setItems(foundList.items);
        }
    }, [id]);

    if (!list) return <p>Shopping list not found</p>;
    const isOwner = user.id === list.ownerId;


    function toggleItem (index) {
        const newItems = [...items];
        newItems[index].archived = !newItems[index].archived;
        
        setItems(newItems);
        updateMainList(list.id, newItems);
    }

    function addItem () {
        const name = prompt("Item name:");
        const quantity = prompt("Quantity:");
        if (name) {
            const newItems = [...items, { name, quantity, archived: false }];
            setItems(newItems);
            updateMainList(list.id, newItems);// by list id and
        }
    }

    function removeItem(index) {
        if (confirm("Remove this item?")) {
            const newItems = items.filter((_, i) => i !== index);
            setItems(newItems);
            updateMainList(list.id, newItems);
            
        }
    }

    function addMember(){
        const name = prompt("Enter the name of the user you want to add to your list as a member: ")
        if(!name) return;

        const newMember = {id: crypto.randomUUID(), name: name};
        const newMembers = [...list.membersId, newMember];
        const updatedList = {...list, membersId: newMembers};
        setList(updatedList);
        updateListMembers(list.id, newMembers);

    }

    function removeMember(memberId) {
        if (memberId === list.ownerId) {
            alert("You cannot remove the owner!");
            return;
        }
        if (confirm("Remove this member?")) {
            const newMembers = list.membersId.filter(m => m.id !== memberId);
            const updatedList = { ...list, membersId: newMembers };
            setList(updatedList);
            updateListMembers(list.id, newMembers);
        }
    }
    
    function renameList() {
        const newName = prompt("Enter new list name:", list.name);    
        
        const updatedList = { ...list, name: newName };    
        setList(updatedList); 
            
        updateListMetadata(list.id, newName); 
    }


    function leaveList() {
        if (list.ownerId === user.id) {
            alert("As the owner, you cannot leave the list. You must delete the list instead.");
            return;
        }
        if (confirm("Are you sure you want to leave this list?")) {
            const newMembers = list.membersId.filter(member => member.id !== user.id);
            const updatedList = { ...list, membersId: newMembers };  
            updateListMembers(list.id, newMembers); 
            setList(null);
            router.push("/lists");
        }
    }



    return (
        <div className={styles['container']}>
        <div className={styles['headerGroup']}> 
            <h1 className={styles["h1"]}>{list.name}</h1>
            {isOwner&& (<button 
                className={styles['renameBtn']} 
                onClick={renameList}
                title="Rename list"
            >✏️</button>)}
        </div>    

        <div className={styles['meta']}>
            {!isOwner && (
                <button className={styles['leaveBtn']} onClick={leaveList}
                >Leave List
                </button>
            )}
            <p>
            <strong>Owner: </strong> {(list.membersId.find(member => member.id === list.ownerId)).name} 
            </p>
            <p>
                <strong>Members: </strong> 
            </p>
            <ul className={styles["membersList"]}>
                {list.membersId.map(member => (
                    <li key={member.id} className={styles["memberItem"]}>
                        {member.name}
                        {isOwner && member.id !== list.ownerId && (
                            <button className={styles["removeMemberBtn"]}
                                onClick={() => removeMember(member.id)}>Remove </button>
                        )}
                    </li>
                ))}
            </ul>
            <button className={styles["addMemberBtn"]} onClick={addMember}>
                + Add Member
            </button>
        </div>

        <h2 className={styles["h2"]}>Items</h2>
        <ul className={styles['itemsList']}>
            {items.map((item, index) => (
                <li
                    key={index}
                    className={`${styles['item']} ${item.archived ? styles['archived'] : "" }`}
                >
                    <span>
                        {item.name} ({item.quantity})
                    </span>

                    <div className={styles['buttons']}>
                            
                        <button onClick={() => toggleItem(index)}>
                            {item.archived ? "Unmark" : "Done"}
                        </button>
                        <button onClick={() => removeItem(index)}>Remove</button>
                    </div>
                </li>
            ))}
        </ul>

        <button className={styles['addButton']} onClick={addItem}>
            + Add Item
        </button>
        </div>
    );


}
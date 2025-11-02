

export let allLists = [{
        id: 1,
        name: "Weekend Groceries",
        ownerId: 1,
        membersId: [{id:1, name:"Peter"},{id:2, name:"Hank"}],
        items: [
            {name: "Bread", quantity: "1 loaf", archived: false},
            {name: "Milk", quantity: "2 bottles", archived: true},
            {name: "Butter", quantity: "1 pack", archived: false}]},{
        id: 23,
        name: "Birthday Party",
        ownerId: 1,
        membersId: [{id:1, name:"Peter"}, {id:3, name:"Emma"}],
        items: [
            {name: "Cake", quantity: "1 piece", archived: false},
            {name: "Candles", quantity: "1 pack", archived: true},
            {name: "Balloons", quantity: "1 pack", archived: false}
        ]},{
        id: 34,
        name: "Office Supplies",
        ownerId: 1,
        membersId: [{id:1, name:"Peter"},{id:4, name:"James"}],
        items: [
            {name: "Pens", quantity: "10 packs", archived: false},
            {name: "Paper", quantity: "A4", archived: false},
        ]},{
        id: 45,
        name: "BBQ Party",
        ownerId: 2,
        membersId: [{id:1, name:"Peter"}, {id:2, name:"Hank"}, {id:3, name:"Emma"}],
        items: [
            { name: "Meat", quantity: "2kg", archived: false },
            { name: "Sauce", quantity: "1 bottle", archived: false },
        ]},{
        id: 52,
        name: "Trip Planning",
        ownerId: 3,
        membersId: [{id:1, name:"Peter"}, {id:3, name:"Emma"}, {id:2, name:"Hank"} ],
        items: [
            { name: "Tent", quantity: "1", archived: true },
            { name: "Water", quantity: "5L", archived: false },
        ]}
    ];

export function updateMainList(id, updatedItems) {
        allLists = allLists.map((l) => parseInt(l.id) === parseInt(id) ? { ...l, items: updatedItems } : l);
    }

export function updateListMembers(id, newMembers) {
    allLists = allLists.map((l) => 
        parseInt(l.id) === parseInt(id) ? { ...l, membersId: newMembers } : l);
}

export function updateListMetadata(id, newName) {
    allLists = allLists.map((l) => 
        parseInt(l.id) === parseInt(id) ? { ...l, name: newName } : l);
}
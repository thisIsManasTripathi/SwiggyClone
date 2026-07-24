import firestore from "@react-native-firebase/firestore";

export async function addFields() {
    console.log("mod fields func ran");

    const statuses = ["pending", "accepted", "rejected", "delivered", "cancelled"]

    const batch = firestore().batch();

    console.log("mod fields func ran 2");

    const snap = await firestore().collection('orders').get();
    console.log("mod fields func ran 3 ", snap.size)
    snap.forEach(doc => {
        // console.log(doc)
        // batch.update(doc.ref, { openingTime: 800, closingTime: 2200, isOpen: true, phoneNumber: "0000000000" }) //first edit
        // batch.update(doc.ref, { createdAt: firestore.Timestamp.fromDate(new Date()) }); //first edit
        // batch.update(doc.ref, { ownerId : "OFWBntz2u4dmY2VEMayGaTfXu693" }); //second edit
        // batch.update(doc.ref, { inStock : true }); //third edit
        // batch.update(doc.ref, { veg : false }); //three.five edit
        // batch.update(doc.ref, { status : firestore.FieldValue.delete }); //fourth edit
        // batch.update(doc.ref, { status : "placed" }); //four.five edit
        // batch.update(doc.ref, { customerName : "Rohan" }); //fifth edit
    });
    await batch.commit();
}


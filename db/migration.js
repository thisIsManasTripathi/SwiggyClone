  async function migrateRestaurant() {
    for (let item of restaurants) {
      // console.log(item)
      await firestore()
        .collection("restaurants")
        .doc(item.id)
        .set({
          name: item.name,
          rating: item.rating,
          cuisines: item.cuisines,
          imageUrl: item.image,
          address: item.address,
          deliveryTime: item.deliveryTime,
          description: item.description
        });
      console.log("inserted data")
    }
  }

  async function migrateMenuItems() {
    for (let restKey in menu) {
      // console.log(item)
      for (let menuObj of menu[restKey]) {
        await firestore()
          .collection("menuItems")
          .doc(menuObj.id)
          .set({
            name: menuObj.name,
            imageUrl: menuObj.image,
            price: menuObj.price,
            restaurantId: restKey
          });
      }
      console.log("inserted data")
    }
  }
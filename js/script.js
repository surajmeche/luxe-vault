// ================= MAIN "ON SALE" PRODUCTS =================
const products = [
  { 
    name: "Adidas Shoes", 
    desc: "Durable & Fancy", 
    price: 19999,
    discount: 20,
    images: ["https://i.pinimg.com/1200x/b9/4e/ca/b94eca3543cf7e342134a7973c5db0cf.jpg", "https://i.pinimg.com/736x/50/43/34/5043349814a66f3849748da10ef92f64.jpg", "https://i.pinimg.com/736x/5f/b8/77/5fb8778d28addc867832324f3a552c9f.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 101,
    stock: 15,
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: ["Black", "White", "Blue", "Red"]
  },
  { 
    name: "Adidas Shoes", 
    desc: "Durable & Fancy", 
    price: 15999,
    discount: 15,
    images: ["https://i.pinimg.com/1200x/19/2d/14/192d147d40bbf68a6705f2d9571c389d.jpg", "https://i.pinimg.com/736x/50/43/34/5043349814a66f3849748da10ef92f64.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg", "https://i.pinimg.com/736x/15/c6/88/15c68881ca2206057da460cce81fc6b9.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 102,
    stock: 8,
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["Black", "Gray", "White"]
  },
  { 
    name: "Adidas Hoodie", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 25,
    images: ["https://i.pinimg.com/736x/48/b8/10/48b8101bf681dca624173b045c67047d.jpg", "https://i.pinimg.com/736x/46/53/7b/46537b94daee45a0c445553eaba4969e.jpg", "https://i.pinimg.com/736x/ec/ee/73/ecee734a0e7de314aaf424b81ddcf43f.jpg", "https://i.pinimg.com/736x/80/33/a4/8033a49a1af88a4e4b3e22abd2795173.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 103,
    stock: 20,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Navy", "Gray", "White", "Red"]
  },
    { 
    name: "Adidas Hoodie", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 10,
    images: ["https://i.pinimg.com/736x/46/53/7b/46537b94daee45a0c445553eaba4969e.jpg", "https://i.pinimg.com/736x/ec/ee/73/ecee734a0e7de314aaf424b81ddcf43f.jpg", "https://i.pinimg.com/736x/80/33/a4/8033a49a1af88a4e4b3e22abd2795173.jpg", "https://i.pinimg.com/736x/80/ab/53/80ab53f3e741c9d9c3aea00894ea238f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 104
  },
  { 
    name: "Adidas Hoodie", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 30,
    images: ["https://i.pinimg.com/736x/ec/ee/73/ecee734a0e7de314aaf424b81ddcf43f.jpg", "https://i.pinimg.com/736x/80/33/a4/8033a49a1af88a4e4b3e22abd2795173.jpg", "https://i.pinimg.com/736x/80/ab/53/80ab53f3e741c9d9c3aea00894ea238f.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 105
  },
  { 
    name: "Adidas Hoodie", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 18,
    images: ["https://i.pinimg.com/736x/80/33/a4/8033a49a1af88a4e4b3e22abd2795173.jpg", "https://i.pinimg.com/736x/80/ab/53/80ab53f3e741c9d9c3aea00894ea238f.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg", "https://i.pinimg.com/736x/48/b8/10/48b8101bf681dca624173b045c67047d.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 106
  },
  { 
    name: "Adidas Hoodie", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 22,
    images: ["https://i.pinimg.com/736x/80/ab/53/80ab53f3e741c9d9c3aea00894ea238f.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg", "https://i.pinimg.com/736x/48/b8/10/48b8101bf681dca624173b045c67047d.jpg", "https://i.pinimg.com/736x/46/53/7b/46537b94daee45a0c445553eaba4969e.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 107
  },
  { 
    name: "Adidas Hoodie", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 35,
    images: ["https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg", "https://i.pinimg.com/736x/48/b8/10/48b8101bf681dca624173b045c67047d.jpg", "https://i.pinimg.com/736x/46/53/7b/46537b94daee45a0c445553eaba4969e.jpg", "https://i.pinimg.com/736x/ec/ee/73/ecee734a0e7de314aaf424b81ddcf43f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 108
  }
];

// ================= MAN PRODUCTS =================
const manProducts = [
  { 
    name: "Adidas Shoes",     
    desc: "Durable & Fancy", 
    price: 19999,
    discount: 15,
    images: ["https://i.pinimg.com/736x/23/e5/04/23e504c0340715dedd9ee503a55246f7.jpg", "shoe1-2.jpg", "https://i.pinimg.com/736x/50/43/34/5043349814a66f3849748da10ef92f64.jpg", "https://i.pinimg.com/736x/5f/b8/77/5fb8778d28addc867832324f3a552c9f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    gender: "Man",
    id: 201,
    stock: 12,
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: ["Black", "White", "Navy"]
  },
  { 
    name: "Adidas Hoodie", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 20,
    images: ["https://i.pinimg.com/736x/bb/db/12/bbdb12585ff709d7ee358d86a7d2e868.jpg", "hoodie1-2.jpg", "https://i.pinimg.com/736x/48/b8/10/48b8101bf681dca624173b045c67047d.jpg", "https://i.pinimg.com/736x/46/53/7b/46537b94daee45a0c445553eaba4969e.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    gender: "Man",
    id: 202,
    stock: 18,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Gray", "White", "Red"]
  },
  { 
    name: "  Shoes", 
    desc: "Durable & Fancy", 
    price: 12999,
    discount: 12,
    images: ["https://i.pinimg.com/1200x/d8/20/68/d8206835e100174a6affd66aa0c52f34.jpg", "shoe2-2.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg", "https://i.pinimg.com/736x/15/c6/88/15c68881ca2206057da460cce81fc6b9.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    gender: "Man",
    id: 203,
    stock: 14,
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["Black", "Brown", "White"]
  },
  { 
    name: "Adidas Top", 
    desc: "Durable & Fancy", 
    price: 8999,
    discount: 28,
    images: ["https://i.pinimg.com/736x/2e/c0/c4/2ec0c467afe6840035082f9b28491db6.jpg", "top2-2.jpg", "https://i.pinimg.com/736x/ec/ee/73/ecee734a0e7de314aaf424b81ddcf43f.jpg", "https://i.pinimg.com/736x/80/33/a4/8033a49a1af88a4e4b3e22abd2795173.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    gender: "Man",
    id: 204,
    stock: 22,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White", "Blue", "Green"]
  }
];

// ================= WOMAN PRODUCTS =================
const womanProducts = [
  { 
    name: "Adidas Shoes", 
    desc: "Durable & Fancy", 
    price: 12999,
    discount: 18,
    images: ["https://i.pinimg.com/1200x/6e/3b/6c/6e3b6cff7af0c7e6445103d02f2bef5e.jpg", "shoe2-2.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg", "https://i.pinimg.com/736x/15/c6/88/15c68881ca2206057da460cce81fc6b9.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    gender: "Woman",
    id: 301,
    stock: 16,
    sizes: ["5", "6", "7", "8", "9", "10"],
    colors: ["Pink", "Black", "White"]
  },
  { 
    name: "Adidas Top", 
    desc: "Durable & Fancy", 
    price: 8999,
    discount: 25,
    images: ["https://i.pinimg.com/736x/4e/eb/87/4eeb87bf5846416ea6b1118fc8cde99f.jpg", "top2-2.jpg", "https://i.pinimg.com/736x/ec/ee/73/ecee734a0e7de314aaf424b81ddcf43f.jpg", "https://i.pinimg.com/736x/80/33/a4/8033a49a1af88a4e4b3e22abd2795173.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    gender: "Woman",
    id: 302,
    stock: 25,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Pink", "White", "Black", "Purple"]
  },
  { 
    name: "Adidas Shoes", 
    desc: "Durable & Fancy", 
    price: 15999,
    discount: 10,
    images: ["https://i.pinimg.com/736x/0b/04/3f/0b043f52344b2b02ced9dd8180b7fd9f.jpg", "shoe1-2.jpg", "https://i.pinimg.com/736x/50/43/34/5043349814a66f3849748da10ef92f64.jpg", "https://i.pinimg.com/736x/5f/b8/77/5fb8778d28addc867832324f3a552c9f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    gender: "Woman",
    id: 303,
    stock: 11,
    sizes: ["5", "6", "7", "8", "9"],
    colors: ["Black", "Gold", "Silver"]
  },
  { 
    name: "Adidas Hoodie", 
    desc: " Durable & Fancy", 
    price: 10999,
    discount: 32,
    images: ["https://i.pinimg.com/1200x/31/3b/dd/313bddd858f231c5644ae6e5d25947a9.jpg", "hoodie1-2.jpg", "https://i.pinimg.com/736x/48/b8/10/48b8101bf681dca624173b045c67047d.jpg", "https://i.pinimg.com/736x/46/53/7b/46537b94daee45a0c445553eaba4969e.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    gender: "Woman",
    id: 304,
    stock: 19,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pink", "Purple", "White"]
  }
];




const perfumeProducts = [
  { 
    name: "Nike Perfume", 
    desc: "Durable & Fancy", 
    price: 12999,
    discount: 22,
    images: ["https://i.pinimg.com/736x/e6/2a/dd/e62add3a0c3a2bfccfacf29f629462f3.jpg", "https://i.pinimg.com/1200x/7d/64/b6/7d64b6e01c7e80aaf1b6e12b43869e05.jpg", "https://i.pinimg.com/736x/07/bd/f4/07bdf49f32f7941c8a751ea6dad4dc0f.jpg", "https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Nike",
    id: 401,
    stock: 17,
    sizes: ["50ml", "100ml", "200ml"],
    colors: ["Blue", "Black", "Silver"]
  },
  { 
    name: "Gucci Perfume", 
    desc: "Durable & Fancy", 
    price: 15999,
    discount: 16,
    images: ["https://i.pinimg.com/1200x/7d/64/b6/7d64b6e01c7e80aaf1b6e12b43869e05.jpg", "https://i.pinimg.com/736x/07/bd/f4/07bdf49f32f7941c8a751ea6dad4dc0f.jpg", "https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg", "https://i.pinimg.com/736x/e6/2a/dd/e62add3a0c3a2bfccfacf29f629462f3.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Gucci",
    id: 402,
    stock: 10,
    sizes: ["50ml", "100ml"],
    colors: ["Gold", "Red"]
  },
  { 
    name: "Adidas Perfume", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 27,
    images: ["https://i.pinimg.com/736x/07/bd/f4/07bdf49f32f7941c8a751ea6dad4dc0f.jpg", "https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg", "https://i.pinimg.com/736x/e6/2a/dd/e62add3a0c3a2bfccfacf29f629462f3.jpg", "https://i.pinimg.com/1200x/7d/64/b6/7d64b6e01c7e80aaf1b6e12b43869e05.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 403,
    stock: 21,
    sizes: ["50ml", "100ml", "200ml"],
    colors: ["Black", "Blue", "White"]
  },
  { 
    name: "Luis Vuitton Perfume", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 11,
    images: ["https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg", "https://i.pinimg.com/736x/e6/2a/dd/e62add3a0c3a2bfccfacf29f629462f3.jpg", "https://i.pinimg.com/1200x/7d/64/b6/7d64b6e01c7e80aaf1b6e12b43869e05.jpg", "https://i.pinimg.com/736x/07/bd/f4/07bdf49f32f7941c8a751ea6dad4dc0f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Luis Vuitton",
    id: 404,
    stock: 8,
    sizes: ["100ml"],
    colors: ["Brown", "Gold"]
  },
  { 
    name: "Nike Perfume", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 38,
    images: ["https://i.pinimg.com/736x/e6/2a/dd/e62add3a0c3a2bfccfacf29f629462f3.jpg", "https://i.pinimg.com/1200x/7d/64/b6/7d64b6e01c7e80aaf1b6e12b43869e05.jpg", "https://i.pinimg.com/736x/07/bd/f4/07bdf49f32f7941c8a751ea6dad4dc0f.jpg", "https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Nike",
    id: 405,
    stock: 24,
    sizes: ["50ml", "100ml", "200ml"],
    colors: ["Blue", "Silver", "Black"]
  }
  
];
const watchProducts = [
  { 
    name: "Adidas Watch", 
    desc: "Durable & Fancy", 
    price: 12999,
    discount: 14,
    images: ["https://i.pinimg.com/1200x/17/72/48/17724890396cc18e5c65474ecef8615c.jpg", "https://i.pinimg.com/736x/36/7f/18/367f18bff93ee1a8c943c8ff65cde316.jpg", "https://i.pinimg.com/736x/25/92/d4/2592d4468463a28f96c02ca8094bd381.jpg", "https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 501,
    stock: 13,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Black", "Silver", "Gold"]
  },
  { 
    name: "Adidas Watch", 
    desc: "Durable & Fancy", 
    price: 15999,
    discount: 29,
    images: ["https://i.pinimg.com/736x/36/7f/18/367f18bff93ee1a8c943c8ff65cde316.jpg", "https://i.pinimg.com/736x/25/92/d4/2592d4468463a28f96c02ca8094bd381.jpg", "https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg", "https://i.pinimg.com/1200x/17/72/48/17724890396cc18e5c65474ecef8615c.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 502,
    stock: 9,
    sizes: ["40", "41", "42", "43"],
    colors: ["Black", "Brown"]
  },
  { 
    name: "Adidas Watch", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 24,
    images: ["https://i.pinimg.com/736x/25/92/d4/2592d4468463a28f96c02ca8094bd381.jpg", "https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg", "https://i.pinimg.com/1200x/17/72/48/17724890396cc18e5c65474ecef8615c.jpg", "https://i.pinimg.com/736x/36/7f/18/367f18bff93ee1a8c943c8ff65cde316.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 503,
    stock: 18,
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: ["Silver", "Black", "White"]
  },
  { 
    name: "Adidas Watch", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 19,
    images: ["https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg", "https://i.pinimg.com/1200x/17/72/48/17724890396cc18e5c65474ecef8615c.jpg", "https://i.pinimg.com/736x/36/7f/18/367f18bff93ee1a8c943c8ff65cde316.jpg", "https://i.pinimg.com/736x/25/92/d4/2592d4468463a28f96c02ca8094bd381.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 504,
    stock: 20,
    sizes: ["40", "41", "42", "43"],
    colors: ["Gold", "Silver", "Black"]
  },
  { 
    name: "Adidas Watch", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 33,
    images: ["https://i.pinimg.com/736x/36/7f/18/367f18bff93ee1a8c943c8ff65cde316.jpg", "https://i.pinimg.com/736x/25/92/d4/2592d4468463a28f96c02ca8094bd381.jpg", "https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg", "https://i.pinimg.com/1200x/17/72/48/17724890396cc18e5c65474ecef8615c.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 505,
    stock: 15,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Black", "Silver"]
  }
  
];
const shoesProducts = [
  { 
    name: "Adidas Shoes", 
    desc: "Durable & Fancy", 
    price: 12999,
    discount: 21,
    images: ["https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg", "https://i.pinimg.com/736x/50/43/34/5043349814a66f3849748da10ef92f64.jpg", "https://i.pinimg.com/736x/5f/b8/77/5fb8778d28addc867832324f3a552c9f.jpg", "https://i.pinimg.com/736x/15/c6/88/15c68881ca2206057da460cce81fc6b9.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 601,
    stock: 16,
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: ["Black", "White", "Red"]
  },
  { 
    name: "Adidas Shoes", 
    desc: "Durable & Fancy", 
    price: 15999,
    discount: 17,
    images: ["https://i.pinimg.com/736x/50/43/34/5043349814a66f3849748da10ef92f64.jpg", "https://i.pinimg.com/736x/5f/b8/77/5fb8778d28addc867832324f3a552c9f.jpg", "https://i.pinimg.com/736x/15/c6/88/15c68881ca2206057da460cce81fc6b9.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 602,
    stock: 12,
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black", "Blue", "Gray"]
  },
  { 
    name: "Adidas Shoes", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 31,
    images: ["https://i.pinimg.com/736x/5f/b8/77/5fb8778d28addc867832324f3a552c9f.jpg", "https://i.pinimg.com/736x/15/c6/88/15c68881ca2206057da460cce81fc6b9.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg", "https://i.pinimg.com/736x/50/43/34/5043349814a66f3849748da10ef92f64.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 603,
    stock: 23,
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["White", "Black", "Navy"]
  },
   { 
    name: "Adidas Shoes", 
    desc: "Durable & Fancy", 
    price: 12999,
    discount: 26,
    images: ["https://i.pinimg.com/736x/15/c6/88/15c68881ca2206057da460cce81fc6b9.jpg", "https://i.pinimg.com/1200x/1b/4f/9d/1b4f9d4d3d0cdb87c4f91446d5e6a5e0.jpg", "https://i.pinimg.com/736x/50/43/34/5043349814a66f3849748da10ef92f64.jpg", "https://i.pinimg.com/736x/5f/b8/77/5fb8778d28addc867832324f3a552c9f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 604,
    stock: 14,
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["Black", "Brown"]
  },
  { 
    name: "Adidas Shoes", 
    desc: "Durable & Fancy", 
    price: 15999,
    discount: 40,
    images: ["https://i.pinimg.com/736x/15/c6/88/15c68881ca2206057da460cce81fc6b9.jpg"],
    brand: "Adidas",
    id: 605,
    stock: 11,
    sizes: ["8", "9", "10", "11", "12"],
    colors: ["Black", "White", "Blue"]
  }
];
const bagProducts = [
  { 
    name: "Adidas Bag", 
    desc: "Durable & Fancy", 
    price: 12999,
    discount: 13,
    images: ["https://i.pinimg.com/1200x/a6/3c/10/a63c101e62afa9c058fe59d718cb3d2f.jpg", "https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg", "https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg", "https://i.pinimg.com/1200x/a6/3c/10/a63c101e62afa9c058fe59d718cb3d2f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 701,
    stock: 19,
    sizes: ["Small", "Medium", "Large"],
    colors: ["Black", "Brown", "Gray"]
  },
  { 
    name: "Adidas Bag", 
    desc: "Durable & Fancy", 
    price: 15999,
    discount: 23,
    images: ["https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg", "https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg", "https://i.pinimg.com/1200x/a6/3c/10/a63c101e62afa9c058fe59d718cb3d2f.jpg", "https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 702,
    stock: 13,
    sizes: ["Medium", "Large"],
    colors: ["Black", "Gold"]
  },
  { 
    name: "Adidas Bag", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 36,
    images: ["https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg", "https://i.pinimg.com/1200x/a6/3c/10/a63c101e62afa9c058fe59d718cb3d2f.jpg", "https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg", "https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 703,
    stock: 21,
    sizes: ["Small", "Medium", "Large", "XL"],
    colors: ["Brown", "Black", "Tan"]
  }
  ,
  { 
    name: "Adidas Bag", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 9,
    images: ["https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg", "https://i.pinimg.com/1200x/a6/3c/10/a63c101e62afa9c058fe59d718cb3d2f.jpg", "https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg", "https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 704,
    stock: 17,
    sizes: ["Medium", "Large"],
    colors: ["Black", "Navy"]
  }
  ,
  { 
    name: "Adidas Bag", 
    desc: "Durable & Fancy", 
    price: 10999,
    discount: 37,
    images: ["https://i.pinimg.com/1200x/a6/3c/10/a63c101e62afa9c058fe59d718cb3d2f.jpg", "https://i.pinimg.com/736x/73/3b/ab/733bab8fc475717d3e54eea4aa63fe9e.jpg", "https://i.pinimg.com/1200x/3e/d3/74/3ed374cd5e1d8c26589a0611c6a5912f.jpg", "https://i.pinimg.com/1200x/a6/3c/10/a63c101e62afa9c058fe59d718cb3d2f.jpg"],
    video: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    brand: "Adidas",
    id: 705,
    stock: 24,
    sizes: ["Small", "Medium", "Large"],
    colors: ["Brown", "Black"]
  }

];



// ================= FUNCTION TO CREATE CARDS =================
function createCards(products, containerId) {
  const wrapper = document.getElementById(containerId);
  if (!wrapper) return; // 

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "card-item";
    card.dataset.id = product.id;
    const mainImg = product.images[0];
    
    // Show discount only for deal.html cards (cards-wrapper)
    const showDiscount = containerId === 'cards-wrapper';
    const discountHTML = showDiscount && product.discount ? `<span class="discount">${product.discount}% OFF</span>` : '';

    card.innerHTML = `
      <img src="${mainImg}" alt="${product.name}">
      <h5>${product.name}</h5>
      <div class="card-info">
        <div style="flex: 1;">
          <span>${product.desc}</span>
        </div>
        <div style="flex: 1; text-align: right;">
          <span class="price">Rs ${product.price}</span>
          ${discountHTML}
        </div>
      </div>
      <div class="card-buttons">
        <button class="buy-btn">BUY</button>
        <button class="cart-btn">ADD TO CART</button>
      </div>
    `;
    card.addEventListener('click', function (e) {

  // If a button was clicked, ignore (BUY / ADD TO CART)
  if (e.target.tagName === 'BUTTON') return;

  // Open info page with product id
  window.location.href = `info.html?id=${product.id}`;
});

    wrapper.appendChild(card);
  });
}


// ================= GENERATE ALL SECTIONS =================
createCards(products.slice(0, 4), "cards-wrapper");     // On Sale (only first 4)
createCards(manProducts.slice(0, 4), "man-clothes");    // Men (only first 4)
createCards(womanProducts.slice(0, 4), "woman-wear");  // Women (only first 4)
createCards(perfumeProducts, "products-grid");  // Perfume
createCards(watchProducts, "watch-grid");  // Watches
createCards(shoesProducts, "shoes-grid");  // Shoes
createCards(bagProducts, "bag-grid");  // Bags


// ================= BUY BUTTON HANDLER =================
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('buy-btn')) {
    const card = e.target.closest('.card-item');
    if (card) {
      // Extract product data from card
      const img = card.querySelector('img');
      const name = card.querySelector('h5')?.textContent || 'Unknown Product';
      const priceText = card.querySelector('.price')?.textContent || 'Rs 0';
      const price = parseInt(priceText.replace(/[^\d]/g, ''));
      const desc = card.querySelector('.card-info span')?.textContent || 'No description';

      const product = {
        name,
        price,
        desc,
        images: [img?.src || 'https://via.placeholder.com/200']
      };

      // Check if CartManager is available
      if (typeof CartManager !== 'undefined') {
        const cart = new CartManager();
        cart.addToCart(product);
        
        // Redirect to checkout after brief delay
        setTimeout(() => {
          window.location.href = 'checkout.html';
        }, 500);
      } else {
        // Fallback if CartManager is not loaded
        console.warn('CartManager not loaded');
        window.location.href = 'checkout.html';
      }
    }
  }

  // ================= ADD TO CART BUTTON HANDLER =================
  if (e.target.classList.contains('cart-btn') || e.target.classList.contains('add-cart-btn')) {
    e.preventDefault();
    const card = e.target.closest('.card-item');
    if (card) {
      const productId = card.dataset.id;
      
      // Find the product from all arrays
      let product = null;
      if (typeof products !== 'undefined') {
        for (let arr of [products, manProducts, womanProducts, perfumeProducts, watchProducts, shoesProducts, bagProducts]) {
          if (arr) {
            product = arr.find(p => p.id === parseInt(productId));
            if (product) break;
          }
        }
      }

      // If product found, show modal
      if (product && typeof showProductModal !== 'undefined') {
        showProductModal(product);
      } else {
        alert('Product details not found');
      }
    }
  }
});


// image slider in index.html page //

      const images = ['golden.jpg', 'https://i.pinimg.com/1200x/15/99/c9/1599c961ac7f6934216667d8d9205ada.jpg', 'https://i.pinimg.com/1200x/ee/c7/ce/eec7ce28701e41426a3da594f5dcf682.jpg'];
      let currentIndex = 0;

      const carouselInner = document.getElementById('carouselInner');
      const frontImg = document.getElementById('frontImg');

      // Only run carousel if elements exist
      if (carouselInner && frontImg) {
        // Build carousel items
        images.forEach((src, idx) => {
          const div = document.createElement('div');
          div.className = 'carousel-item';
          if (idx === 0) div.classList.add('active');
          const img = document.createElement('img');
          img.className = 'big d-block w-100';
          img.src = src;
          img.alt = `Slide ${idx + 1}`;
          div.appendChild(img);
          carouselInner.appendChild(div);
        });

        // Set initial front image
        frontImg.src = images[0];

        // Auto-slide every 3 seconds
        setInterval(() => {
          currentIndex = (currentIndex + 1) % images.length;
          // Update active carousel item
          [...carouselInner.children].forEach((el, idx) => {
            el.classList.toggle('active', idx === currentIndex);
          });
          // Sync front image
          frontImg.src = images[currentIndex];
        }, 3000);
      }
    

      // text slider //
      const seasonTag = document.getElementById('seasonTag');
      const seasonName = document.getElementById('seasonName');
      const collectionName = document.getElementById('collectionName');
      const tagline = document.getElementById('tagline');
      
      // Only run text slider if elements exist
      if (seasonTag && seasonName && collectionName && tagline) {
        const seasonData = [
          { tag: 'new', season: 'WINTER', collection: 'COLLECTION', tagline: 'LUXURY YOU CAN WEAR' },
          { tag: 'fresh', season: 'SPRING', collection: 'LINEUP', tagline: 'ELEGANCE IN BLOOM' },
          { tag: 'hot', season: 'SUMMER', collection: 'SERIES', tagline: 'STAY COOL, STAY CHIC' },
          { tag: 'cozy', season: 'AUTUMN', collection: 'EDIT', tagline: 'WARMTH WITH STYLE' }
        ];
        let index = 0;
        setInterval(() => {
          index = (index + 1) % seasonData.length;
          seasonTag.textContent = seasonData[index].tag;
          seasonName.textContent = seasonData[index].season;
          collectionName.textContent = seasonData[index].collection;
          tagline.textContent = seasonData[index].tagline;
        }, 3000);
      }
  






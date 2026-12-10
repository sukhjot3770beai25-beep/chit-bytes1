/* =====================================================
   data.js  —  ALL FOOD LIVE HERE 🍖
   -----------------------------------------------------
   IMAGES THROUGH AN ARRAY:
   NO MORE 8 HTML PAGES. ME KEEP EVERY RESTAURANT IN ONE ARRAY.
   EVERY RESTAURANT HAVE "image" AND A "menu" ARRAY.
   EVERY DISH IN MENU ALSO HAVE "image".
   REACT DO .map() ON ARRAY -> MAKE ONE CARD PER ITEM.
   ===================================================== */

const RESTAURANTS = [
  {
    id: "punjabi-tadka",
    name: "Punjabi Tadka",
    image: "https://images.openai.com/static-rsc-4/9vpFhPiocTZEtZXHw5bZ1CzUKrtu4wevckxKa94DqopXya5yEcM066u2QO4F9ubgX69gGKwztOiAln6K5zTeQ0gW5ZYFxbFk52ytnPz8uSyfVRXBwp74ovoTdITehVRc3aXN61HFmPtOtnn11_-zAC1IWllKtCpmRCEL0YmceaoAyOfvaj3-RDQIm5m_C3qq?purpose=fullsize",
    rating: "4.3",
    cuisines: "North Indian, Punjabi, Tandoori",
    time: "30-35 min",
    cost: "₹500",
    area: "Model Town",
    menu: [
      { name: "Butter Chicken", price: 320, veg: false, desc: "Chicken cooked in a rich tomato & butter gravy.",
        image: "https://wallpapers.com/images/hd/butter-chicken-meal-on-wooden-board-lwkh4uwy0f8o53zb.jpg" },
      { name: "Dal Makhani", price: 220, veg: true, desc: "Black lentils slow cooked with butter & cream.",
        image: "https://wallpaperaccess.com/full/10568875.jpg" },
      { name: "Paneer Tikka", price: 260, veg: true, desc: "Char-grilled cottage cheese cubes with spices.",
        image: "https://littlespicesaskatoon.ca/wp-content/uploads/2023/09/Paneer-Tikka-1.jpg" },
      { name: "Amritsari Kulcha", price: 90, veg: true, desc: "Stuffed leavened bread baked in tandoor.",
        image: "https://www.lifeberrys.com/img/article/amritsari-kulcha-1-1668755121-lb.jpg" },
      { name: "Tandoori Roti", price: 25, veg: true, desc: "Whole wheat bread baked in a clay oven.",
        image: "https://media.istockphoto.com/photos/bread-tandoori-indian-cuisine-picture-id1150376593?k=20&m=1150376593&s=612x612&w=0&h=EXNsRb56A-ePSZTWSOsjt1UEOfjTQATKjXUqCcJ0K3M=" },
      { name: "Lassi", price: 80, veg: true, desc: "Sweet churned yogurt drink, served chilled.",
        image: "https://deliciousden.com/wp-content/uploads/2025/07/Indian-Lassi-Recipe.webp" },
    ]
  },
  {
    id: "biryani-blues",
    name: "Biryani Blues",
    image: "https://images.openai.com/static-rsc-4/zCCCjUdWl-efQ1znJ-5HRZiuBrGLvohL8wIg2-a8r65ri7tK4WbymahBBz43gJd3xsnNtsSV8rwDLNkP8-hCuSeJZnNVRz2mgb6a_4FnHZrhS0SDr6-Hjn1IXobsz1NhdI-fZtM7iTlX3knQTsT9yuQS0EwZ1dp9W840XLA3aNVgtLGzBOzSBnCbl4QvCdc0?purpose=fullsize",
    rating: "4.5",
    cuisines: "Biryani, Mughlai, North Indian",
    time: "25-30 min",
    cost: "₹450",
    area: "Leela Bhawan",
    menu: [
      { name: "Chicken Biryani", price: 260, veg: false, desc: "Basmati rice layered with spiced chicken.",
        image: "https://static.vecteezy.com/system/resources/previews/040/703/949/non_2x/ai-generated-royal-feast-master-the-art-of-chicken-biryani-at-home-generative-ai-photo.jpg" },
      { name: "Veg Biryani", price: 210, veg: true, desc: "Basmati rice cooked with mixed vegetables.",
        image: "https://tse2.mm.bing.net/th/id/OIP.LadujoU81UAUhQjy9gElUwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Mutton Biryani", price: 320, veg: false, desc: "Slow-cooked mutton with fragrant basmati rice.",
        image: "https://tse2.mm.bing.net/th/id/OIP.HRyLMDOswwcQjX-T8IAT3gHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Chicken Seekh Kebab", price: 240, veg: false, desc: "Minced chicken skewers grilled to perfection.",
        image: "https://tse1.explicit.bing.net/th/id/OIP.ayA-rJFt6wLN7ijLXGiwYAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Raita", price: 60, veg: true, desc: "Whisked curd with roasted cumin & veggies.",
        image: "https://www.healthyfood.com/wp-content/uploads/2017/03/Carrot-and-cucumber-raita.jpg" },
    ]
  },
  {
    id: "dosa-plaza",
    name: "Dosa Plaza",
    image: "https://images.openai.com/static-rsc-4/tIYTNy5DiD2LmjZMek_uAldQA5r2nhZHHSd81N9PQ4fFZFzBLOeE_w4AncaYtgwFK_JBVbryAq2s22il_6TpFNzI7R4PXWZnCk9cP7yrvI6q3BcWnJkV6xZWdhbZSTDkKjP7xD1SR51OryS2d-xaAAErIoYqqLj5VyMkGXAuJferBBuDx33Wy2CXtOf20SN9?purpose=fullsize",
    rating: "4.2",
    cuisines: "South Indian",
    time: "20-25 min",
    cost: "₹300",
    area: "Urban Estate",
    menu: [
      { name: "Masala Dosa", price: 130, veg: true, desc: "Crispy rice crepe stuffed with spiced potato.",
        image: "https://palatesdesire.com/wp-content/uploads/2022/09/Mysore-masala-dosa-recipe@palates-desire.jpg" },
      { name: "Idli Sambhar", price: 100, veg: true, desc: "Steamed rice cakes served with lentil soup.",
        image: "https://media.istockphoto.com/id/1024549474/photo/idly-sambar-or-idli-with-sambhar-and-green-red-chutney-popular-south-indian-breakfast.jpg?s=612x612&w=0&k=20&c=-b4sokUy9hXR8mtALQo2Ece3JZOVNcunc7UVad-oK00=" },
      { name: "Medu Vada", price: 90, veg: true, desc: "Crispy lentil doughnuts served with chutney.",
        image: "https://i.pinimg.com/736x/7c/25/06/7c25062db19fcdb416f9fdc2ee743da5.jpg" },
      { name: "Uttapam", price: 120, veg: true, desc: "Thick rice pancake topped with onion & tomato.",
        image: "https://tse2.mm.bing.net/th/id/OIP.Y2Y2PGR3OGpNB92nWzHCPAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Filter Coffee", price: 60, veg: true, desc: "South Indian style strong filter coffee.",
        image: "https://tse3.mm.bing.net/th/id/OIP.Uy4B4WNSIF1EZPzKvf_uGgHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    ]
  },
  {
    id: "momo-magic",
    name: "Momo Magic",
    image: "https://images.openai.com/static-rsc-4/baHDitmfPy6Eo0chKcIZ1iS2ByA4_J5kFGv14-K_F5IJ6aWn9Iz0SMQdqrIuSDKUx2aFx21OHcG31XTwWuKhkbeCv1y3_RrfCKybT2bFg-b7An1SUWYLXCDgbO4okCYNuKn93mLE4VJ4AwmCSsALjh4H3FURyDfJPnqUeSZgOaY?purpose=inline",
    rating: "4.1",
    cuisines: "Tibetan, Chinese, Street Food",
    time: "20-25 min",
    cost: "₹250",
    area: "Sirhind Road",
    menu: [
      { name: "Veg Momos (Steamed)", price: 110, veg: true, desc: "Steamed dumplings stuffed with veggies.",
        image: "https://tse3.mm.bing.net/th/id/OIP.7pwiJ2us2kQO0UpbMgkmiwHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Chicken Momos (Fried)", price: 150, veg: false, desc: "Pan-fried dumplings stuffed with chicken.",
        image: "https://th.bing.com/th/id/OIP.pGovV7ZPBgaRs3u4W7TgkAHaFj?w=227&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
      { name: "Chilli Paneer", price: 190, veg: true, desc: "Cottage cheese tossed in a spicy chilli sauce.",
        image: "https://tse1.mm.bing.net/th/id/OIP.v1Dj85wR100qm6MKMfIy8wAAAA?r=0&w=339&h=509&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Hakka Noodles", price: 160, veg: true, desc: "Stir-fried noodles with fresh vegetables.",
        image: "https://i.pinimg.com/originals/c5/8f/d1/c58fd12b65ef692f88fc641a42eabc6c.png" },
      { name: "Chicken Manchurian", price: 210, veg: false, desc: "Fried chicken tossed in tangy Manchurian sauce.",
        image: "https://tse4.mm.bing.net/th/id/OIP.5w4A9wU1tWEv-0eCmyp7CgHaJQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    ]
  },
  {
    id: "pizza-point",
    name: "Pizza Point",
    image: "https://images.openai.com/static-rsc-4/Wy2cw1MGc8oKOymolMs50p3fL5dsIBUXPlGlX2--wpyTJjr-B3LBOSzenC2RLUx9i3sMUGwCIPKLWVeJ-HJ9RJ_lgXWb8YMXWPQP4pcbqzjJw4afU290agS6n2qa0OZgk9WLM0iNmqs__DBssPwB7eP3qc-QGyWLRWftOhxo4kQ?purpose=inline",
    rating: "4.0",
    cuisines: "Italian, Pizza, Fast Food",
    time: "30-40 min",
    cost: "₹400",
    area: "Rajpura Road",
    menu: [
      { name: "Margherita Pizza", price: 220, veg: true, desc: "Classic pizza with mozzarella & basil.",
        image: "https://i.pinimg.com/originals/57/e7/a1/57e7a19334571946391a7430fcb86202.png" },
      { name: "Farmhouse Pizza", price: 260, veg: true, desc: "Loaded with onion, capsicum, tomato & corn.",
        image: "https://images.dominos.co.in/farmhouse.png" },
      { name: "Chicken Pepperoni Pizza", price: 320, veg: false, desc: "Topped with spicy chicken pepperoni.",
        image: "https://tse4.mm.bing.net/th/id/OIP.aZpkSJd2I3JV_MFZN4EVjQHaE8?r=0&w=900&h=600&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Garlic Breadsticks", price: 130, veg: true, desc: "Baked breadsticks with garlic butter.",
        image: "https://tse2.mm.bing.net/th/id/OIP.7UGWEbPgqsB121HfsfEfFgHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Cold Coffee", price: 110, veg: true, desc: "Chilled blended coffee topped with cream.",
        image: "https://i.pinimg.com/originals/fd/a9/ad/fda9ad56b9d62070fec105cd93693129.jpg" },
    ]
  },
  {
    id: "sweet-tooth",
    name: "Sweet Tooth",
    image: "https://images.openai.com/static-rsc-4/EyIOBGmUeITkp_H-ACEkwOAW-QoUN9BXiXY2UrDsVdt828ynOVLr6TbQc2PLyf34vrPwNyleVZIP00GZKVjyj80rtRM6xd-KTgNVHrhbrOh862m0c0Ua4NLXoTFIabniAjO-6cT0_uL0P2E77XW5WiitHcDsqtl2wUlNCeGQ16wXx-wDIzmzYvZDxARJ9OtT?purpose=fullsize",
    rating: "4.6",
    cuisines: "Desserts, Bakery, Ice Cream",
    time: "15-20 min",
    cost: "₹200",
    area: "Mall Road",
    menu: [
      { name: "Gulab Jamun (2 pcs)", price: 70, veg: true, desc: "Deep fried milk dumplings in sugar syrup.",
        image: "https://tse2.mm.bing.net/th/id/OIP.dluRtowiRWM9gcQXEwIEuAHaG9?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Rasmalai (2 pcs)", price: 90, veg: true, desc: "Soft paneer discs soaked in sweet milk.",
        image: "https://tse3.mm.bing.net/th/id/OIP.9mEMODCCbGjspxkI_IjCogHaLG?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Chocolate Brownie", price: 100, veg: true, desc: "Warm fudgy brownie with chocolate sauce.",
        image: "https://tse3.mm.bing.net/th/id/OIP.6Q4CKDXv_unO81Ts_FbzygHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Vanilla Ice Cream Tub", price: 150, veg: true, desc: "Classic creamy vanilla ice cream, 500ml.",
        image: "https://tse2.mm.bing.net/th/id/OIP.bMccXzDfulPxYCpOWeM0fQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Kulfi Stick", price: 60, veg: true, desc: "Traditional Indian frozen dessert on a stick.",
        image: "https://media.istockphoto.com/id/657070302/photo/rajwari-or-rajwadi-sweet-kesar-badam-pista-kulfi-or-ice-cream-candy.jpg?s=612x612&w=0&k=20&c=M-DbvB4vEa1-N0HPktuIeCsZ9iXHRv_XvHSL0jf8_B8=" },
    ]
  },
  {
    id: "chaat-house",
    name: "Chatpata Chaat House",
    image: "https://images.openai.com/static-rsc-4/-AfJGqiB2D67mNlb-BZR5WECNpJumHUuFUjO1BmcR-H7M1-FcHT1nf7eRdZV0ncS6Lj0IJ2wUauWUpBVB3Jhu4mT1eNOtBXIP18tRCKPQp-ETXnCY0soLhTjmi9JSu8gZHM_X0f6rGIw6iSxx3YxmfNzICGx2eLnfBkhn56s_OE?purpose=inline",
    rating: "4.4",
    cuisines: "Street Food, Chaat, North Indian",
    time: "15-20 min",
    cost: "₹200",
    area: "Adalat Bazar",
    menu: [
      { name: "Pani Puri (6 pcs)", price: 60, veg: true, desc: "Crispy puris filled with spiced tangy water.",
        image: "https://png.pngtree.com/png-clipart/20250227/original/pngtree-perfect-indian-pani-puri-plate-png-image_20523005.png" },
      { name: "Chole Bhature", price: 140, veg: true, desc: "Spiced chickpeas served with fried bread.",
        image: "https://static.vecteezy.com/system/resources/previews/015/933/043/large_2x/chole-bhature-is-a-north-indian-food-dish-a-combination-of-chana-masala-and-bhatura-or-puri-free-photo.jpg" },
      { name: "Pav Bhaji", price: 130, veg: true, desc: "Mashed mixed veg curry with buttered pav.",
        image: "https://tse4.mm.bing.net/th/id/OIP.vZow0pi109MU2ePMnAqAngHaHa?r=0&w=500&h=500&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Samosa (2 pcs)", price: 40, veg: true, desc: "Crispy pastry filled with spiced potatoes.",
        image: "https://i.pinimg.com/originals/64/16/73/6416733eeda35bf65bfa757d6d4c39c0.jpg" },
      { name: "Aloo Tikki Chaat", price: 80, veg: true, desc: "Potato patties topped with chutneys & curd.",
        image: "https://th.bing.com/th/id/OIP.TV5dGE8-bWfSsIo1bh9jOQHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
    ]
  },
  {
    id: "burger-junction",
    name: "Burger Junction",
    image: "https://images.openai.com/static-rsc-4/_AM0aHWnM15YsHlF238Ffnwlq9yCIcMrwu-JnhlOzGAWCk2AC0NoSAYTgbBwOnxQ793vGuw6s0fKAyEVhIUtmUgGVy_XddgKiHtfDLsfqpkMRc3a1zIFYlXv6dTSS0q9Y2WzimBsfad_EYFtExeb2oHMBA0FJVAmFu3hn6obJrEFV8X3cfr97gQGkN1NL7fu?purpose=fullsize",
    rating: "3.9",
    cuisines: "American, Burgers, Fast Food",
    time: "20-25 min",
    cost: "₹350",
    area: "Bhupindra Road",
    menu: [
      { name: "Classic Veg Burger", price: 110, veg: true, desc: "Crispy veg patty with lettuce & mayo.",
        image: "https://www.foodandwine.com/thmb/pwFie7NRkq4SXMDJU6QKnUKlaoI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Ultimate-Veggie-Burgers-FT-Recipe-0821-5d7532c53a924a7298d2175cf1d4219f.jpg" },
      { name: "Chicken Zinger Burger", price: 170, veg: false, desc: "Crispy fried chicken fillet burger.",
        image: "https://i.pinimg.com/originals/c6/fa/7e/c6fa7e219c8c6d1eaeffd4528923663a.jpg" },
      { name: "Peri Peri Fries", price: 100, veg: true, desc: "Crispy fries tossed in peri peri seasoning.",
        image: "https://tse4.mm.bing.net/th/id/OIP.mhxoCfzfxNDMsVNNwiTCGAHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
      { name: "Chicken Kathi Roll", price: 150, veg: false, desc: "Spiced chicken wrapped in a soft paratha.",
        image: "https://i.pinimg.com/originals/60/7e/b2/607eb272e2c7806bb4803625d04ea607.webp" },
      { name: "Oreo Shake", price: 130, veg: true, desc: "Thick milkshake blended with Oreo cookies.",
        image: "https://i.pinimg.com/originals/ab/42/3c/ab423cf822a90ad72ffada978053ac9d.jpg" },
    ]
  },
];


/* ---------- FOOD CATEGORIES ("What's on your mind?") ----------
   ONE MORE ARRAY OF IMAGES. HOME PAGE .map() OVER IT.
   CLICK ONE = SEARCH FOR THAT WORD.                                  */

const CATEGORIES = [
  { name: "Biryani", image: "https://static.vecteezy.com/system/resources/previews/040/703/949/non_2x/ai-generated-royal-feast-master-the-art-of-chicken-biryani-at-home-generative-ai-photo.jpg" },
  { name: "Pizza", image: "https://i.pinimg.com/originals/57/e7/a1/57e7a19334571946391a7430fcb86202.png" },
  { name: "Momos", image: "https://tse3.mm.bing.net/th/id/OIP.7pwiJ2us2kQO0UpbMgkmiwHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Dosa", image: "https://palatesdesire.com/wp-content/uploads/2022/09/Mysore-masala-dosa-recipe@palates-desire.jpg" },
  { name: "Burger", image: "https://www.foodandwine.com/thmb/pwFie7NRkq4SXMDJU6QKnUKlaoI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Ultimate-Veggie-Burgers-FT-Recipe-0821-5d7532c53a924a7298d2175cf1d4219f.jpg" },
  { name: "Chaat", image: "https://png.pngtree.com/png-clipart/20250227/original/pngtree-perfect-indian-pani-puri-plate-png-image_20523005.png" },
  { name: "Desserts", image: "https://tse2.mm.bing.net/th/id/OIP.dluRtowiRWM9gcQXEwIEuAHaG9?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Paneer", image: "https://littlespicesaskatoon.ca/wp-content/uploads/2023/09/Paneer-Tikka-1.jpg" },
];

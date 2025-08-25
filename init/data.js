const sampleListing = [
  {
    title: "Cotton Printed Kurti",
    description:
      "A stylish cotton kurti with floral print, perfect for casual wear.",
    image: {
      filename: "kurtiimage",
      url: "https://images.pexels.com/photos/28213774/pexels-photo-28213774/free-photo-of-heritage-in-print-tavsi-s-stunning-ajrakh-kurtas.jpeg",
    },
    price: 999,
    stock:10,
  },
  {
    title: "Embroidered Anarkali Kurti",
    description: "A beautiful anarkali-style kurti with detailed embroidery.",
    image: {
      filename: "kurtiimage",
      url: "https://5.imimg.com/data5/SELLER/Default/2022/4/PW/JR/JP/2902620/whatsapp-image-2022-04-21-at-3-40-21-pm-500x500.jpeg",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Chikankari Work Kurti",
    description: "Lucknowi chikankari kurti with intricate thread work.",
    image: {
      filename: "kurtiimage",
      url: "https://chikankalakaari.com/cdn/shop/files/AaliyaModalChikankariKurti-Wine-Front.jpg?v=1702803175",
    },
    price: 1499,
stock:10,
  },
  {
    title: "Silk Festive Kurti",
    description:
      "A luxurious silk kurti with golden embroidery, perfect for festive occasions.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSofRHnyVxZ39BL1ifYkhjZMIbw_l7kyq_Sjg&s",
    },
    price: 2299,
stock:10,
  },
  {
    title: "Casual Rayon Kurti",
    description: "A comfortable and breathable rayon kurti for everyday use.",
    image: {
      filename: "kurtiimage",
      url: "https://images.wholesalesalwar.com/2024y/February/47913/Blue-Rayon-Casual%20Wear-Printed-Kurti%20With%20Palazzo-LUCAYA8-1804.jpg",
    },
    price: 1299,
stock:10,
  },
  {
    title: "Indo-Western Kurti",
    description:
      "A fusion-style kurti with modern cuts and traditional prints.",
    image: {
      filename: "kurtiimage",
      url: "https://5.imimg.com/data5/TestImages/FW/TJ/PO/SELLER-53637229/indo-western-kurti.jpg",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Georgette Layered Kurti",
    description:
      "A stylish georgette kurti with layered design and beautiful drapes.",
    image: {
      filename: "kurtiimage",
      url: "https://5.imimg.com/data5/HC/SY/MY-3877854/double-layer-kurti-for-ladies-in-rayon.jpg",
    },
    price: 1899,
stock:10,
  },
  {
    title: "Handloom Cotton Kurti",
    description:
      "Handloom cotton kurti with traditional motifs, perfect for summers.",
    image: {
      filename: "kurtiimage",
      url: "https://images.cbazaar.com/images/blended-cotton-handloom-long-kurti-with-collard-neck-and-three-quarter-sleeve-krcek659-u.jpg",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Printed A-Line Kurti",
    description: "A lightweight and stylish A-line kurti with a trendy print.",
    image: {
      filename: "kurtiimage",
      url: "https://sutionline.in/cdn/shop/files/65501716030416_1b069118-b075-4ef2-929b-0658508b5e22.webp?v=1721220548&width=1200",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Tunic Style Kurti",
    description:
      "Western-style tunic kurti, ideal for office and casual outings.",
    image: {
      filename: "kurtiimage",
      url: "https://www.textileinfomedia.com/img/esup/bella-tunic-style-full-flair-kurti-with-belt-full.jpeg",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Cotton Printed Kurti",
    description:
      "A stylish cotton kurti with floral print, perfect for casual wear.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTDHRfSHuAY_4PCaovckIJax7e7dyuaiNAgQ&s",
    },
    price: 999,
stock:10,
  },
  {
    title: "Embroidered Anarkali Kurti",
    description: "A beautiful anarkali-style kurti with detailed embroidery.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHjtlA_jBSH_91c97yWtxvrGN0igQQdmOiiA&s",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Chikankari Work Kurti",
    description: "Lucknowi chikankari kurti with intricate thread work.",
    image: {
      filename: "kurtiimage",
      url: "https://inshacreationsnx.com/cdn/shop/files/1------105180-Copy.jpg?v=1698401385&width=720",
    },
    price: 1499,
stock:10,
  },
  {
    title: "Silk Festive Kurti",
    description:
      "A luxurious silk kurti with golden embroidery, perfect for festive occasions.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYo1srdod1tAJQp_psFdgwjwJ3FVyvJdlhWg&s",
    },
    price: 2299,
stock:10,
  },
  {
    title: "Casual Rayon Kurti",
    description: "A comfortable and breathable rayon kurti for everyday use.",
    image: {
      filename: "kurtiimage",
      url: "https://images.jdmagicbox.com/quickquotes/images_main/-09vsqrby.jpg",
    },
    price: 1299,
stock:10,
  },
  {
    title: "Indo-Western Kurti",
    description:
      "A fusion-style kurti with modern cuts and traditional prints.",
    image: {
      filename: "kurtiimage",
      url: "https://5.imimg.com/data5/HS/VN/MY-45443649/kumb-5-nx-sparrow-wholesaleprice-1050-b-500x500.jpg",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Georgette Layered Kurti",
    description:
      "A stylish georgette kurti with layered design and beautiful drapes.",
    image: {
      filename: "kurtiimage",
      url: "https://5.imimg.com/data5/HC/SY/MY-3877854/double-layer-kurti-for-ladies-in-rayon.jpg",
    },
    price: 1899,
stock:10,
  },
  {
    title: "Handloom Cotton Kurti",
    description:
      "Handloom cotton kurti with traditional motifs, perfect for summers.",
    image: {
      filename: "kurtiimage",
      url: "https://images.cbazaar.com/images/blended-cotton-handloom-long-kurti-with-collard-neck-and-three-quarter-sleeve-krcek659-u.jpg",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Printed A-Line Kurti",
    description: "A lightweight and stylish A-line kurti with a trendy print.",
    image: {
      filename: "kurtiimage",
      url: "https://assets.ajio.com/medias/sys_master/root/20231004/Y9MK/651d3e1bafa4cf41f5242f9b/-473Wx593H-466664366-cream-MODEL.jpg",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Tunic Style Kurti",
    description:
      "Western-style tunic kurti, ideal for office and casual outings.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_4v2qUydEWL8VmJx7zQYtTGsC5nZeOVqSqA&s",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Cotton Printed Kurti",
    description:
      "A stylish cotton kurti with floral print, perfect for casual wear.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkf0l9jhuXoNVhgHRKSxeyGkTmjTZK7QnaHQ&s",
    },
    price: 999,
stock:10,
  },
  {
    title: "Embroidered Anarkali Kurti",
    description: "A beautiful anarkali-style kurti with detailed embroidery.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlCx7EgKLFmhaz2nCO6d3waYfwkuoemanNCA&s",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Chikankari Work Kurti",
    description: "Lucknowi chikankari kurti with intricate thread work.",
    image: {
      filename: "kurtiimage",
      url: "https://ethenika.com/cdn/shop/files/IMG-20230613-WA0603.jpg?v=1694859143",
    },
    price: 1499,
stock:10,
  },
  {
    title: "Silk Festive Kurti",
    description:
      "A luxurious silk kurti with golden embroidery, perfect for festive occasions.",
    image: {
      filename: "kurtiimage",
      url: "https://sareesbazaar.com/cdn/shop/products/SB73_AayaaV5_3008.jpg?v=1741265224",
    },
    price: 2299,
stock:10,
  },
  {
    title: "Casual Rayon Kurti",
    description: "A comfortable and breathable rayon kurti for everyday use.",
    image: {
      filename: "kurtiimage",
      url: "https://peachmode.com/cdn/shop/products/mauve-casual-wear-embroidered-heavy-rayon-kurti-palazzo-set-peachmode-1.jpg?v=1669034533",
    },
    price: 1299,
stock:10,
  },
  {
    title: "Indo-Western Kurti",
    description:
      "A fusion-style kurti with modern cuts and traditional prints.",
    image: {
      filename: "kurtiimage",
      url: "https://i.pinimg.com/736x/55/55/d4/5555d4cca7a89ad9db7fe4e6688a5668.jpg",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Georgette Layered Kurti",
    description:
      "A stylish georgette kurti with layered design and beautiful drapes.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBU-5lVi4tS5O5ci9X9gwpSRrbrM2MRLPO-w&s",
    },
    price: 1899,
stock:10,
  },
  {
    title: "Handloom Cotton Kurti",
    description:
      "Handloom cotton kurti with traditional motifs, perfect for summers.",
    image: {
      filename: "kurtiimage",
      url: "https://images.cbazaar.com/images/blended-cotton-handloom-long-kurti-with-collard-neck-and-three-quarter-sleeve-krcek659-u.jpg",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Printed A-Line Kurti",
    description: "A lightweight and stylish A-line kurti with a trendy print.",
    image: {
      filename: "kurtiimage",
      url: "https://assets2.andaazfashion.com/media/catalog/product/c/o/cotton-white-floral-printed-a-line-kurti-lkv002837-1.jpg",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Tunic Style Kurti",
    description:
      "Western-style tunic kurti, ideal for office and casual outings.",
    image: {
      filename: "kurtiimage",
      url: "https://www.wholesaletextile.in/product-img/Blue-Hills-Show-Off-Vol-3-Tuni3-1671533509.jpeg",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Cotton Printed Kurti",
    description:
      "A stylish cotton kurti with floral print, perfect for casual wear.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYRuEE2Y_Ja5SrmEVnlZzv2-zyT3vsyFCP_Q&s",
    },
    price: 999,
stock:10,
  },
  {
    title: "Embroidered Anarkali Kurti",
    description: "A beautiful anarkali-style kurti with detailed embroidery.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo80U5X7jBkhC283LUXN6Q2orOTwFbsYQzBw&s",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Chikankari Work Kurti",
    description: "Lucknowi chikankari kurti with intricate thread work.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8Dp3_usOA1eQp-hzNcTnSBCeRAHt8zr2QCA&s",
    },
    price: 1499,
stock:10,
  },
  {
    title: "Silk Festive Kurti",
    description:
      "A luxurious silk kurti with golden embroidery, perfect for festive occasions.",
    image: {
      filename: "kurtiimage",
      url: "https://www.royalexport.in/product-img/elegant-lavender-3-piece-kurti6-1737874929.jpg",
    },
    price: 2299,
stock:10,
  },
  {
    title: "Casual Rayon Kurti",
    description: "A comfortable and breathable rayon kurti for everyday use.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNk2J22ilQ8Gruel9KhBfowHji71QLsu1dnA&s",
    },
    price: 1299,
stock:10,
  },
  {
    title: "Indo-Western Kurti",
    description:
      "A fusion-style kurti with modern cuts and traditional prints.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2fjQ4mlOBm7z6mc8QuCxB6fYaQangUgCfjQ&s",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Georgette Layered Kurti",
    description:
      "A stylish georgette kurti with layered design and beautiful drapes.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBU-5lVi4tS5O5ci9X9gwpSRrbrM2MRLPO-w&s",
    },
    price: 1899,
stock:10,
  },
  {
    title: "Handloom Cotton Kurti",
    description:
      "Handloom cotton kurti with traditional motifs, perfect for summers.",
    image: {
      filename: "kurtiimage",
      url: "https://img.thecdn.in/297573/SKU-7440_0-1727358430893.jpg?width=600&format=webp",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Printed A-Line Kurti",
    description: "A lightweight and stylish A-line kurti with a trendy print.",
    image: {
      filename: "kurtiimage",
      url: "https://assets2.andaazfashion.com/media/catalog/product/c/o/cotton-white-floral-printed-a-line-kurti-lkv002837-1.jpg",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Tunic Style Kurti",
    description:
      "Western-style tunic kurti, ideal for office and casual outings.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCl1X1U6aRe7RJav4fWN-uK_FnXO92fnwUXg&s",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Cotton Printed Kurti",
    description:
      "A stylish cotton kurti with floral print, perfect for casual wear.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIpXQTrsA6C9tvFq5GOAl973UAZB28-j1xBQ&s",
    },
    price: 999,
stock:10,
  },
  {
    title: "Embroidered Anarkali Kurti",
    description: "A beautiful anarkali-style kurti with detailed embroidery.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvqHypb52vMZpt2G0eI5skJKh2955jJQ9OuQ&s",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Chikankari Work Kurti",
    description: "Lucknowi chikankari kurti with intricate thread work.",
    image: {
      filename: "kurtiimage",
      url: "https://thechikanlabel.com/cdn/shop/files/41a_2b0a1a24-be2a-4ecb-806f-342ca5da8c43.jpg?v=1684586178",
    },
    price: 1499,
stock:10,
  },
  {
    title: "Silk Festive Kurti",
    description:
      "A luxurious silk kurti with golden embroidery, perfect for festive occasions.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQIaShkY5jcbldyiuvcHcWrNzh5MA1uMvowQ&s",
    },
    price: 2299,
stock:10,
  },
  {
    title: "Casual Rayon Kurti",
    description: "A comfortable and breathable rayon kurti for everyday use.",
    image: {
      filename: "kurtiimage",
      url: "https://5.imimg.com/data5/SELLER/Default/2023/12/366631283/BL/IP/FN/146474158/casual-rayon-kurti-500x500.jpg",
    },
    price: 1299,
stock:10,
  },
  {
    title: "Indo-Western Kurti",
    description:
      "A fusion-style kurti with modern cuts and traditional prints.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2fjQ4mlOBm7z6mc8QuCxB6fYaQangUgCfjQ&s",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Georgette Layered Kurti",
    description:
      "A stylish georgette kurti with layered design and beautiful drapes.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBU-5lVi4tS5O5ci9X9gwpSRrbrM2MRLPO-w&s",
    },
    price: 1899,
stock:10,
  },
  {
    title: "Handloom Cotton Kurti",
    description:
      "Handloom cotton kurti with traditional motifs, perfect for summers.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCMUlYr2JgpbCik08EXtFV-YbDzzK1GK8MMw&s",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Printed A-Line Kurti",
    description: "A lightweight and stylish A-line kurti with a trendy print.",
    image: {
      filename: "kurtiimage",
      url: "https://m.media-amazon.com/images/I/914Ak8TNXxL._AC_UY1100_.jpg",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Tunic Style Kurti",
    description:
      "Western-style tunic kurti, ideal for office and casual outings.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5pYRnu8q7MDZeHaatPHv1qqqyWmxb7ZNVSw&s",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Cotton Printed Kurti",
    description:
      "A stylish cotton kurti with floral print, perfect for casual wear.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6k-J9_fXqNFxVO1-LBTUEDw1eoGFBLDsERQ&s",
    },
    price: 999,
stock:10,
  },
  {
    title: "Embroidered Anarkali Kurti",
    description: "A beautiful anarkali-style kurti with detailed embroidery.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVqnc_w8ScLDFQIthibqybiUs5ZyFmw6AKCg&s",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Chikankari Work Kurti",
    description: "Lucknowi chikankari kurti with intricate thread work.",
    image: {
      filename: "kurtiimage",
      url: "https://chikankaar.com/cdn/shop/files/rn-image_picker_lib_temp_ceb4a10d-2f67-4433-b936-6a5919e42a31.jpg?v=1704529696",
    },
    price: 1499,
stock:10,
  },
  {
    title: "Silk Festive Kurti",
    description:
      "A luxurious silk kurti with golden embroidery, perfect for festive occasions.",
    image: {
      filename: "kurtiimage",
      url: "https://pictures.kartmax.in/live/inside/800x800/sites/9s145MyZrWdIAwpU0JYS/product-images/red_and_beige_silk_kurti_set_for_festive_1734584543anv_1746_3.jpg",
    },
    price: 2299,
stock:10,
  },
  {
    title: "Casual Rayon Kurti",
    description: "A comfortable and breathable rayon kurti for everyday use.",
    image: {
      filename: "kurtiimage",
      url: "https://www.ethnicrang.in/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-10-at-5.24.23-PM-2-570x855.jpeg",
    },
    price: 1299,
stock:10,
  },
  {
    title: "Indo-Western Kurti",
    description:
      "A fusion-style kurti with modern cuts and traditional prints.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb6yRdvPoS4pEHaYyw8Z6updybIHvja-sOjg&s",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Georgette Layered Kurti",
    description:
      "A stylish georgette kurti with layered design and beautiful drapes.",
    image: {
      filename: "kurtiimage",
      url: "https://www.jhanvifashions.com/wp-content/uploads/2021/12/Pink-Multi-Shaded-Georgette-Kurti-XL-1.jpg",
    },
    price: 1899,
stock:10,
  },
  {
    title: "Handloom Cotton Kurti",
    description:
      "Handloom cotton kurti with traditional motifs, perfect for summers.",
    image: {
      filename: "kurtiimage",
      url: "https://southloom.com/cdn/shop/files/b1_b5724bb2-81ad-4e32-931e-4a1cd5254685.jpg?v=1735639808",
    },
    price: 1599,
stock:10,
  },
  {
    title: "Printed A-Line Kurti",
    description: "A lightweight and stylish A-line kurti with a trendy print.",
    image: {
      filename: "kurtiimage",
      url: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQN1ljt4NbxjwgzuZBEUOJrcLjkLYjcuf3J_2iJsJVp-oFBhMyR7NYnJX_FjaXkCvT1ST64LR8b4ARaGYNQBUtyN9pD7sS_mK9ZfV9VOSg",
    },
    price: 1399,
stock:10,
  },
  {
    title: "Tunic Style Kurti",
    description:
      "Western-style tunic kurti, ideal for office and casual outings.",
    image: {
      filename: "kurtiimage",
      url: "https://textilebuzz.b-cdn.net/image/catalog/23-05-29/gown-wholesaler-2433322c85d25a6d8354a09ed315ff99.jpeg",
    },
    price: 1399,
stock:10,
  },
];
module.exports = { data: sampleListing };

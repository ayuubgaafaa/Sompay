/* products-data.js — central product data for Laki Store */
const LAKI_PRODUCTS = [
  {
    id: 'collagen',
    name: '14-in-1 Vital Glow Collagen',
    price: 3200,
    description: 'Collagen Type I, II, III, V & X oo lagu daray Biotin, Keratin iyo Hyaluronic Acid — maqaarkaaga, timaha iyo ciddiyaha si dabiici ah u soo nooleeya. 90 kaabsulad oo veggie ah, natiijo la taaban karo.',
    images: ['assets/images/collagen/1.png','assets/images/collagen/2.png','assets/images/collagen/3.png','assets/images/collagen/4.png']
  },
  {
    id: 'pcos-tea',
    name: 'PCOS Spearmint Balance Tea',
    price: 1800,
    description: 'Shaah dabiici ah oo caawiya isu dheelitirka hormoonnada, taageera dhalmada iyo ku hagaajiya wareegga caadada bille kasta. 10 tea bag, 100% dabiici ah.',
    images: ['assets/images/pcos-tea/1.png','assets/images/pcos-tea/2.png','assets/images/pcos-tea/3.png']
  },
  {
    id: 'hair-growth',
    name: 'Hair Growth Accelerator',
    price: 3500,
    description: 'Taageera 4-da marxaladood ee koritaanka timaha, natiijo laga bilaabo 3 toddobaad. Waxaa la heli karaa Soft Chews ama Vegetable Capsules.',
    images: ['assets/images/hair-growth/1.png','assets/images/hair-growth/2.png','assets/images/hair-growth/3.png','assets/images/hair-growth/4.png','assets/images/hair-growth/5.png']
  },
  {
    id: 'prime-test',
    name: 'Prime Test Testosterone Booster',
    price: 2900,
    description: 'Kordhi tamartaada, adkaanshaha iyo xoogaaga maalin kasta. Formula dabiici ah oo lagu talo galay ragga firfircoon ee doonaya natiijo dhab ah.',
    images: ['assets/images/prime-test/1.png','assets/images/prime-test/2.png','assets/images/prime-test/3.png','assets/images/prime-test/4.png']
  },
  {
    id: 'ginseng-tea',
    name: 'Ginseng Five Treasure Tea',
    price: 2200,
    description: 'Isku darka Ginseng, Goji, Red Dates iyo Maca — shaah dabiici ah oo kordhiya tamarta, sonkorta bilaash ah, kafeen la\'aan. 25 tea bag.',
    images: ['assets/images/ginseng-tea/1.png','assets/images/ginseng-tea/2.png','assets/images/ginseng-tea/3.png','assets/images/ginseng-tea/4.png','assets/images/ginseng-tea/5.png','assets/images/ginseng-tea/6.png']
  },
  {
    id: 'hismiles',
    name: 'HiSmiles Teeth Colour Corrector',
    price: 2600,
    description: 'Serum dhaqso leh oo ilkahaaga ka dhiga kuwo dhalaalaya daqiiqado gudahood — sirta dhalanteed ee ilko cadaan la muuqda! Isticmaal maalin kasta 2 jeer, natiijo laga arko toddobaad kowaad.',
    images: ['assets/images/hismiles/1.png','assets/images/hismiles/2.png','assets/images/hismiles/3.png','assets/images/hismiles/4.png','assets/images/hismiles/5.png']
  }
];

function getProductById(id){
  return LAKI_PRODUCTS.find(function(p){ return p.id === id; });
}

import type { Category } from './types';

export const cats: Category[] = [
  {
    id: 'bbq', tr: 'Izgara · Şişler', nl: 'Tafelbarbecue',
    img: 'https://adresrestaurant.nl/wp-content/uploads/2021/01/882x568_img1.jpg', ghost: 'BBQ',
    note: 'Alle grilltafels worden standaard geserveerd met de BBQ-Tafel Tapas Mix. Deze wordt automatisch toegevoegd aan uw bestelling.',
    groups: [
      {
        label: 'Şişler · Spiesjes', items: [
          ['Adana Kebab', 'Hete gekruide lams- / rundergehakt spies', '11,99', 'HOT'],
          ['Urfa Kebab', 'Gekruide lams- / rundergehakt spies', '11,99'],
          ['Kanat Şiş', 'Gemarineerde kipvleugels spies', '11,99'],
          ['Tavuk Şiş', 'Gemarineerde kipfilet spies', '11,99'],
          ['Kuzu Şiş', 'Lamsshashlick spies', '12,99'],
          ['Dana Şiş', 'Kalfsshashlick spies', '12,99'],
          ['Çiğer Şiş', 'Lever spies', '14,99'],
        ],
      },
      {
        label: 'Adetler · Per stuk', items: [
          ['İnegöl Köfte', 'İnegöl gekruid lams- / rundergehakt', '2,50'],
          ['Izgara Köfte', 'Gekruid lams- / rundergehakt', '3,50'],
          ['Kaşarlı Köfte', 'Gekruid lams- / rundergehakt met kaas', '3,99'],
          ['Kasap Sucuk ½', 'Halve Turkse worst', '6,99'],
          ['Dana Merguez Sosis', 'Runder merguez', '1,99'],
          ['Tavuk Göğsü', 'Gemarineerde kipfilet', '5,99'],
          ['Tavuk Pirzola', 'Gemarineerde kipkotelet', '5,99'],
        ],
      },
      {
        label: 'Aan de grilltafel', items: [
          ['BBQ-Tafel Tapas Mix', 'Een mix van koude tapas, salade, friet en brood', '19,50', 'STANDAARD'],
        ],
      },
    ],
  },
  {
    id: 'vitrine', tr: 'Vitrinden Seçmeler', nl: 'Uit de vitrine',
    img: 'https://adresrestaurant.nl/wp-content/uploads/2021/01/763x648_img1.png', ghost: 'V',
    note: 'Kies uw vlees uit de vitrine — prijzen per stuk, klaar voor de grill.',
    groups: [
      {
        label: 'Per stuk', items: [
          ['Kuzu Pirzola', 'Lamskoteletjes', '5,99'],
          ['Kuzu Külbastı', 'Speciale lamsbiefstuk', '6,99'],
          ['Dana Bonfile', 'Ossenhaas', '14,99'],
          ['Kuzu Kafes', 'Lamsrack', '16,99'],
          ['Antrikot', 'Entrecote', '19,99'],
          ['Küşleme', 'Lamshaas', '19,99'],
          ['Ribeye', 'Ribeye', '19,99'],
          ['T-Kemikli Biftek', 'T-Bone', '19,99'],
        ],
      },
      {
        label: 'Wagyu Premium', items: [
          ['Wagyu Ribeye', 'Premium wagyu — per kilo', '285,00', '', '/ kg'],
        ],
      },
    ],
  },
  {
    id: 'hoofd', tr: 'Ana Yemekler', nl: 'Hoofdgerechten',
    img: 'https://adresrestaurant.nl/wp-content/uploads/2021/01/882x568_img2.jpg', ghost: 'H',
    note: 'Alle hoofdgerechten worden geserveerd met gegrilde groente en friet.',
    groups: [
      {
        label: '', items: [
          ['Beyti Sarma', 'Kebab ingerold in lavasbrood', '21,50'],
          ['Adana Kebab', 'Hete gekruide lams- / rundergehakt', '19,99', 'HOT'],
          ['Izgara Köfte', 'Gekruid lams- / rundergehakt', '19,99'],
          ['Tavuk Şiş', 'Gemarineerde kipfilet', '19,99'],
          ['Mix Grill', 'Lamskoteletjes, köfte, kip grill, entrecote', '25,99', 'POPULAIR'],
          ['Kuzu Pirzola', 'Lamskoteletjes', '24,99'],
          ['Dana Bonfilet', 'Ossenhaas', '27,99'],
          ['Küşleme', 'Lamshaas', '27,99'],
          ['Ribeye', 'Ribeye', '27,99'],
        ],
      },
      {
        label: 'Om te delen', items: [
          ['Address Special · 2 personen', 'Köfte, lamskoteletjes, lamsshashlick, gemarineerde kipfilet, rijst, friet, salade en gegrilde groente', '52,99', 'POPULAIR'],
          ['Address Special · 3 personen', 'Köfte, lamskoteletjes, lamsshashlick, gemarineerde kipfilet, rijst, friet, salade en gegrilde groente', '74,99'],
        ],
      },
    ],
  },
  {
    id: 'burgers', tr: 'Burgerler', nl: 'Burgers', img: '/uploads/burgers.jpg', ghost: 'B',
    groups: [
      {
        label: '', items: [
          ['Angus Burger', '100 % Angus', '20,5'],
          ['Grilled Chicken Burger', 'Grilled kipburger', '14,5'],
          ['Hamburger', '100 % rundergehakt', '15,5'],
          ['Vegetarian Burger', 'Vegetarische burger', '15,5', 'VEGGIE'],
        ],
      },
    ],
  },
  {
    id: 'koude-tapas', tr: 'Soğuk Meze', nl: 'Koude tapas', img: '/uploads/cold%20tapas.jpg', ghost: 'M',
    note: 'Bij een bestelling van € 20 of meer krijgt u een tapas van het huis.',
    groups: [
      {
        label: '', items: [
          ['Antep Ezme', 'Tapenade van paprika, groene peper, peterselie en ui', '6,5', 'VEGGIE'],
          ['Haydari', 'Roomyoghurt met knoflook en tijm', '6,5', 'VEGGIE'],
          ['Muammara', 'Versgegrilde paprika’s met walnoten', '6,5', 'VEGGIE'],
          ['Babagannuş', 'Aubergine, koriander, komijn, knoflook, citroen en tahin', '6,5', 'VEGGIE'],
          ['Şakşuka', 'Gebakken aubergine met tomatensaus', '6,5', 'VEGGIE'],
          ['Humus', 'Pasta van kikkererwten, sesamzaadpasta, citroen, knoflook, komijn en kruiden', '6,5', 'VEGGIE'],
          ['Piyaz', 'Turkse witte bonensalade', '6,5', 'VEGGIE'],
          ['Cacık', 'Yoghurt met knoflook en komkommer', '5', 'VEGGIE'],
          ['Sumaklı Soğan', 'Uien met sumak', '4,5', 'VEGGIE'],
          ['Turşu', 'Turkse tafelzuren', '4', 'VEGGIE'],
          ['Soğuk Meze Tepsisi', 'Een mix van koude Turkse tapas', '22,5', 'DELEN'],
        ],
      },
    ],
  },
  {
    id: 'warme-tapas', tr: 'Sıcak Meze', nl: 'Warme tapas & snacks',
    img: 'https://adresrestaurant.nl/wp-content/uploads/2021/01/882x568_img3.jpg', ghost: 'S',
    groups: [
      {
        label: 'Aperatif Snacks', items: [
          ['Sigara Böreği', 'Deegrol gevuld met feta kaas', '6,5'],
          ['Çıtır Tavuk Pane', 'Gepaneerde gebakken kipfilet met samurai saus', '11,5'],
          ['Aperatif Mix', 'Een mix van snacks', '19,5', 'DELEN'],
          ['Kalamar', 'Gefrituurde calamaris met mayonaise', '8,5'],
          ['Peynirli Suflé', 'Kaassoufflés — 6 stuks', '8,5'],
          ['Bitterballen', '6 stuks', '8,5'],
        ],
      },
      {
        label: 'Warme tapas', items: [
          ['Kaşarlı Mantar', 'Champignons met kaas', '1,5', '', 'p.st.'],
          ['Kuşkonmaz', 'Asperges', '1,5', '', 'p.st.'],
          ['Hellim Peyniri', 'Halloumi kaas', '7'],
          ['Patlıcan', 'Gegrilde aubergine', '3', '', 'p.st.'],
          ['İçli Köfte', 'Bulgurkroket gevuld met gehakt', '2,5', '', 'p.st.'],
        ],
      },
    ],
  },
  {
    id: 'salades', tr: 'Salatalar', nl: 'Salades', img: '/uploads/salade.jpg', ghost: 'SA',
    groups: [
      {
        label: '', items: [
          ['Çoban Salata', 'Fijngesneden herdersalade met tomaat, komkommer, uien, groene peper en peterselie', '11,5', 'VEGGIE'],
          ['Gavurdağı', 'Salade met tomaat en kruiden, feta kaas met walnoten', '12,5', 'VEGGIE'],
          ['Mevsim Salata', 'Seizoenssalade', '10,5', 'VEGGIE'],
          ['Sezar Salata', 'Caesar salade', '12,5'],
          ['Niçuaz Salata', 'Tonijnsalade', '13,5'],
        ],
      },
    ],
  },
  {
    id: 'soep', tr: 'Çorbalar', nl: 'Soepen', img: '/uploads/soup.jpg', ghost: 'Ç',
    groups: [
      {
        label: '', items: [
          ['Mercimek', 'Linzensoep', '5,5', 'VEGGIE'],
          ['Kelle-Paça', 'Lamsvleessoep', '6'],
        ],
      },
    ],
  },
  {
    id: 'extras', tr: 'Extra’s', nl: 'Bijgerechten', img: '/uploads/side%20dishes.jpg', ghost: 'E',
    groups: [
      {
        label: '', items: [
          ['Pirinç Pilavı', 'Rijst', '3', 'VEGGIE'],
          ['Patates Kızartması', 'Friet', '3', 'VEGGIE'],
          ['Cajun', 'Cajun wedges', '4', 'VEGGIE'],
          ['Bulgur Pilavı', 'Bulgur rijst', '3,5', 'VEGGIE'],
        ],
      },
    ],
  },
  {
    id: 'desserts', tr: 'Tatlılar', nl: 'Desserts',
    img: 'https://adresrestaurant.nl/wp-content/uploads/2021/01/882x568_img4.jpg', ghost: 'T',
    groups: [
      {
        label: 'Uit de keuken', items: [
          ['Sıcak Çikolatalı Suflé', 'Warme chocoladesoufflé met vanille-ijs', '10,5', 'POPULAIR'],
          ['Künefe', 'In de oven gebakken engelenhaarnestjes gevuld met mozzarella, afgeblust met honingsiroop', '7,5', 'POPULAIR'],
          ['Baklava', 'Laagjes filodeeg gevuld met pistache, afgeblust met honingsiroop', '6'],
          ['Havuç Dilimi Baklava', 'Laagjes filodeeg gevuld met pistache, afgeblust met honingsiroop', '6,5'],
          ['Katmer', 'Ragfijn deeg gevuld met pistache, gezoet met honingsiroop', '8,5'],
          ['Sütlaç', 'Turkse rijstpudding', '6'],
          ['Kazandibi', 'Gekaramelliseerde Turkse melkpudding', '5,5'],
          ['Dondurma', 'IJs — 3 bolletjes, keuze uit chocolade, aardbei, vanille en banaan', '5'],
          ['Casata', 'IJstaart', '8,5'],
        ],
      },
      {
        label: 'Uit de vitrine', items: [
          ['Cheesecake Framboos / Lemon', '', '7,5'],
          ['Cheesecake Lotus / Oreo / Toffifee', '', '7,95'],
          ['Redvelvet', '', '7,95'],
          ['San Sebastian', 'Baskische cheesecake', '7,5'],
          ['Tiramisu', '', '7,95'],
          ['Triliçe', 'Drie-melken cake', '6,5'],
        ],
      },
      {
        label: 'Om te delen', items: [
          ['Fruitschaal · 2 personen', '', '19,95'],
          ['Fruitschaal · 3 personen', '', '29,95'],
          ['Fruitschaal · 4 personen', '', '39,95'],
        ],
      },
    ],
  },
  {
    id: 'bar', tr: 'Mojito · Smoothie · Shake', nl: 'Mocktails & shakes',
    img: '/uploads/mocktails%20and%20shakes.jpg', ghost: 'MO',
    groups: [
      {
        label: 'Mojito’s — alcoholvrij', items: [
          ['Aardbei Mojito', '', '7,5'],
          ['Blue Address Mojito', '', '6,95', 'HUIS'],
          ['Bubble Gum Mojito', '', '6,95'],
          ['Frozen Fruit', '', '7,5'],
          ['Munt Mojito', '', '6,95'],
          ['Peach Mojito', '', '6,95'],
          ['Pina Colada', '', '7,5'],
          ['Pinacolada Mojito', '', '6,95'],
          ['Rainbow Mojito', '', '7,5'],
          ['RedBull Mojito', '', '7,5'],
          ['Watermeloen Mojito', '', '6,95'],
        ],
      },
      {
        label: 'Smoothies', items: [
          ['Aardbei Smoothie', '', '6,75'],
          ['Fruit Mix', '', '6,75'],
        ],
      },
      {
        label: 'Milkshakes & frappuccino', items: [
          ['Aardbei Milkshake', '', '6,95'],
          ['Chocolade Milkshake', '', '6,95'],
          ['Pistache Milkshake', '', '6,95'],
          ['Vanille Milkshake', '', '6,95'],
          ['IJs Frappuccino Caramel', '', '6,5'],
          ['Vanille Frappuccino', '', '6,5'],
        ],
      },
    ],
  },
  {
    id: 'koud', tr: 'Soğuk İçecekler', nl: 'Koude dranken', img: '/uploads/cold%20drinks.jpg', ghost: 'K',
    groups: [
      {
        label: '', items: [
          ['Appelsap / Ayran', '', '3,25'], ['Chocolademelk', '', '3,25'], ['Cola / Cola Zero', '', '3,25'],
          ['Cream Soda', '', '3,25'], ['Fanta Cassis / Exotic', '', '3,00'], ['Fernandes', '', '3,25'],
          ['Ginger Ale', '', '3,25'], ['Hawai', '', '3,25'], ['Ice Tea Green', '', '3,25'],
          ['Ice Tea Peach', '', '3,25'], ['Ice Tea Sparkling', '', '3,25'], ['Jus d’orange', '', '3,25'],
          ['Poms', '', '3,00'], ['Redbull', '', '3,95'], ['Spa Blauw / Rood', '', '3,00'],
          ['Spa Blauw Groot', '', '6,50'], ['Spa Rood Groot', '', '6,50'], ['Sprite', '', '3,00'],
          ['Uludağ Beyaz', '', '3,00'], ['Uludağ Portakal', '', '3,00'], ['Kızılay Karpuz Çilek', '', '3,25'],
          ['Kızılay Sade / Limon', '', '2,50'], ['Bitter Lemon', '', '2,50'],
        ],
      },
    ],
  },
  {
    id: 'warm', tr: 'Sıcak İçecekler', nl: 'Warme dranken', img: '/uploads/hot%20drink.jpg', ghost: 'W',
    groups: [
      {
        label: 'Koffie', items: [
          ['Espresso', '', '2,95'], ['Dubbele Espresso', '', '3,75'], ['Café Crema', '', '3,25'],
          ['Americano', '', '3,25'], ['Koffie Verkeerd', '', '3,75'], ['Cappuccino', '', '3,75'],
          ['Latte Macchiato', '', '3,75'], ['Turkse Koffie', '', '3,00'],
        ],
      },
      {
        label: 'Thee & chocolade', items: [
          ['Küçük Çay', 'Turkse thee, klein', '2'], ['Büyük Çay', 'Turkse thee, groot', '3,25'],
          ['Gemberthee', '', '3,95'], ['Munt thee', '', '3,50'], ['Theezakjes', '', '2,95'],
          ['Warme Chocolademelk', '', '3,50'],
        ],
      },
    ],
  },
];

export const num = (p: string) => parseFloat(String(p).replace('.', '').replace(',', '.')) || 0;
export const money = (n: number) => '€ ' + n.toFixed(2).replace('.', ',');
export const countItems = (c: Category) => c.groups.reduce((n, g) => n + g.items.length, 0);

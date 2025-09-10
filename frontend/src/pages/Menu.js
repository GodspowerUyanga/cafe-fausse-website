import React from 'react';
import './Menu.css';

const menuItems = {
  Starters: [
  {
    name: 'Bruschetta',
    price: '$8.50',
    description: 'Fresh tomatoes, basil, olive oil, and toasted baguette slices.',
    image: 'https://images.unsplash.com/photo-1464347744102-11db6282f854?crop=entropy&cs=tinysrgb&fit=crop&w=400&q=80' 
  },
    {
    name: 'Caesar Salad',
    price: '$9.00',
    description: 'Crisp romaine with homemade Caesar dressing.',
    image: 'https://www.themediterraneandish.com/wp-content/uploads/2024/04/The-Mediterranean-Dish-Caesar-Salad-LEAD-7.jpg'
  },
   { 
      name: 'Suya Skewers', 
      price: '$8.50', 
      description: 'Spicy Nigerian beef skewers, grilled to perfection.', 
      image: 'https://www.dashofjazz.com/wp-content/uploads/2025/06/Dash-of-Jazz-Oven-Baked-Suya-6.jpg'
    },
    { 
      name: 'Puff-Puff', 
      price: '$8', 
      description: 'Golden fried dough balls, a sweet African classic.', 
      image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=crop&w=400&q=80'
    },
    { 
      name: 'Spring Rolls', 
      price: '$9', 
      description: 'Crispy rolls filled with vegetables and spices.', 
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?crop=entropy&cs=tinysrgb&fit=crop&w=400&q=80'
    },
    { 
      name: 'Plantain Chips', 
      price: '$7', 
      description: 'Crunchy fried plantain slices seasoned with salt.', 
      image: 'https://www.foodandwine.com/thmb/_MQw4TGJ9dR7nvmMayhjIhdqwwM%3D/1500x0/filters%3Ano_upscale%28%29%3Amax_bytes%28150000%29%3Astrip_icc%28%29/Plantain-Chips-FT-RECIPE0623-24212663ea004a3eaccd777221489165.jpg'
    },
  ],
  "Main Courses": [
      {
    name: 'Grilled Salmon',
    price: '$22.00',
    description: 'Served with lemon butter sauce and seasonal vegetables.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=crop&w=400&q=80'
  },
  {
    name: 'Ribeye Steak',
    price: '$28.00',
    description: '12 oz prime cut with garlic mashed potatoes.',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?crop=entropy&cs=tinysrgb&fit=crop&w=400&q=80'
  },
  {
    name: 'Vegetable Risotto',
    price: '$18.00',
    description: 'Creamy Arborio rice with wild mushrooms.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?crop=entropy&cs=tinysrgb&fit=crop&w=400&q=80'
  },
    { 
      name: 'Jollof Rice with Chicken', 
      price: '$18', 
      description: 'Classic West African dish with tomato rice and grilled chicken.', 
      image: 'https://www.africanbites.com/wp-content/uploads/2015/03/IMG_2936-4.jpg'
    },
    { 
      name: 'Egusi Soup', 
      price: '$20', 
      description: 'Melon seed soup with vegetables and tender meat.', 
      image: 'https://www.africanbites.com/wp-content/uploads/2022/03/a-bowl-of-egusi-soup-with-plantains-in-the-background.jpg'
    },
    { 
      name: 'Grilled Salmon', 
      price: '$25', 
      description: 'Fresh salmon fillet with a zesty lemon sauce.', 
      image: 'https://thelemonbowl.com/wp-content/uploads/2019/07/Healthy-Grilled-Salmon-Recipe.jpg'
    },
    { 
      name: 'Pasta Primavera', 
      price: '$22', 
      description: 'Creamy pasta with fresh seasonal vegetables.', 
      image: 'https://familystylefood.com/wp-content/uploads/2023/05/Pasta-Primavera-bowl.jpg'
    },
  ],
  Desserts: [
      {
    name: 'Tiramisu',
    price: '$7.50',
    description: 'Classic Italian dessert with mascarpone.',
    image: 'https://mediterraneantaste.com/wp-content/uploads/2023/11/tiramisu-4583.jpg'
     },
    {
    name: 'Cheesecake',
    price: '$7.00',
    description: 'Creamy cheesecake with berry compote.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?crop=entropy&cs=tinysrgb&fit=crop&w=400&q=80'
    },

    { 
      name: 'Chin Chin', 
      price: '$8', 
      description: 'Crispy fried dough treats popular across West Africa.', 
      image: 'https://www.seriouseats.com/thmb/djGjGVNbXyMb6r_Rm8qfj4yctMM%3D/1500x0/filters%3Ano_upscale%28%29%3Amax_bytes%28150000%29%3Astrip_icc%28%29/20220822-ChinChinMaureen-Celestine-20_1-00ad72b42c61430cb47dc958671a395f.JPG'
    },
    { 
      name: 'Cheesecake', 
      price: '$10', 
      description: 'Smooth and creamy cheesecake with berry topping.', 
      image: 'https://theseasidebaker.com/wp-content/uploads/2019/03/Triple-Berry-Cheesecake-8.jpg'
    },
    { 
      name: 'Chocolate Cake', 
      price: '$11', 
      description: 'Decadent chocolate cake with rich ganache.', 
      image: 'https://richanddelish.com/wp-content/uploads/2023/06/cake-with-ganache-frosting.jpg'
    },
  ],
  Beverages: [
    {
    name: 'Red Wine (Glass)',
    price: '$10.00',
    description: 'A selection of Italian reds.',
    image: 'https://vinepair.com/wp-content/uploads/2023/04/a-visual-guide-to-northern-italys-light-bodied-reds-card-375x450.jpg'
  },
  {
    name: 'White Wine (Glass)',
    price: '$9.00',
    description: 'Crisp and refreshing.',
    image: 'https://www.domusvini.eu/wp-content/uploads/2023/11/white-wine.jpeg'
  },
  {
    name: 'Craft Beer',
    price: '$6.00',
    description: 'Local artisan brews.',
    image: 'https://njoycostabrava.com/wp-content/uploads/2025/01/njoy-costa-brava-searching-for-catalan-craft-beers-la-pirata-brewing-1024x614.jpg'
  },
  {
    name: 'Espresso',
    price: '$3.00',
    description: 'Strong and aromatic.',
    image: 'https://thumbs.dreamstime.com/b/strong-aromatic-espresso-coffee-27666243.jpg'
  },
    { 
      name: 'Cappuccino', 
      price: '$6', 
      description: 'Rich espresso with frothy milk.', 
      image: 'https://www.bunsenburnerbakery.com/wp-content/uploads/2016/06/easy-tiramisu-square-29-720x720.jpg'
    },
    { 
      name: 'Zobo Drink', 
      price: '$5', 
      description: 'Refreshing hibiscus tea, a Nigerian favorite.', 
      image: 'https://miro.medium.com/1%2Al--VzWHOe-_5pcqIb8t9kA.jpeg'
    },
    { 
      name: 'Fresh Orange Juice', 
      price: '$5', 
      description: 'Natural, freshly squeezed orange juice.', 
      image: 'https://www.kitchentreaty.com/wp-content/uploads/2025/03/fresh-squeezed-orange-juice-2.jpg'
    },
    { 
      name: 'Iced Coffee', 
      price: '$5', 
      description: 'Chilled coffee served over ice for a refreshing sip.', 
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?crop=entropy&cs=tinysrgb&fit=crop&w=400&q=80'
    },
  ],
};

function Menu() {
  return (
    <section className="menu-section">
      <h2 className="menu-title">Café Fausse Menu</h2>
      {Object.entries(menuItems).map(([category, items]) => (
        <div key={category} className="menu-category">
          <h3 className="category-title">{category}</h3>
          <div className="menu-grid">
            {items.map((item, index) => (
              <div className="menu-item" key={index}>
                <img className="menu-image" src={item.image} alt={item.name} />
                <h4>{item.name}</h4>
                <p className="menu-description">{item.description}</p>
                <span className="menu-price">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Menu;

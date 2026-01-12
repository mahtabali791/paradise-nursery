import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Check if item is in cart
  const isItemInCart = (itemId) => {
    return cartItems.some((item) => item.id === itemId);
  };

  // Add to cart handler
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  // Plant categories with 6 plants each
  const plantCategories = [
    {
      category: "Air Purifying Plants",
      plants: [
        {
          id: 1,
          name: "Snake Plant",
          price: 25,
          image:
            "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_640.jpg",
        },
        {
          id: 2,
          name: "Spider Plant",
          price: 18,
          image:
            "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_640.jpg",
        },
        {
          id: 3,
          name: "Peace Lily",
          price: 30,
          image:
            "https://cdn.pixabay.com/photo/2019/06/19/19/55/peace-lily-4285365_640.jpg",
        },
        {
          id: 4,
          name: "Boston Fern",
          price: 22,
          image:
            "https://cdn.pixabay.com/photo/2014/12/11/11/14/fern-564552_640.jpg",
        },
        {
          id: 5,
          name: "Rubber Plant",
          price: 35,
          image:
            "https://cdn.pixabay.com/photo/2020/05/13/13/38/ficus-5167927_640.jpg",
        },
        {
          id: 6,
          name: "Aloe Vera",
          price: 20,
          image:
            "https://cdn.pixabay.com/photo/2018/04/05/14/09/aloe-vera-3293058_640.jpg",
        },
      ],
    },
    {
      category: "Flowering Plants",
      plants: [
        {
          id: 7,
          name: "Orchid",
          price: 45,
          image:
            "https://cdn.pixabay.com/photo/2016/01/05/17/51/orchid-1123259_640.jpg",
        },
        {
          id: 8,
          name: "African Violet",
          price: 15,
          image:
            "https://cdn.pixabay.com/photo/2015/04/10/00/41/flower-715540_640.jpg",
        },
        {
          id: 9,
          name: "Begonia",
          price: 18,
          image:
            "https://cdn.pixabay.com/photo/2016/08/28/23/24/begonia-1627199_640.jpg",
        },
        {
          id: 10,
          name: "Anthurium",
          price: 40,
          image:
            "https://cdn.pixabay.com/photo/2019/07/06/19/28/anthurium-4321173_640.jpg",
        },
        {
          id: 11,
          name: "Hibiscus",
          price: 28,
          image:
            "https://cdn.pixabay.com/photo/2017/07/24/02/40/hibiscus-2533758_640.jpg",
        },
        {
          id: 12,
          name: "Jasmine",
          price: 32,
          image:
            "https://cdn.pixabay.com/photo/2015/03/07/10/41/jasmin-662871_640.jpg",
        },
      ],
    },
    {
      category: "Succulents & Cacti",
      plants: [
        {
          id: 13,
          name: "Echeveria",
          price: 12,
          image:
            "https://cdn.pixabay.com/photo/2016/11/21/15/09/succulent-1846147_640.jpg",
        },
        {
          id: 14,
          name: "Jade Plant",
          price: 20,
          image:
            "https://cdn.pixabay.com/photo/2017/03/22/17/39/money-tree-2165658_640.jpg",
        },
        {
          id: 15,
          name: "Barrel Cactus",
          price: 25,
          image:
            "https://cdn.pixabay.com/photo/2016/11/21/16/32/cactus-1846405_640.jpg",
        },
        {
          id: 16,
          name: "Haworthia",
          price: 15,
          image:
            "https://cdn.pixabay.com/photo/2020/04/18/20/47/succulent-5060839_640.jpg",
        },
        {
          id: 17,
          name: "String of Pearls",
          price: 22,
          image:
            "https://cdn.pixabay.com/photo/2017/02/07/09/02/succulents-2045109_640.jpg",
        },
        {
          id: 18,
          name: "Prickly Pear",
          price: 28,
          image:
            "https://cdn.pixabay.com/photo/2015/05/04/10/16/cactus-752020_640.jpg",
        },
      ],
    },
  ];

  return (
    <div className="product-list-container">
      <h1>🌱 Our Plants Collection 🌱</h1>

      {plantCategories.map((categoryData, index) => (
        <div key={index} className="category-section">
          <h2>{categoryData.category}</h2>

          <div className="products-grid">
            {categoryData.plants.map((plant) => (
              <div key={plant.id} className="product-card">
                <img src={plant.image} alt={plant.name} />

                <div className="product-info">
                  <h3>{plant.name}</h3>
                  <p>${plant.price}</p>

                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(plant)}
                    disabled={isItemInCart(plant.id)}
                  >
                    {isItemInCart(plant.id) ? "Added to Cart" : "Add to Cart"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;

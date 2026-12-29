USE kultstyle;
-- Sample data for a NEW, empty database only. Prices and details are made up.

INSERT INTO categories (category_id, category_name) VALUES (1,'Men'),(2,'Women'),(3,'Kids'),(4,'Accessories'),(5,'Footwear');

INSERT INTO products (product_name, description, brand, price, stock_quantity, size, color, image_url, category_id) VALUES
('Kids Cartoon Tshirt','Kids Cartoon Tshirt from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/kids-cartoon-tshirt.jpg',3),
('Kids Dungaree','Kids Dungaree from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/kids-dungaree.jpg',3),
('Kids Party Frock','Kids Party Frock from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/kids-party-frock.jpg',3),
('Men Analog Watch','Men Analog Watch from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/men-analog-watch.jpg',4),
('Men Black Tshirt','Men Black Tshirt from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/men-black-tshirt.jpg',1),
('Men Blue Jeans','Men Blue Jeans from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/men-blue-jeans.jpg',1),
('Men Cargo Pants','Men Cargo Pants from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/men-cargo-pants.jpg',1),
('Men Leather Belt','Men Leather Belt from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/men-leather-belt.jpg',4),
('Men Running Shoes','Men Running Shoes from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/men-running-shoes.jpg',5),
('Men White Shirt','Men White Shirt from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/men-white-shirt.jpg',1),
('Smart Fitness Watch','Smart Fitness Watch from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/smart-fitness-watch.jpg',4),
('White Sneakers','White Sneakers from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/white-sneakers.jpg',5),
('Women Black Blazer','Women Black Blazer from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/women-black-blazer.jpg',2),
('Women Block Heels','Women Block Heels from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/women-block-heels.jpg',5),
('Women Crop Top','Women Crop Top from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/women-crop-top.jpg',2),
('Women Floral Dress','Women Floral Dress from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/women-floral-dress.jpg',2),
('Women Jeans','Women Jeans from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/women-jeans.jpg',2),
('Women Rose Gold Watch','Women Rose Gold Watch from the KultStyle collection.','KultStyle',999,50,'Free Size','Assorted','assets/images/women-rose-gold-watch.jpg',4);

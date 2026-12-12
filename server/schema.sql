CREATE DATABASE IF NOT EXISTS food_tracker;
USE food_tracker;

CREATE TABLE IF NOT EXISTS users
(
    id INT AUTO_INCREMENT PRIMARY KEY,
    firstname VARCHAR(100) NOT NULL,
    lastname VARCHAR(100) NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    calories_limit DECIMAL(7,2),
    protein_limit DECIMAL(7,2),
    carbs_limit DECIMAL(7,2),
    fat_limit DECIMAL(7,2),
    sugar_limit DECIMAL(7,2)
);


CREATE TABLE IF NOT EXISTS food_log
(
log_id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT NOT NULL,
food_name VARCHAR(100) NOT NULL,
meal_type ENUM('breakfast', 'lunch' ,'dinner','snack') NOT NULL,
calories int,
protein DECIMAL(7,2),
carbs DECIMAL(7,2),
fat DECIMAL(7,2),
sugar DECIMAL(7,2),
log_date DATE NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (user_id) REFERENCES users(id)

);
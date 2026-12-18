-- Optional demo records. Run after schema.sql.
-- image is NULL intentionally: the React app displays its 16 included hotel photos as fallback images.
INSERT INTO hotels (title, description, latitude, longitude, price)
SELECT v.title, v.description, v.latitude, v.longitude, v.price
FROM (VALUES
 ('The Grand Palace', 'A premium city hotel with elegant rooms, a rooftop dining space and warm hospitality.', 13.0827, 80.2707, 5200),
 ('Ocean Pearl Resort', 'A relaxing coastal resort with sea views, spacious suites and a peaceful atmosphere.', 9.9252, 78.1198, 6800),
 ('Royal Orchid Suites', 'Modern suites designed for business and leisure travellers with premium amenities.', 12.9716, 77.5946, 4300),
 ('Mountain Mist Retreat', 'A scenic hill-side stay surrounded by greenery, fresh air and beautiful valley views.', 11.4102, 76.6950, 3900),
 ('The Urban Nest', 'A stylish boutique property close to shopping, restaurants and major city attractions.', 17.3850, 78.4867, 3100),
 ('Palm Grove Residency', 'Comfortable family accommodation with landscaped gardens and attentive service.', 10.7905, 78.7047, 2800),
 ('Blue Lagoon Hotel', 'A contemporary stay with a swimming pool, relaxed lounge and convenient local access.', 15.4909, 73.8278, 5900),
 ('Heritage Crown Inn', 'A charming heritage-inspired hotel combining traditional details with modern comfort.', 11.0168, 76.9558, 3500)
) AS v(title, description, latitude, longitude, price)
WHERE NOT EXISTS (SELECT 1 FROM hotels);

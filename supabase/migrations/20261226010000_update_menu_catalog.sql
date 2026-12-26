BEGIN;

-- Keep the category list aligned with the updated storefront catalog.
INSERT INTO public.categories (id, name, icon, sort_order, active)
VALUES
  ('australian-beef', 'Australian Beef', '🇦🇺', 1, true),
  ('australian-striploin', 'Australian Marbled Striploin', '🥩', 2, true),
  ('australian-ribeye', 'Australian Ribeye', '🇦🇺', 3, true),
  ('japanese-wagyu', 'Japanese Wagyu', '🇯🇵', 4, true),
  ('usda-ribeye', 'USDA / USA Ribeye', '🇺🇸', 5, true)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  icon = EXCLUDED.icon,
  sort_order = EXCLUDED.sort_order,
  active = EXCLUDED.active;

-- Replace the previous catalog and its dependent variations/add-ons.
DELETE FROM public.menu_items;

INSERT INTO public.menu_items
  (name, description, base_price, category, popular, available, image_url)
VALUES
  ('AUS Marbled Ribeye', 'Meltique. Premium Australian marbled ribeye steak with excellent fat distribution. Rich, buttery flavor perfect for grilling. Sold per kilo.', 1560, 'australian-beef', false, true, '/s4.jpg'),
  ('AUS T-bone Steak', '4 pcs per kilo. T-bone Steak. Buttery, beefy, juicy.', 1499, 'australian-beef', false, true, '/s6.jpg'),
  ('AUS Golden Premium Ribeye', 'Premium Meltique-beef. Very beefy taste and tender!', 2499, 'australian-beef', false, true, '/s8.jpg'),
  ('AUS Marbled Striploin', 'Meltique. Premium Australian marbled striploin cut. Tender and flavorful with beautiful marbling throughout. Sold per kilo.', 1450, 'australian-striploin', true, true, '/s1.jpg'),
  ('AUS Giant Marbled Ribeye', 'Meltique. Extra-large Australian marbled ribeye cut. Perfect for sharing or special occasions. Premium quality with exceptional marbling. Sold per kilo.', 1560, 'australian-ribeye', true, true, '/s6.jpg'),
  ('AUS Artisan Ribeye', 'Artisan-grade Australian ribeye, hand-selected for superior quality. Exceptional tenderness and rich beef flavor. Sold per kilo.', 1650, 'australian-ribeye', false, false, '/s2.jpg'),
  ('Japanese Wagyu Cubes', 'Authentic Japanese Wagyu beef cubes. Incredibly marbled with signature buttery texture. Perfect for sukiyaki, yakiniku, or pan-searing. Sold per kilo.', 1360, 'japanese-wagyu', true, true, '/s3.jpg'),
  ('USDA Giant Tender Ribeye', 'High quality USDA ribeye with excellent fat content. Rich, beefy flavor with perfect marbling. Sold per kilo.', 1588, 'usda-ribeye', true, true, '/s7.jpg'),
  ('USDA Tender Ribeye', 'USDA certified tender ribeye, known for its exceptional tenderness and juicy flavor. A customer favorite. Sold per kilo.', 1588, 'usda-ribeye', true, true, '/s7.jpg'),
  ('USDA the perfect ribeye ANGUS', 'Our signature ribeye. Best of the best. Sold per 500g per pack.', 1900, 'usda-ribeye', true, true, '/s8.jpg');

DELETE FROM public.categories
WHERE id = 'wagyu-cubes'
  AND NOT EXISTS (
    SELECT 1 FROM public.menu_items WHERE category = 'wagyu-cubes'
  );

COMMIT;

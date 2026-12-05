-- Volt Caddy Pro-L: the single product sold on voltcaddy.ca (lib/site/config.ts
-- productSlugs). Also listed on VerveaceSports next to the Pro-S. Shared inventory.
--
-- Price $1600 CAD. Specs from the Pro-L spec sheet + owner manual
-- (public/volt/manuals/pro-l-owner-manual.pdf); range per the owner: 36-45 holes.
-- Inventory starts at 0 on hand: set real stock in admin before launch.
-- price_usd is the legacy CAD mirror.

insert into public.products (
  slug, name, description, category, brand,
  price_usd, price_cad, images, stock, is_active, options, has_variants
)
values
(
  'volt-caddy-pro-l',
  'Volt Caddy Pro-L Remote Electric Golf Pushcart',
  $vc$The Volt Caddy Pro-L is a lightweight, remote-controlled electric golf push cart built for hilly courses. Twin geared brushless motors give it far more climbing power than a typical e-cart, while a wide three-wheel base and anti-tip support wheels keep it planted on side slopes and descents. At 15.5 kg it is easy to lift into the trunk, and one charge lasts 36 to 45 holes.

### Why golfers choose the Pro-L
- Climbs hills other e-carts struggle with: twin 180W geared brushless motors (754W peak) with up to 81.8 Nm of torque, rated for slopes up to 40 degrees
- Stable on every lie: wide three-wheel stance, 12-inch wheels, and anti-tip support wheels
- Lightweight: 15.5 kg including the drive and accessories; the battery alone weighs 1.5 kg
- 36 to 45 holes per charge from a 36V 7Ah (255.5 Wh) lithium battery; full charge in 3 to 4 hours
- Remote control with go, stop, reverse, steering, high-speed mode, and programmed distance (15, 30, or 60 m)
- Manual mode to push it like a regular cart in tight or busy areas
- Quick-release battery with dual USB Type-C ports to charge your phone
- Folds in seconds to 80 x 53 x 38 cm
- IP54 water and dust protection
- Up to 12 km/h

### Specifications
- Motors: 2 x 180W geared brushless (754W peak)
- Torque: 18 Nm x 2 (81.8 Nm peak)
- Battery: 36V 7Ah lithium (255.5 Wh), removable
- Range: 36 to 45 holes per charge
- Charging time: 3 to 4 hours
- Climbing capacity: up to 40 degrees
- Top speed: 12 km/h
- Wheels: 12-inch
- Weight: 15.5 kg (battery 1.5 kg)
- Unfolded: 115 x 75 x 132 cm
- Folded: 80 x 53 x 38 cm
- Water resistance: IP54
- Colours: Black, Silver, Orange

### What's in the box
- Pro-L cart frame with front swivel wheel and motor unit
- 36V lithium battery
- Battery charger and cable
- Remote control with cover, plus Type-C charging cable
- Anti-tip support wheels (1 pair)
- Cup holder
- Umbrella holder

### How many holes does the Pro-L get on one charge?
36 to 45 holes on a full charge. Steep, hilly courses use more power than flat ones.

### How steep a hill can the Pro-L climb?
It is rated for slopes up to 40 degrees. The twin geared brushless motors deliver up to 81.8 Nm of torque, so it keeps its pace on climbs where many electric carts slow down.

### What warranty does the Pro-L have?
24 months on cart parts and the battery charger, and 12 months on the lithium battery and the motor and control unit.$vc$,
  'electric-carts',
  'volt-caddy',
  1600.00,
  1600.00,
  array[
    '/catalog/volt/pro-l-01-sq.webp',
    '/catalog/volt/pro-l-02-sq.webp',
    '/catalog/volt/pro-l-03-sq.webp',
    '/catalog/volt/pro-l-04-sq.webp',
    '/catalog/volt/pro-l-05-sq.webp',
    '/catalog/volt/pro-l-06-sq.webp',
    '/catalog/volt/pro-l-07-sq.webp',
    '/catalog/volt/pro-l-08-sq.webp',
    '/catalog/volt/pro-l-09-sq.webp',
    '/catalog/volt/pro-l-10-sq.webp',
    '/catalog/volt/pro-l-11-sq.webp',
    '/catalog/volt/pro-l-12-sq.webp',
    '/catalog/volt/pro-l-13-sq.webp'
  ],
  0,
  true,
  '[{"name":"Color","values":["Black","Silver","Orange"]}]'::jsonb,
  true
)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  category = excluded.category,
  brand = excluded.brand,
  price_usd = excluded.price_usd,
  price_cad = excluded.price_cad,
  images = excluded.images,
  options = excluded.options,
  has_variants = excluded.has_variants,
  is_active = true;

insert into public.product_variants (
  product_id, sku, title, option1, price_usd, price_cad, weight_grams,
  requires_shipping, taxable, position, is_active, image_url
)
select p.id, v.sku, v.title, v.option1, v.price_cad, v.price_cad, v.weight_grams,
       true, true, v.position, true, v.image_url
from public.products p
join (
  values
    ('VC-PROL-BLK', 'Black',  'Black',  1600.00, 18000, 1, '/catalog/volt/pro-l-01-sq.webp'),
    ('VC-PROL-SLV', 'Silver', 'Silver', 1600.00, 18000, 2, '/catalog/volt/pro-l-02-sq.webp'),
    ('VC-PROL-ORG', 'Orange', 'Orange', 1600.00, 18000, 3, '/catalog/volt/pro-l-03-sq.webp')
) as v(sku, title, option1, price_cad, weight_grams, position, image_url)
  on p.slug = 'volt-caddy-pro-l'
-- weight_grams: 15.5 kg net + estimated packaging (box 86 x 52 x 41.5 cm). Confirm gross weight.
on conflict (sku) do update set
  title = excluded.title,
  option1 = excluded.option1,
  price_usd = excluded.price_usd,
  price_cad = excluded.price_cad,
  weight_grams = excluded.weight_grams,
  position = excluded.position,
  image_url = excluded.image_url,
  is_active = true;

-- The products insert trigger (0005 handle_new_product) auto-creates a
-- 'Default' variant (sku VOLTCADDYPROL). Colour variants replace it.
update public.product_variants v
set is_active = false
from public.products p
where v.product_id = p.id
  and p.slug = 'volt-caddy-pro-l'
  and v.sku not in ('VC-PROL-BLK', 'VC-PROL-SLV', 'VC-PROL-ORG');

do $$
declare
  loc_id uuid;
begin
  select id into loc_id from public.locations where is_default = true limit 1;
  if loc_id is null then
    insert into public.locations (name, is_active, is_default, priority)
    values ('Primary Warehouse', true, true, 100)
    returning id into loc_id;
  end if;

  insert into public.inventory_levels (variant_id, location_id, on_hand, reserved)
  select v.id, loc_id, 0, 0
  from public.product_variants v
  join public.products p on p.id = v.product_id
  where p.slug = 'volt-caddy-pro-l'
  on conflict (variant_id, location_id) do nothing;
end $$;

update public.products p
set stock = coalesce((
  select sum(l.available)
  from public.product_variants v
  join public.inventory_levels l on l.variant_id = v.id
  where v.product_id = p.id
), 0)
where p.slug = 'volt-caddy-pro-l';

-- Add Cypress and Waller to the service areas. Run once in the Supabase SQL Editor.
begin;

insert into public.areas (city, page_index, area_name)
select 'houston', 1, name from (values ('Cypress'), ('Waller')) as new_areas(name)
where not exists (
  select 1 from public.areas where city = 'houston' and area_name = new_areas.name
);

insert into public.locations (slug, name, region, description, "mapEmbedUrl", "subAreas") values
  ('cypress', 'Cypress', 'Houston, TX', 'Appliance repair in Cypress, TX. Imperium Appliance Repair serves Cypress homes and businesses with same-day appointments when available, upfront pricing and a 90-day parts warranty.', 'https://www.google.com/maps?q=Cypress%2C%20TX&z=11&output=embed', '["Bridgeland", "Towne Lake", "Fairfield", "Coles Crossing", "Cypress Creek Lakes", "Blackhorse Ranch", "Lakes of Fairhaven"]'::jsonb),
  ('waller', 'Waller', 'Houston, TX', 'Appliance repair in Waller, TX and nearby communities. Imperium Appliance Repair repairs refrigerators, washers, dryers, ovens and more, with same-day appointments when available.', 'https://www.google.com/maps?q=Waller%2C%20TX&z=11&output=embed', '["Downtown Waller", "Hockley", "Prairie View", "Pattison", "Fields Store"]'::jsonb)
on conflict (slug) do nothing;

commit;

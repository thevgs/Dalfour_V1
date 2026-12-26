-- Optional: needed so admin writes that check profiles.is_admin succeed
INSERT INTO public.profiles (id, first_name, last_name, is_admin)
SELECT id, 'Admin', 'User', true
FROM auth.users
WHERE email = 'admin@stdalfour.ae'
ON CONFLICT (id) DO UPDATE
SET is_admin = true;

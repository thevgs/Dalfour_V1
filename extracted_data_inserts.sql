CREATE TABLE public.beauty_products (
    id uuid DEFAULT extensions.uuid_generate_v4() NOT NULL,
    name text NOT NULL,
    description text NOT NULL,
    usage_instructions text NOT NULL,
    image_url text[] DEFAULT '{}'::text[],
    created_at timestamp with time zone DEFAULT now()
);
CREATE TABLE public.profiles (
    id uuid NOT NULL,
    first_name text,
    last_name text,
    is_admin boolean DEFAULT false,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);
CREATE TABLE public.verification_codes (
    id uuid DEFAULT extensions.uuid_generate_v4() NOT NULL,
    code text NOT NULL,
    customer_name text,
    product_id uuid,
    max_validations integer DEFAULT 3,
    validation_count integer DEFAULT 0,
    status text DEFAULT 'Active'::text,
    created_at timestamp with time zone DEFAULT now()
);
INSERT INTO public.beauty_products (id, name, description, usage_instructions, image_url, created_at) VALUES ('458666d4-278f-4160-b1b2-ada86cea8488', 'Test Product', 'Nsndjshhsjhds', 'hwidsjksdjksj', '{https://mrjzzkbfjxjhkavnlrsg.supabase.co/storage/v1/object/public/product-images/1e0963e4-318f-4c6b-9acf-524270de145a.png}', '2025-09-11 23:40:17.901633+00');
INSERT INTO public.profiles (id, first_name, last_name, is_admin, created_at, updated_at) VALUES ('99e081c3-d8e5-43d0-98f9-bcf2b43a7799', NULL, NULL, true, '2025-09-11 23:25:49.873941+00', '2025-09-11 23:25:49.873941+00');
INSERT INTO public.profiles (id, first_name, last_name, is_admin, created_at, updated_at) VALUES ('d46d570a-394f-4e4a-b2b6-c3366073a7ea', NULL, NULL, true, '2025-09-11 23:39:02.886167+00', '2025-09-11 23:39:02.886167+00');
INSERT INTO public.verification_codes (id, code, customer_name, product_id, max_validations, validation_count, status, created_at) VALUES ('e24acbfd-7328-4a75-bf3e-620fb6d5e1a6', 'C6YN6DBW', 'Dalfore Customer', '458666d4-278f-4160-b1b2-ada86cea8488', '3', '0', 'Active', '2025-09-11 23:41:11.773965+00');
INSERT INTO public.verification_codes (id, code, customer_name, product_id, max_validations, validation_count, status, created_at) VALUES ('83eeb839-e18d-4537-b13b-36f3fdff1a69', '1QQBN37D', 'Dalfore Customre', '458666d4-278f-4160-b1b2-ada86cea8488', '3', '0', 'Active', '2025-09-11 23:41:38.903752+00');
INSERT INTO public.verification_codes (id, code, customer_name, product_id, max_validations, validation_count, status, created_at) VALUES ('fd750dee-b168-4a91-b10d-f5529948d786', '1JK7QVU0', 'Dalfore Customer', '458666d4-278f-4160-b1b2-ada86cea8488', '3', '0', 'Active', '2025-09-11 23:41:57.803168+00');
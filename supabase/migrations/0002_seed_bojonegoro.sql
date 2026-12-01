-- Generated from src/data.js. Re-run scripts/generate-supabase-seed.mjs after changing demo data.
-- NOTE: These kosts are example seed data. Replace/review before production use.

set search_path = public;

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c1',
  'Universitas Bojonegoro (UNIGORO)',
  'UNIGORO',
  'Bojonegoro Kota',
  'Jl. Lettu Suyitno No.2, Glendeng, Kalirejo, Kec. Bojonegoro, Kabupaten Bojonegoro',
  -7.1522,
  111.8846
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c2',
  'Universitas Nahdlatul Ulama Sunan Giri (UNUGIRI)',
  'UNUGIRI',
  'Bojonegoro Kota',
  'Jl. Ahmad Yani No.10, Jambean, Sukorejo, Kec. Bojonegoro, Kabupaten Bojonegoro',
  -7.1486,
  111.8929
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c3',
  'Institut Sains Teknologi Kesehatan Insan Cendekia Husada Bojonegoro (ISTeK ICsada)',
  'ISTeK ICsada',
  'Bojonegoro Kota',
  'Jl. Dokter Wahidin No.68A, Kepatihan, Kec. Bojonegoro, Kabupaten Bojonegoro',
  -7.1513,
  111.8892
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c4',
  'IKIP PGRI Bojonegoro',
  'IKIP PGRI',
  'Bojonegoro Kota',
  'Jl. Panglima Polim No.46, Pacul, Kec. Bojonegoro, Kabupaten Bojonegoro',
  -7.1581,
  111.8936
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c5',
  'Institut Attanwir Bojonegoro',
  'Attanwir',
  'Sumberejo',
  'Jl. Raya Talun No.220, Jati, Talun, Kec. Sumberejo, Kabupaten Bojonegoro',
  -7.1139,
  111.8264
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c6',
  'STIE Cendekia Bojonegoro',
  'STIE Cendekia',
  'Kapas',
  'Jl. Cendekia No.22, Plelen, Ngampel, Kec. Kapas, Kabupaten Bojonegoro',
  -7.1664,
  111.7993
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c7',
  'Sekolah Tinggi Ilmu Kesehatan (STIKes) Rajekwesi Bojonegoro',
  'STIKes Rajekwesi',
  'Dander',
  'Jl. Raya Dander, Griya Rajekwesi Indah, Ngumpak Dalem, Kec. Dander, Kabupaten Bojonegoro',
  -7.1841,
  111.8426
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c8',
  'STIKes Muhammadiyah Bojonegoro',
  'STIKes Muhammadiyah',
  'Kapas',
  'Jl. Ahmad Yani No.14, Kalianyar, Kec. Kapas, Kabupaten Bojonegoro',
  -7.1742,
  111.8041
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c9',
  'STIT Muhammadiyah Bojonegoro',
  'STIT Muhammadiyah',
  'Bojonegoro Kota',
  'Jl. Dr. Setyo Budi No.03, Klangon, Kec. Bojonegoro, Kabupaten Bojonegoro',
  -7.1535,
  111.8951
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c10',
  'Akademi Komunitas Negeri (AKN) Bojonegoro',
  'AKN Bojonegoro',
  'Bojonegoro Kota',
  'Jl. Panglima Polim No.50, Wisma Indah Baru, Sumbang, Kec. Bojonegoro, Kabupaten Bojonegoro',
  -7.1603,
  111.8942
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c11',
  'Akademi Kebidanan (Akbid) Pemkab Bojonegoro',
  'Akbid Pemkab',
  'Dander',
  'Jl. HOS. Cokro Aminoto, Ngraseh, Kec. Dander, Kabupaten Bojonegoro',
  -7.1818,
  111.8449
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c12',
  'Universitas Terbuka SALUT DSB Bojonegoro',
  'UT SALUT DSB',
  'Bojonegoro Kota',
  'Jl. Mangga No.413, Jantur, Mulyoagung, Kec. Bojonegoro, Kabupaten Bojonegoro',
  -7.1418,
  111.8816
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.campuses (id, name, short_name, city, address, lat, lng)
values (
  'c13',
  'Universitas Terbuka SALUT Mulia Bojonegoro',
  'UT SALUT Mulia',
  'Bojonegoro Kota',
  'Jl. Panglima Polim, Sumbang Kidul, Sumbang, Kec. Bojonegoro, Kabupaten Bojonegoro',
  -7.1591,
  111.8917
)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  city = excluded.city,
  address = excluded.address,
  lat = excluded.lat,
  lng = excluded.lng,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000001',
  'Ibu Sari',
  '0812-3456-7890',
  '#0B6E5E',
  2018
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k1',
  '00000000-0000-4000-8000-000000000001',
  'Kost Melati Unigoro',
  'Putri',
  'Bojonegoro Kota',
  'Kepuhkembeng, Bojonegoro',
  'Jl. Melati No. 12, Kepuhkembeng, Kec. Bojonegoro, Kab. Bojonegoro 62119',
  850000,
  4.9,
  128,
  '3 x 4 m',
  3,
  '0.4 km dari UNIGORO',
  'UNIGORO',
  'c1',
  'Kost putri nyaman dengan nuansa tenang, cocok untuk mahasiswa Universitas Bojonegoro. Lokasi hanya 5 menit jalan kaki ke kampus, halte, dan minimarket. Setiap kamar dilengkapi furnitur lengkap serta kamar mandi pribadi.',
  '["WiFi","AC","Kamar Mandi Dalam","Kasur","Lemari","Meja Belajar","Laundry","CCTV","Akses 24 Jam"]'::jsonb,
  '["Tidak diperbolehkan membawa tamu menginap","Jam malam pukul 22.00","Dilarang merokok di dalam kamar","Wajib menjaga kebersihan bersama"]'::jsonb,
  '["Terlaris","Terverifikasi"]'::jsonb,
  '["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1507,
  111.8796,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000002',
  'Pak Dedi',
  '0857-2211-9080',
  '#2563EB',
  2016
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k2',
  '00000000-0000-4000-8000-000000000002',
  'Kost Graha Mahasiswa Dander',
  'Putra',
  'Dander',
  'Dander, Bojonegoro',
  'Jl. Raya Dander No. 88, Dander, Kab. Bojonegoro 62171',
  650000,
  4.7,
  96,
  '3 x 3 m',
  5,
  '0.7 km dari STIKes Rajekwesi',
  'STIKes Rajekwesi',
  'c7',
  'Kost putra dengan suasana homey dan komunitas mahasiswa yang aktif. Dekat kampus Unigoro, kafe, dan area kuliner Dander. Cocok untuk mahasiswa yang butuh ruang belajar tenang.',
  '["WiFi","Kasur","Lemari","Meja Belajar","Dapur","Parkir","Akses 24 Jam"]'::jsonb,
  '["Tidak diperbolehkan membawa tamu menginap","Dilarang membawa hewan peliharaan","Jam malam pukul 23.00"]'::jsonb,
  '["Harga Terbaik"]'::jsonb,
  '["https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1839,
  111.8423,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000003',
  'Campus Square Mgmt',
  '0353-555-0188',
  '#7C3AED',
  2020
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k3',
  '00000000-0000-4000-8000-000000000003',
  'Kost Campus Square',
  'Campur',
  'Bojonegoro Kota',
  'Bojonegoro Kota',
  'Jl. Ahmad Yani No. 45, Bojonegoro Kota, Kab. Bojonegoro 62111',
  1150000,
  4.8,
  204,
  '4 x 4 m',
  2,
  '0.2 km dari IKIP PGRI',
  'IKIP PGRI',
  'c4',
  'Hunian modern dengan fasilitas lengkap di pusat kota Bojonegoro. Akses mudah ke IKIP PGRI, kampus UNIGORO, dan stasiun. Cocok untuk mahasiswa yang menginginkan kenyamanan ekstra.',
  '["WiFi","AC","Kamar Mandi Dalam","Kasur","Lemari","Meja Belajar","Dapur","Laundry","Parkir","CCTV","Akses 24 Jam","Air Panas"]'::jsonb,
  '["Maksimal 2 penghuni per kamar","Dilarang merokok","Wajib menjaga ketertiban"]'::jsonb,
  '["Promo","Terverifikasi"]'::jsonb,
  '["https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1475,
  111.8852,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000004',
  'Ibu Alya',
  '0813-5577-2211',
  '#DB2777',
  2019
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k4',
  '00000000-0000-4000-8000-000000000004',
  'Kost Putri Alya',
  'Putri',
  'Bojonegoro Kota',
  'Kalitidu, Bojonegoro',
  'Jl. Raya Kalitidu No. 21, Kalitidu, Kab. Bojonegoro 62152',
  575000,
  4.6,
  74,
  '3 x 3 m',
  4,
  '0.9 km dari UNUGIRI',
  'UNUGIRI',
  'c2',
  'Kost putri bersih dan aman di Kalitidu. Ibu kos tinggal di lokasi sehingga bantuan selalu siap. Dekat jalan trans Bojonegoro dan minimarket.',
  '["WiFi","Kamar Mandi Dalam","Kasur","Lemari","Meja Belajar","Dapur","Laundry","CCTV"]'::jsonb,
  '["Jam malam pukul 22.00","Tamu lawan jenis tidak boleh masuk kamar","Dilarang memasak di kamar"]'::jsonb,
  '["Ramah Mahasiswa"]'::jsonb,
  '["https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1086,
  111.7754,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000005',
  'Pak Slamet',
  '0821-4000-1122',
  '#EA580C',
  2015
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k5',
  '00000000-0000-4000-8000-000000000005',
  'Kost Bougenville Kapas',
  'Campur',
  'Kapas',
  'Kapas, Bojonegoro',
  'Jl. Kapas Raya No. 7, Kapas, Kab. Bojonegoro 62181',
  480000,
  4.5,
  63,
  '2.5 x 3 m',
  6,
  '1.1 km dari STIE Cendekia',
  'STIE Cendekia',
  'c6',
  'Kost campur harga ramah kantong dengan lingkungan asri di Kapas. Fasilitas standar yang selalu dijaga kebersihannya, cocok untuk mahasiswa hemat.',
  '["WiFi","Kasur","Lemari","Meja Belajar","Dapur","Parkir","Akses 24 Jam"]'::jsonb,
  '["Dilarang membawa tamu menginap","Jam malam pukul 23.00"]'::jsonb,
  '["Harga Terbaik"]'::jsonb,
  '["https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1571508601891-ca5e7a713859?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1664,
  111.7993,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000006',
  'Ibu Ratna',
  '0353-7645-8899',
  '#0D9488',
  2017
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k6',
  '00000000-0000-4000-8000-000000000006',
  'Kost Signature Sumberejo',
  'Putri',
  'Sumberejo',
  'Sumberejo, Bojonegoro',
  'Jl. Sumberejo No. 9, Sumberejo, Kab. Bojonegoro 62161',
  790000,
  4.8,
  112,
  '3 x 4 m',
  2,
  '0.5 km dari Attanwir',
  'Attanwir',
  'c5',
  'Kost putri premium di Sumberejo dengan interior modern dan area belajar bersama. Lokasi dekat kampus dan perpustakaan daerah.',
  '["WiFi","AC","Kamar Mandi Dalam","Kasur","Lemari","Meja Belajar","Laundry","CCTV","Air Panas"]'::jsonb,
  '["Tidak menerima tamu menginap","Dilarang merokok","Kamar wajib dijaga kebersihannya"]'::jsonb,
  '["Terlaris","Terverifikasi"]'::jsonb,
  '["https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1194,
  111.8287,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000007',
  'Pak Agus',
  '0811-9900-3344',
  '#1D4ED8',
  2014
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k7',
  '00000000-0000-4000-8000-000000000007',
  'Kost Cendana Malo',
  'Putra',
  'Malo',
  'Malo, Bojonegoro',
  'Jl. Cendana Raya No. 3, Malo, Kab. Bojonegoro 62153',
  540000,
  4.4,
  51,
  '3 x 3 m',
  3,
  '0.8 km dari UT SALUT DSB',
  'UT SALUT DSB',
  'c12',
  'Rumah kost putra dengan halaman luas dan suasana tenang di Malo. Akses ke kampus dan jalan provinsi hanya beberapa menit.',
  '["WiFi","Kamar Mandi Dalam","Kasur","Lemari","Meja Belajar","Parkir","CCTV"]'::jsonb,
  '["Jam malam pukul 22.30","Dilarang membawa hewan","Tidak diperbolehkan menginapkan tamu"]'::jsonb,
  '["Ramah Mahasiswa"]'::jsonb,
  '["https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600573472591-ee6c8ff45e8c?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.0879,
  111.7596,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000008',
  'Ibu Nia',
  '0817-8800-1122',
  '#BE185D',
  2021
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k8',
  '00000000-0000-4000-8000-000000000008',
  'Kost Putri Rosewood',
  'Putri',
  'Bojonegoro Kota',
  'Bojonegoro Kota',
  'Jl. Diponegoro No. 33, Bojonegoro Kota, Kab. Bojonegoro 62114',
  820000,
  4.7,
  89,
  '3 x 3.5 m',
  1,
  '0.6 km dari ISTeK ICsada',
  'ISTeK ICsada',
  'c3',
  'Kost putri dengan konsep co-living. Tersedia area rooftop untuk santai dan ruang belajar 24 jam. Sangat cocok untuk mahasiswa ISTeK ICsada.',
  '["WiFi","AC","Kamar Mandi Dalam","Kasur","Lemari","Meja Belajar","Dapur","Laundry","Akses 24 Jam"]'::jsonb,
  '["Wajib menjaga kebersihan area bersama","Tamu menginap tidak diperbolehkan","Dilarang merokok"]'::jsonb,
  '["Promo","Terverifikasi"]'::jsonb,
  '["https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1431,
  111.8744,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000009',
  'Ardhana Property',
  '0353-5590-1122',
  '#4338CA',
  2019
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k9',
  '00000000-0000-4000-8000-000000000009',
  'Kost Ardhana Residence',
  'Campur',
  'Trucuk',
  'Trucuk, Bojonegoro',
  'Jl. Raya Trucuk No. 15, Trucuk, Kab. Bojonegoro 62192',
  690000,
  4.6,
  77,
  '3 x 4 m',
  4,
  '1.0 km dari UT SALUT Mulia',
  'UT SALUT Mulia',
  'c13',
  'Hunian modern di Trucuk dengan akses mudah ke kampus dan pusat kota. Lingkungan aman dengan satpam 24 jam.',
  '["WiFi","AC","Kamar Mandi Dalam","Kasur","Lemari","Parkir","CCTV","Akses 24 Jam"]'::jsonb,
  '["Dilarang merokok di area gedung","Maksimal 2 orang per kamar","Jam malam pukul 23.00"]'::jsonb,
  '["Terverifikasi"]'::jsonb,
  '["https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1978,
  111.9243,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000010',
  'Bu Tini',
  '0815-7744-2211',
  '#059669',
  2013
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k10',
  '00000000-0000-4000-8000-000000000010',
  'Kost Bu Tini',
  'Putri',
  'Bojonegoro Kota',
  'Bojonegoro Kota',
  'Jl. A. Yani Gang 4 No. 5, Bojonegoro Kota, Kab. Bojonegoro 62112',
  450000,
  4.5,
  42,
  '2.5 x 3 m',
  2,
  '0.9 km dari UNUGIRI',
  'UNUGIRI',
  'c2',
  'Kost rumahan yang hangat dan bersih, dikelola langsung oleh Bu Tini. Harga terjangkau dengan lingkungan tenang untuk belajar.',
  '["WiFi","Kasur","Lemari","Meja Belajar","Dapur","Laundry"]'::jsonb,
  '["Jam malam pukul 21.30","Dilarang membawa tamu","Wajib ikut jadwal kebersihan"]'::jsonb,
  '["Harga Terbaik"]'::jsonb,
  '["https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1502,
  111.8811,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000011',
  'Gateway Residence',
  '0353-7330-8899',
  '#0F766E',
  2022
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k11',
  '00000000-0000-4000-8000-000000000011',
  'Kost Gateway Bojonegoro',
  'Apartemen',
  'Bojonegoro Kota',
  'Bojonegoro Kota',
  'Jl. Pahlawan No. 120, Bojonegoro Kota, Kab. Bojonegoro 62113',
  1250000,
  4.7,
  118,
  '4 x 4 m',
  3,
  '1.1 km dari AKN Bojonegoro',
  'AKN Bojonegoro',
  'c10',
  'Apartemen student-friendly dengan fasilitas lengkap dan akses mudah ke kampus, stasiun, serta pusat bisnis Bojonegoro.',
  '["WiFi","AC","Kamar Mandi Dalam","Kasur","Lemari","Meja Belajar","Dapur","Laundry","Parkir","CCTV","Akses 24 Jam","Air Panas"]'::jsonb,
  '["Maksimal 2 penghuni","Dilarang merokok","Wajib menjaga fasilitas bersama"]'::jsonb,
  '["Promo","Terverifikasi"]'::jsonb,
  '["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600573472591-ee6c8ff45e8c?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1397,
  111.8691,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000012',
  'Pak Bambang',
  '0856-2200-7711',
  '#B45309',
  2012
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k12',
  '00000000-0000-4000-8000-000000000012',
  'Kost Pandan Wangi',
  'Putra',
  'Kepuhkembeng',
  'Kepuhkembeng, Bojonegoro',
  'Jl. Kepuhkembeng No. 62, Kepuhkembeng, Kec. Bojonegoro 62119',
  420000,
  4.3,
  35,
  '2.5 x 3 m',
  5,
  '0.4 km dari UNIGORO',
  'UNIGORO',
  'c1',
  'Kost putra murah dekat Unigoro. Lingkungan asri dan nyaman, cocok untuk mahasiswa yang ingin hemat tanpa mengorbankan kenyamanan.',
  '["WiFi","Kasur","Lemari","Meja Belajar","Dapur","Parkir"]'::jsonb,
  '["Jam malam pukul 23.00","Dilarang membawa tamu menginap"]'::jsonb,
  '["Harga Terbaik"]'::jsonb,
  '["https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1536,
  111.8912,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000013',
  'Ibu Martha',
  '0813-2210-8891',
  '#9D174D',
  2019
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k13',
  '00000000-0000-4000-8000-000000000013',
  'Kost Kalianyar Putri',
  'Putri',
  'Kapas',
  'Kalianyar, Kapas',
  'Jl. Ahmad Yani No. 21, Kalianyar, Kec. Kapas, Kab. Bojonegoro 62181',
  520000,
  4.6,
  58,
  '3 x 3 m',
  4,
  '0.3 km dari STIKes Muhammadiyah',
  'STIKes Muhammadiyah',
  'c8',
  'Kost putri bersih di Kalianyar, tinggal beberapa menit dari kampus STIKes Muhammadiyah Bojonegoro. Lingkungan tenang dan mudah dijangkau angkutan desa.',
  '["WiFi","Kamar Mandi Dalam","Kasur","Lemari","Meja Belajar","Dapur","CCTV"]'::jsonb,
  '["Jam malam pukul 22.00","Tamu menginap tidak diperbolehkan","Dilarang merokok di kamar"]'::jsonb,
  '["Ramah Mahasiswa"]'::jsonb,
  '["https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1745,
  111.8038,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000014',
  'Pak Yasir',
  '0856-3300-7712',
  '#4338CA',
  2020
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k14',
  '00000000-0000-4000-8000-000000000014',
  'Kost Klangon Residence',
  'Campur',
  'Bojonegoro Kota',
  'Klangon, Bojonegoro',
  'Jl. Dr. Setyo Budi No. 18, Klangon, Kec. Bojonegoro, Kab. Bojonegoro 62115',
  610000,
  4.5,
  67,
  '3 x 3.5 m',
  3,
  '0.4 km dari STIT Muhammadiyah',
  'STIT Muhammadiyah',
  'c9',
  'Hunian campur yang nyaman di Klangon, dekat STIT Muhammadiyah dan masjid kampus. Cocok untuk mahasiswa yang ingin area belajar tenang.',
  '["WiFi","AC","Kamar Mandi Dalam","Kasur","Lemari","Meja Belajar","Parkir","Akses 24 Jam"]'::jsonb,
  '["Maksimal 2 penghuni per kamar","Dilarang membawa hewan","Wajib menjaga kebersihan bersama"]'::jsonb,
  '["Terverifikasi"]'::jsonb,
  '["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1538,
  111.8947,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();

insert into public.owners (id, name, phone, color, since)
values (
  '00000000-0000-4000-8000-000000000015',
  'Ibu Wulan',
  '0812-7788-1209',
  '#0F766E',
  2017
)
on conflict (id) do update set
  name = excluded.name,
  phone = excluded.phone,
  color = excluded.color,
  since = excluded.since,
  updated_at = now();

insert into public.kosts (
  id, owner_id, name, type, city, area, address, price, rating, reviews,
  size, available, distance, landmark, campus_id, description,
  facilities, rules, badges, images, lat, lng, status
)
values (
  'k15',
  '00000000-0000-4000-8000-000000000015',
  'Kost Ngraseh Bidan',
  'Putri',
  'Dander',
  'Ngraseh, Dander',
  'Jl. HOS. Cokro Aminoto No. 12, Ngraseh, Kec. Dander, Kab. Bojonegoro 62171',
  500000,
  4.6,
  49,
  '3 x 3 m',
  5,
  '0.5 km dari Akbid Pemkab',
  'Akbid Pemkab',
  'c11',
  'Kost putri dekat Akademi Kebidanan Pemkab Bojonegoro. Cocok untuk mahasiswa kebidanan yang membutuhkan akses cepat ke kampus dan fasilitas kesehatan Dander.',
  '["WiFi","Kasur","Lemari","Meja Belajar","Dapur","Laundry","Parkir"]'::jsonb,
  '["Jam malam pukul 22.30","Tamu lawan jenis tidak boleh masuk kamar","Dilarang memasak di kamar"]'::jsonb,
  '["Harga Terbaik"]'::jsonb,
  '["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1100&q=78","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=78"]'::jsonb,
  -7.1815,
  111.8443,
  'verified'
)
on conflict (id) do update set
  owner_id = excluded.owner_id,
  name = excluded.name,
  type = excluded.type,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  price = excluded.price,
  rating = excluded.rating,
  reviews = excluded.reviews,
  size = excluded.size,
  available = excluded.available,
  distance = excluded.distance,
  landmark = excluded.landmark,
  campus_id = excluded.campus_id,
  description = excluded.description,
  facilities = excluded.facilities,
  rules = excluded.rules,
  badges = excluded.badges,
  images = excluded.images,
  lat = excluded.lat,
  lng = excluded.lng,
  status = excluded.status,
  updated_at = now();


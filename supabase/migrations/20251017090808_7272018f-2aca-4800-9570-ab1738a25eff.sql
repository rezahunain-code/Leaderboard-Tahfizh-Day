-- Create classes table
CREATE TABLE IF NOT EXISTS public.classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_code TEXT UNIQUE NOT NULL,
  class_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create participants table
CREATE TABLE IF NOT EXISTS public.participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  class_code TEXT NOT NULL REFERENCES public.classes(class_code),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create scores table
CREATE TABLE IF NOT EXISTS public.scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID NOT NULL REFERENCES public.participants(id) ON DELETE CASCADE,
  score INTEGER DEFAULT 0 CHECK (score >= 0 AND score <= 100),
  updated_at TIMESTAMPTZ DEFAULT now(),
  updated_by TEXT,
  UNIQUE(participant_id)
);

-- Enable RLS
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scores ENABLE ROW LEVEL SECURITY;

-- RLS Policies - public read access for leaderboard
CREATE POLICY "Anyone can view classes"
  ON public.classes FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view participants"
  ON public.participants FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view scores"
  ON public.scores FOR SELECT
  USING (true);

-- Enable realtime for scores table
ALTER PUBLICATION supabase_realtime ADD TABLE public.scores;

-- Insert classes
INSERT INTO public.classes (class_code, class_name) VALUES
  ('3A-2025', 'Kelas 3A'),
  ('3B-2025', 'Kelas 3B'),
  ('3C-2025', 'Kelas 3C'),
  ('3D-2025', 'Kelas 3D'),
  ('4A-2025', 'Kelas 4A'),
  ('4B-2025', 'Kelas 4B'),
  ('4C-2025', 'Kelas 4C'),
  ('4D-2025', 'Kelas 4D'),
  ('5A-2025', 'Kelas 5A'),
  ('5B-2025', 'Kelas 5B'),
  ('5C-2025', 'Kelas 5C'),
  ('5D-2025', 'Kelas 5D'),
  ('6A-2025', 'Kelas 6A'),
  ('6B-2025', 'Kelas 6B'),
  ('6C-2025', 'Kelas 6C'),
  ('6D-2025', 'Kelas 6D');

-- Insert participants for class 3A
INSERT INTO public.participants (name, class_code) VALUES
  ('Almeer Syauqi Brammantika', '3A-2025'),
  ('Arzendra Altan Ibarahim', '3A-2025'),
  ('Athar Abdullah Mundu', '3A-2025'),
  ('Azzam Zivan Attaqi', '3A-2025'),
  ('Danindra Nabhan Nugraha', '3A-2025'),
  ('Danish El Maliq Luditio', '3A-2025'),
  ('Hammam Abdul Malik', '3A-2025'),
  ('Ibrahim Aryandika Alfatih', '3A-2025'),
  ('Ibrahim Syatheer Abdurrasyid', '3A-2025'),
  ('Kenzie Oumar El-Ghazi', '3A-2025'),
  ('Khalid Hfiy Al-Qorni', '3A-2025'),
  ('Moutasem Al Hameedi', '3A-2025'),
  ('Muhammad Al Fatih', '3A-2025'),
  ('Muhammad Arfan Shaka Rahmawan', '3A-2025'),
  ('Muhammad Azka Alfatih', '3A-2025'),
  ('Rafan Akhtar Elfatih R', '3A-2025'),
  ('Rafandra Aqlan Eka Putra', '3A-2025'),
  ('Rafardhan Khairan Jabbar', '3A-2025'),
  ('Raffasya Miftahul Razaq', '3A-2025'),
  ('Raqqilla Mishary Abqary', '3A-2025'),
  ('Sulthan Fadhil Azhar', '3A-2025'),
  ('Syafiq Hidayat', '3A-2025'),
  ('Umar Sakha Abdurrauf', '3A-2025'),
  ('Zaid Tsabit Al Ghifari', '3A-2025'),
  ('Zayd Malik Abdillah', '3A-2025');

-- Insert participants for class 3B
INSERT INTO public.participants (name, class_code) VALUES
  ('Adnan Firayza Pradana', '3B-2025'),
  ('Adzan Khalid Al Khalifa Kanigara', '3B-2025'),
  ('Ahmad Faris Maulana', '3B-2025'),
  ('Alkhalifi Arza Bimo Al Ma''ruf', '3B-2025'),
  ('Arjuna Alfatih', '3B-2025'),
  ('Arkarna Bimo Putra Rahmadi', '3B-2025'),
  ('Fatharrian Abdullah Aditya', '3B-2025'),
  ('Husain Al Khawarizmi Maulana', '3B-2025'),
  ('Imam Athafariz', '3B-2025'),
  ('Izyan Rafan Abdurrahman', '3B-2025'),
  ('Kelvin Khwarizmi Fathi', '3B-2025'),
  ('Maliq Adiemus Akbar', '3B-2025'),
  ('Mishary Qaddafi Al Rasyid', '3B-2025'),
  ('Muhammad Ahnaf Ats Tsabit', '3B-2025'),
  ('Muhammad Aldric Arrazka', '3B-2025'),
  ('Muhammad Ayman Alfatih', '3B-2025'),
  ('Muhammad Dhiyaulhaq Ibnu Bachtiar', '3B-2025'),
  ('Muhammad Hazieq Al Afsari', '3B-2025'),
  ('Musa Qowiyyun Amin', '3B-2025'),
  ('Rafardhan Athalla Makarim', '3B-2025'),
  ('Raffasya Azka Abqari', '3B-2025'),
  ('Rd. Nadhif Artanabil', '3B-2025'),
  ('Sultan Muhammad Al-Fatih', '3B-2025'),
  ('Syafiq', '3B-2025'),
  ('Tsabit Zakiandra Rayyan', '3B-2025');

-- Insert participants for class 3C
INSERT INTO public.participants (name, class_code) VALUES
  ('Adila Hafizhah Ramadhani', '3C-2025'),
  ('Alesha Zahra Alfathunnisa', '3C-2025'),
  ('Alifa Qisthi Maheera', '3C-2025'),
  ('Almeera Zayna Kamal', '3C-2025'),
  ('Annasya Syafa Nafeeza Shanni', '3C-2025'),
  ('Ashadiya Ayshah', '3C-2025'),
  ('Ashalina Zahra Maulana', '3C-2025'),
  ('Elma Latisha Ananda Arkys', '3C-2025'),
  ('Embun Aisyah Tuasikal', '3C-2025'),
  ('Everly Lanika Nugraha', '3C-2025'),
  ('Fathimah Tsuroyya Hanin', '3C-2025'),
  ('Fayza Aisyah Nabilna', '3C-2025'),
  ('Ghaziyah Noura Kharisma', '3C-2025'),
  ('Kaamilah Resyakila Shafiyyah', '3C-2025'),
  ('Katya Zahratul Jannah', '3C-2025'),
  ('Khadijah Azzahra', '3C-2025'),
  ('Khansa Qatrunnada', '3C-2025'),
  ('Maryam Imani Tsabit', '3C-2025'),
  ('Nada Adeeva Arayka', '3C-2025'),
  ('Sachiko Salima Khadijah', '3C-2025'),
  ('Selyn Faradisa Ghaaliya', '3C-2025'),
  ('Syanum Khairu Kamal', '3C-2025'),
  ('Syua Asiyahqila Sandi', '3C-2025'),
  ('Yasmin Shafeeqa Nugraha', '3C-2025'),
  ('Yundalova Mughni Pandunegoro', '3C-2025');

-- Insert participants for class 3D
INSERT INTO public.participants (name, class_code) VALUES
  ('Aisha Azkiya Almahyra', '3D-2025'),
  ('Aracelly Khaliluna Wijaya', '3D-2025'),
  ('Arumi lazuli Najib', '3D-2025'),
  ('Aurora Shaqueena Yura', '3D-2025'),
  ('Azimah Azzahra', '3D-2025'),
  ('Faathimah Amaturrahman Azhari', '3D-2025'),
  ('Farrah Nayla Putri Anaya', '3D-2025'),
  ('Haura Azrina', '3D-2025'),
  ('Kanaya Shanum Khadijah', '3D-2025'),
  ('Katja Aisha Juliandha', '3D-2025'),
  ('Kayyisa Hanifa Ashadiya', '3D-2025'),
  ('Khansa Hanifah Qudsiyyah', '3D-2025'),
  ('Larasati lathifah Adisaputri', '3D-2025'),
  ('Mayla Khansa Afifa', '3D-2025'),
  ('Mishall Alula', '3D-2025'),
  ('Nayyara Khawla Shalehah', '3D-2025'),
  ('Nazeera Fatimah Adam', '3D-2025'),
  ('Qaireen Ihdina Ratifa Balistica', '3D-2025'),
  ('Qorryaina Haura Sofia', '3D-2025'),
  ('Salvina Alya Naufalyn', '3D-2025'),
  ('Shafiyah Jenahara', '3D-2025'),
  ('Shafwa Khansa Tsalitsa', '3D-2025'),
  ('Shakayla Mireya Malaika', '3D-2025'),
  ('Zaleeka Eleana Aliyva', '3D-2025'),
  ('Zevanna Mecca Koeswardhana', '3D-2025');

-- Insert participants for class 4A
INSERT INTO public.participants (name, class_code) VALUES
  ('Abdullah Sokyasa Ardjasoebrata', '4A-2025'),
  ('Afhammilan Sabdana', '4A-2025'),
  ('Akmal Ghaisan Luay Banser', '4A-2025'),
  ('Aldrich Rayyanza Deeonyssa Putra', '4A-2025'),
  ('Altafalric Ananda Ramadhan', '4A-2025'),
  ('Athafariz Hamzah Alkhalifi', '4A-2025'),
  ('Fathir Muhammad Dziaulhaq Firdaus', '4A-2025'),
  ('Irsyad Rachmat Fadhilah', '4A-2025'),
  ('Khalif Abu Bakar Shiddiq', '4A-2025'),
  ('Mehmed Azzam Priatama', '4A-2025'),
  ('Muhammad Abyan Zayn Wijaya', '4A-2025'),
  ('Muhammad Ahnaf Musyaffa', '4A-2025'),
  ('Muhammad Hafizh Munawar', '4A-2025'),
  ('Muhammad Hamzah Herawan', '4A-2025'),
  ('Muhammad Hasan Abdul Rasyid', '4A-2025'),
  ('Muhammad Raskha Al Farizi', '4A-2025'),
  ('Muhammad Raynand Rajendra', '4A-2025'),
  ('Muhammad Zidny Altair', '4A-2025'),
  ('Nafis Faheem Adam', '4A-2025'),
  ('Rabbi Sakhi Qadama Irianto', '4A-2025'),
  ('Radhika Ilham Siregar', '4A-2025'),
  ('Reyes Azzam Adrian', '4A-2025'),
  ('Syailendra Alraskha Gumilar', '4A-2025'),
  ('Thariq Uzayr', '4A-2025'),
  ('Zahran Pratama Alamsyah', '4A-2025');

-- Insert participants for class 4B
INSERT INTO public.participants (name, class_code) VALUES
  ('Abidzar Khalaf Elbarra', '4B-2025'),
  ('Ahmad Badr Schatz', '4B-2025'),
  ('Apta Prasraya Berliansa', '4B-2025'),
  ('Avior Ghaisan Pradana', '4B-2025'),
  ('Daniyal Hamizan Dhiaurrachman', '4B-2025'),
  ('Elkashani Yusra Sastraatmaja', '4B-2025'),
  ('Hanif Zaky', '4B-2025'),
  ('Ken Nagasena Hudaya', '4B-2025'),
  ('Kenzi Al Malik Ahmadi', '4B-2025'),
  ('Mochamad Faried Atallah Elrafif', '4B-2025'),
  ('Muhammad Adriel Althario', '4B-2025'),
  ('Muhammad Athallah Tyson', '4B-2025'),
  ('Muhammad Karim Farasyi', '4B-2025'),
  ('Muhammad Mishary Alfatih', '4B-2025'),
  ('Muhammad Rasheed Ghaisan Abqary', '4B-2025'),
  ('Muhammad Rasya Athaya', '4B-2025'),
  ('Musabian Rajendra Al Hafidz', '4B-2025'),
  ('Naufal Albariq', '4B-2025'),
  ('Raden Hatta Vidhyaksa Ajinarendra', '4B-2025'),
  ('Saad Alfatih Kanata', '4B-2025'),
  ('Syafiq Alif Nugroho', '4B-2025'),
  ('Tesla Avicenna Fathi', '4B-2025'),
  ('Umar Al Faruq', '4B-2025'),
  ('Yahya Abdul Hafizh', '4B-2025'),
  ('Zaid Abizar Hadiansyah', '4B-2025');

-- Insert participants for class 4C
INSERT INTO public.participants (name, class_code) VALUES
  ('Adara Visolela Savrinadeya', '4C-2025'),
  ('Adreena Ashilla Alfathunnisa', '4C-2025'),
  ('Adzkiya Hasna Shafiya', '4C-2025'),
  ('Aishah Noureen Fadillah', '4C-2025'),
  ('Aisyah Sabiela Maruf', '4C-2025'),
  ('Alesya Zahira Asnar', '4C-2025'),
  ('Aulia Mutiara Sanjaya', '4C-2025'),
  ('Fathimah', '4C-2025'),
  ('Fathia Shaqeela Alenarazqya', '4C-2025'),
  ('Fayza Rahmillah', '4C-2025'),
  ('Gemintang Rani Akhmedika', '4C-2025'),
  ('Ghaniyyah Putri Nabilah', '4C-2025'),
  ('Hana Almira', '4C-2025'),
  ('Kailla Salsabila Pramono', '4C-2025'),
  ('Kiandra Tsabita Asha Lubis', '4C-2025'),
  ('Kinanti Abhyaksa', '4C-2025'),
  ('Kirana Rizkia Shaliha', '4C-2025'),
  ('Mihrimah Humairah Wiepuar', '4C-2025'),
  ('Moira Kayyisah Helmiro', '4C-2025'),
  ('Qiandra Syahidatunnisa', '4C-2025'),
  ('Sabia Lubna Agung', '4C-2025'),
  ('Shafiyyah Naurin Yasina', '4C-2025'),
  ('Tabina Hasna Raniah', '4C-2025'),
  ('Varisha Hasyaluna Hakiki', '4C-2025');

-- Insert participants for class 4D
INSERT INTO public.participants (name, class_code) VALUES
  ('Aisha Nataya Hanayuri', '4D-2025'),
  ('Adeira Azzahra Hardandy', '4D-2025'),
  ('Adiba Shakila Virginia', '4D-2025'),
  ('Agita Khaira Sauqiya', '4D-2025'),
  ('Aisyah Ramadhani', '4D-2025'),
  ('Alana Khadeejah Katyasha Butarbutar', '4D-2025'),
  ('Alesha Fatimah Mugiharjanto', '4D-2025'),
  ('Alesha Queena Maryam', '4D-2025'),
  ('Arsyfa Khayla Almira', '4D-2025'),
  ('Elsafira Viola Maryam', '4D-2025'),
  ('Fathima Aqeela Darmawan', '4D-2025'),
  ('Fulayla Faiqa Syakira', '4D-2025'),
  ('Jasmine Haitham Qabajah', '4D-2025'),
  ('Kallista Yasmina Abdulkarim', '4D-2025'),
  ('Kaneez Husna Akhdaniyal', '4D-2025'),
  ('Kayla Inara Qalbi', '4D-2025'),
  ('Latisha Kinara Putri Liriko', '4D-2025'),
  ('Marissa Putri Almahyra', '4D-2025'),
  ('Mikhayla Tsurayya Jannah', '4D-2025'),
  ('Qanita Mumtaz Gredifa', '4D-2025'),
  ('Rumaisha Kayyisah', '4D-2025'),
  ('Salma Rumaysho Qoyyimah', '4D-2025'),
  ('Sarah Ayasha Sadina', '4D-2025'),
  ('Shakyla Galih Ruslan', '4D-2025'),
  ('Tranquilia Syifa Handriana', '4D-2025');

-- Insert participants for class 5A
INSERT INTO public.participants (name, class_code) VALUES
  ('Abyan Arkaan Aimar', '5A-2025'),
  ('Arshaka Virendra Andrian', '5A-2025'),
  ('Dzaky Adhyasta Kanaya Gufron', '5A-2025'),
  ('Faisal Rizqi Alfatih', '5A-2025'),
  ('Fattah Ludy Fachruddin', '5A-2025'),
  ('Ibrahim Azzam Abdurrahman', '5A-2025'),
  ('Irgi Al Fatih', '5A-2025'),
  ('Jeevan Irsyad Virendra Prasetyo', '5A-2025'),
  ('Keefe Muhammad Brilian', '5A-2025'),
  ('Khalifi Zayan Prasetio', '5A-2025'),
  ('Mika Abdul Rasyid', '5A-2025'),
  ('Muhammad Alfin Fadhil Anindya', '5A-2025'),
  ('Muhammad Arkan Hamizan Mukti', '5A-2025'),
  ('Muhammad Atharrasyid Chalief', '5A-2025'),
  ('Muhammad Gibran Wirasena', '5A-2025'),
  ('Muhammad Imam Khaibar', '5A-2025'),
  ('Muhammad Rayi Abdurrahman', '5A-2025'),
  ('Muhammad Syafiq Abdurasyiid', '5A-2025'),
  ('Muhammad Syafiq Abqori Hidayat', '5A-2025'),
  ('Muhammad Zunan Arrayyan', '5A-2025'),
  ('Rafi Ahmad Darmansyah', '5A-2025'),
  ('Raja Alem Zeroun', '5A-2025'),
  ('Uwais Al Qarni', '5A-2025');

-- Insert participants for class 5B
INSERT INTO public.participants (name, class_code) VALUES
  ('Arda Muhammad Prasetyo', '5B-2025'),
  ('Arim Usamah Al Ahmad', '5B-2025'),
  ('Azka Putra Muhammad', '5B-2025'),
  ('Danish Rayyan Prayogi', '5B-2025'),
  ('El Rajabi Putra Wibisono', '5B-2025'),
  ('Khalid Hijazi Hadianto', '5B-2025'),
  ('Mamoru Sabar Ibrahim', '5B-2025'),
  ('Muhammad Ammar As Sajjad', '5B-2025'),
  ('Muhammad Anargya Daniswara', '5B-2025'),
  ('Muhammad Faqih Saputra', '5B-2025'),
  ('Muhammad Rasya Alfath Kadaris', '5B-2025'),
  ('Muhammad Rizieq Ar Rasyad', '5B-2025'),
  ('Muhammad Syarif ''Abdillah', '5B-2025'),
  ('Muhammad Zakhwan Muzakky', '5B-2025'),
  ('Muhammad Zidane Syathari', '5B-2025'),
  ('Renzie Al-Akma Putra Adikusumah', '5B-2025'),
  ('Saami Alfarezy Putra Prayoga', '5B-2025'),
  ('Shafwan Karim Malik Saragih', '5B-2025'),
  ('Umar Hanif Abdurrohman', '5B-2025'),
  ('Zaid Takeru Nurhadi', '5B-2025'),
  ('Zhafran Al Athaya Ahryandri', '5B-2025');

-- Insert participants for class 5C
INSERT INTO public.participants (name, class_code) VALUES
  ('Adzkia Kamila Adhiyaul Jannah', '5C-2025'),
  ('Alula Farzana Ayunindya', '5C-2025'),
  ('Alya Medina Natakusuma', '5C-2025'),
  ('Anja Thrisha Prima', '5C-2025'),
  ('Ayko Moria Khumairah', '5C-2025'),
  ('Della Atara Widjaya', '5C-2025'),
  ('Fatiah Khansa Farasyi', '5C-2025'),
  ('Ghaitsa Safiya Salsabila', '5C-2025'),
  ('Hanum Fatiya Rayyan', '5C-2025'),
  ('Jasmine Mikayla Mihrimaulana', '5C-2025'),
  ('Kimaya Ramaniya', '5C-2025'),
  ('Nadiyah Rabiah Kanata', '5C-2025'),
  ('Raden Khaliluna Qisya Azzahra', '5C-2025'),
  ('Raden Lubna Eiliyah Azhar', '5C-2025'),
  ('Shafiyyah Azra Aulia', '5C-2025'),
  ('Shakilla Lunetta Zata Amani', '5C-2025'),
  ('Shofiyya Ramadhani Umbara', '5C-2025'),
  ('Syahnaz Zhafira Shanni', '5C-2025');

-- Insert participants for class 5D
INSERT INTO public.participants (name, class_code) VALUES
  ('Adeeva Nahda Kalila', '5D-2025'),
  ('Aksamala Senja', '5D-2025'),
  ('Armeera Kinan Putri Rahmadi', '5D-2025'),
  ('Azahara Sofia', '5D-2025'),
  ('Fathiya Aliyya Zulkifly', '5D-2025'),
  ('Fayza Dzakiyyah Husna', '5D-2025'),
  ('Ghaisani Shasmecka Koska', '5D-2025'),
  ('Gyanada Akeyla Adelsa', '5D-2025'),
  ('Hanna Diana Dikson', '5D-2025'),
  ('Jauza Athifah Khayyirah', '5D-2025'),
  ('Kaylanisa Qirani Salsabila', '5D-2025'),
  ('Maryam Syakira Budiman', '5D-2025'),
  ('Najla Raihanah Asy Syaima', '5D-2025'),
  ('Raika Ramadhani Adam', '5D-2025'),
  ('Rania Thara Azzahra', '5D-2025'),
  ('Shafiyyah Atthahirah Azhari', '5D-2025'),
  ('Shofiyyah Tsuroyya Adz Dzakiyyah', '5D-2025'),
  ('Yasmin', '5D-2025'),
  ('Zaura Diwani Fathadina', '5D-2025');

-- Insert participants for class 6A
INSERT INTO public.participants (name, class_code) VALUES
  ('Abqary Anfield Koeswardhana', '6A-2025'),
  ('Alkenzo Azka Bimo Al-Ma''ruf', '6A-2025'),
  ('Elmayka Alaric Wiepuar', '6A-2025'),
  ('Emirsyah Oemar Abdillah', '6A-2025'),
  ('Faqih Ghinan As Sakha', '6A-2025'),
  ('Ghazi Mazaya Joedawinata', '6A-2025'),
  ('Hanan Elyazeed Hilman', '6A-2025'),
  ('Muhammad Abi Dzar Al Ghifari', '6A-2025'),
  ('Muhammad Agha Zaidan Pranoto', '6A-2025'),
  ('Muhammad Elang Taqy Syakir', '6A-2025'),
  ('Muhammad Faiz Alfatih', '6A-2025'),
  ('Muhammad Fathan Shaqeel Almerazka', '6A-2025'),
  ('Muhammad Naufal Ibadurrahman', '6A-2025'),
  ('Muhammad Salman Abdillah', '6A-2025'),
  ('Muhammad Syahiddan Murabbi', '6A-2025'),
  ('Raid Ammar Ma''Ruf', '6A-2025'),
  ('Reyshan Athallah Prasetyo', '6A-2025');

-- Insert participants for class 6B
INSERT INTO public.participants (name, class_code) VALUES
  ('Affan Diyanto Junio', '6B-2025'),
  ('Akhtar Yusuf Hamizan', '6B-2025'),
  ('Akmal Lathif Khalifah Indrawan', '6B-2025'),
  ('Athar Eijaz Idhika', '6B-2025'),
  ('El Azzam Hafidz Mugiharjanto', '6B-2025'),
  ('Gavin Genio', '6B-2025'),
  ('Ghazi Hanania', '6B-2025'),
  ('Hasan Amzar Maulana', '6B-2025'),
  ('Karim Benzema', '6B-2025'),
  ('Kenzo Eshan Devanka Prasetyo', '6B-2025'),
  ('Mahavir Maqil Adikusumah', '6B-2025'),
  ('Marva Atthalah Putra Liriko', '6B-2025'),
  ('Muhammad Arsyad Faqih', '6B-2025'),
  ('Muhammad Ihsan', '6B-2025'),
  ('Muhammad Reinard Mishary Al Afasy Hendra Karya', '6B-2025'),
  ('Rayyan Akhtar Rasydan', '6B-2025'),
  ('Zafran Alaric Maulana', '6B-2025');

-- Insert participants for class 6C
INSERT INTO public.participants (name, class_code) VALUES
  ('Almeda Danastri Havies', '6C-2025'),
  ('Aviana Raisya Putri Maharani', '6C-2025'),
  ('Hava Rakana Aurellia', '6C-2025'),
  ('Humaira Izza Syauqina', '6C-2025'),
  ('Inara Qaireen Nisa', '6C-2025'),
  ('Insyira Rahiel Prasetyo', '6C-2025'),
  ('Irena Kania Matauch', '6C-2025'),
  ('Kalila Avani Priyohutomo', '6C-2025'),
  ('Khanza Aqila Salsabila Cahyadi', '6C-2025'),
  ('Kinandifa Nadha Kharisma', '6C-2025'),
  ('Malaeka Aqeela Sakhi', '6C-2025'),
  ('Malika Rahmatunnisa', '6C-2025'),
  ('Nada Shafia Zareen', '6C-2025'),
  ('Naura Hasna Sofiah Madina', '6C-2025'),
  ('Queensha Nur Kalila', '6C-2025'),
  ('Raisa Shakila Arafah', '6C-2025'),
  ('Salha Syalham Baraba', '6C-2025'),
  ('Shabia Prameswari Rafidityaputri', '6C-2025'),
  ('Siti Shaqeela Humairah', '6C-2025'),
  ('Syakiela Adieba Bintan As-Sidiq', '6C-2025'),
  ('Tanisha Inaaya', '6C-2025');

-- Insert participants for class 6D
INSERT INTO public.participants (name, class_code) VALUES
  ('Adiva Keisya Azzahra', '6D-2025'),
  ('Alikha Zahira Wiguna', '6D-2025'),
  ('Alisha Zahra Queenaya', '6D-2025'),
  ('Disya Kinarian Fazal', '6D-2025'),
  ('Dzakira Hadzkadina Hakiki', '6D-2025'),
  ('Hafshah', '6D-2025'),
  ('Hasya Kalonika Althafunnisa', '6D-2025'),
  ('Haura Shafiyyah Katyasha Butarbutar', '6D-2025'),
  ('Kalea Aqilla Tasymaira', '6D-2025'),
  ('Keenaira Yumna Setianegara', '6D-2025'),
  ('Khansa Nafisa', '6D-2025'),
  ('Khanaya Shakila Handari', '6D-2025'),
  ('Kiandra Tasanee Ayunda', '6D-2025'),
  ('Muezza Kimi Az Zahra', '6D-2025'),
  ('Naquita Izzara Akbar', '6D-2025'),
  ('Naura Nadhifa Taqiyya', '6D-2025'),
  ('Pearl Malika Ahmadi', '6D-2025'),
  ('Qalesya Khairunnisa Mecca', '6D-2025'),
  ('Sabeenoura Atmakamila Nugraha', '6D-2025'),
  ('Shafa Azzalea Syakira', '6D-2025');

-- Initialize scores for all participants with default score of 0
INSERT INTO public.scores (participant_id, score)
SELECT id, 0 FROM public.participants;
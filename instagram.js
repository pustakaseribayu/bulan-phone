/* =====================================================================
   BULAN 🌑'S INSTAGRAM  (@sate_bulan)
   This one file is shown on ALL SIX phones. Edit it here only, once.

   ADDING A PICTURE
   1. Upload the picture into this repository (Add file > Upload files).
      Name it simply, all lowercase, no spaces, e.g. rendang.jpg
   2. Find the empty  "img": ""  next to the "idea" that describes it.
   3. Type the name inside the quotes:  "img": "rendang.jpg"
   4. Commit changes. Wait 2 minutes. All six phones update.
   Profile picture goes in "pic". A highlight circle uses its first picture
   automatically ("cover" only if you want a different one).

   "idea" is a note for you. Readers never see it.
   ===================================================================== */

PSB_IG("bulan", {

  // ---------- PROFILE ----------
  user: {
    "handle": "sate_bulan",
    "name": "Bulan 🌑",
    "pic": "https://images.pexels.com/photos/28948485/pexels-photo-28948485.jpeg?auto=compress&cs=tinysrgb&w=400",
    "pic_idea": "Gambar bulan / gambar sate / gambar kucing hitam",
    "bio": "Budak uni! 📚\nGerai Sate Ikan di Pasar Malam Sri Kundang: 8.00 p.m. - 12.00 a.m 🐟",
    "followers": 967,
    "following": 480,
    "highlights": [   // the circles under the bio
      {"title": "Uni Life", "cover": "", "frames": [
        {"text": "😵‍💫", "img": "https://images.pexels.com/photos/12561284/pexels-photo-12561284.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar buku / assignment"},
        {"text": "", "img": "https://images.pexels.com/photos/10949671/pexels-photo-10949671.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar keyboard"},
        {"text": "", "img": "https://images.pexels.com/photos/30561676/pexels-photo-30561676.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar kelas"},
      ]},
      {"title": "Keluarga", "cover": "", "frames": [
        {"text": "", "img": "https://images.pexels.com/photos/37670624/pexels-photo-37670624.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar Nenek"},
        {"text": "", "img": "https://images.pexels.com/photos/20089303/pexels-photo-20089303.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar makan dengan Harun"},
        {"text": "", "img": "https://images.pexels.com/photos/36579884/pexels-photo-36579884.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar mereka lepak"},
      ]},
      {"title": "Sate Nenek", "cover": "", "frames": [
        {"text": "RM1 secucuk"},
        {"text": "Nenek suruh rajin senyum sikit", "img": "https://images.pexels.com/photos/18491579/pexels-photo-18491579.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar orang ramai"},
        {"text": "", "img": "https://images.pexels.com/photos/37368948/pexels-photo-37368948.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar sate"},
        {"text": "", "img": "https://images.pexels.com/photos/37189123/pexels-photo-37189123.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar bungkus-bungkus"},
        {"text": "", "img": "https://images.pexels.com/photos/15565035/pexels-photo-15565035.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar pasar malam"},
      ]},
    ]
  },

  // ---------- STORIES (the ring around the profile picture) ----------
  stories: [
    {"text": "Gerai dah buka! 🐟", "img": "https://images.pexels.com/photos/31499634/pexels-photo-31499634.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar kedai / pasar malam", "time": "3h"},
    {"text": "Abang Jebat betul-betul order 70 cucuk 😭", "time": "1h"},
  ],

  // ---------- POSTS (newest first) ----------
  posts: [
    {
      "img": "https://images.pexels.com/photos/37233980/pexels-photo-37233980.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar sate",
      "caption": "Malam ni nenek dan Bulan akan buka gerai sampai habis jualan! RM1 secucuk 🐟",
      "time": "8 hours ago",
      "likes": ["jebat"], "extra": 67,
      "comments": [
        {"by": "jebat", "t": "Sediakan 70 cucuk. Nak bawa balik untuk orang office.", "time": "8h"},
        {"by": "anggun", "t": "@jebat.f_mutiara Kenapa? Kena balik lewat lagi ke?", "time": "8h"},
        {"by": "jebat", "t": "@anggun.omar Ye awak, kami semua nak stay overnight untuk siapkan projek ni.", "time": "8h"},
        {"by": "nuha", "t": "@jebat.f_mutiara nak 10 boleh?", "time": "8h"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/34172034/pexels-photo-34172034.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar lepak / healing / spend time dengan Nenek",
      "caption": "AKHIRNYA CUTI SEM",
      "time": "1 week ago",
      "likes": ["anggun"], "extra": 17,
      "comments": [
        {"by": "anggun", "t": "Nenek ada teman dah 🥰", "time": "1w"},
        {"by": "bulan", "t": "@anggun.omar Iya akak hehe", "time": "1w"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/6539020/pexels-photo-6539020.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar kertas bersepah",
      "caption": "Assignments 😵",
      "time": "3 weeks ago",
      "likes": ["nuha"], "extra": 102,
      "comments": [
        {"by": "atul", "t": "Sama 😞", "time": "3w"},
        {"by": "harun", "t": "syukur aku dah habis belajar", "time": "3w"},
        {"by": "nuha", "t": "Fighting Bulan!", "time": "3w"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/16052430/pexels-photo-16052430.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar makanan / mangkuk tingkat",
      "caption": "Abang @harunila_ datang kolej Bulan. Semua dia masak sendiri!",
      "time": "1 month ago",
      "likes": ["nuha"], "extra": 98,
      "comments": [
        {"by": "harun", "t": "bekas pelajar kulinari kan, mestilah kena tunjuk skill 😎", "time": "4w"},
        {"by": "nuha", "t": "cuba datang tempat latihan saya @harunila_. nak rasa juga masakan abang tu", "time": "4w"},
        {"by": "harun", "t": "nanti aku fikir.", "time": "4w"},
        {"by": "nuha", "t": "tak nak nanti. fikir sekarang 😠", "time": "4w"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/32140177/pexels-photo-32140177.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar kubur / gambar bangunan kolej",
      "caption": "Datuk, Bulan nak bagitahu yang Bulan dapat masuk universiti.",
      "time": "3 months ago",
      "likes": ["nuha"], "extra": 98,
      "comments": [
        {"by": "anggun", "t": "Alhamdulillah. Kalau nak beli barang nanti, bagitahu akak tau.", "time": "12w"},
        {"by": "harun", "t": "nanti aku hantarkan barang-barang kau ya, Bulan. tak perlu susahkan nenek.", "time": "12w"},
        {"by": "nuha", "t": "BUDAK KECIK KITA DAH BESAR", "time": "12w"},
        {"by": "jebat", "t": "Aku ada kalkulator lama yang kau boleh guna", "time": "12w"},
        {"by": "atul", "t": "Tahniah Bulan", "time": "12w"},
      ]
    },
  ]
});

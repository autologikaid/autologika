import type { Article } from "../../../types/content";

export const airIntakeSystemArticle: Article = {

// =====================================================
// IDENTITAS
// =====================================================

    id: 1,

    title: "Mengenal Sistem Air Intake Mobil",

    slug: "air-intake-system",

// =====================================================
   // RINGKASAN
   // =====================================================

    excerpt: "Pelajari bagaimana udara masuk ke mesin mobil dari filter udara hingga ruang bakar.",

    description: "Artikel lengkap mengenai sistem air intake mobil mulai dari filter udara, sensor MAF, throttle body hingga intake manifold.",

// =====================================================
// KATEGORI
// =====================================================

    categories: [
        "Air Intake"
    ],

    level: "Pemula",

    // =====================================================
    // MEDIA
    // =====================================================

    thumbnail: "/images/articles/thumbnails/T001-air-intake.webp",

    image: "/images/articles/heroes/H001-air-intake.webp",

// =====================================================
// STATUS
// =====================================================

    featured: true,

    status: "published",

    publishedAt: "2026-07-13",

    author: "AutoLogika.id",

// =====================================================
// SEO
// =====================================================

    seoTitle:
    "Mengenal Sistem Air Intake Mobil: Fungsi, Komponen, dan Cara Kerja",
    seoDescription:
    "Pelajari sistem air intake mobil secara lengkap mulai dari filter udara, sensor MAF, sensor IAT, throttle body hingga intake manifold.",
    keywords:[
        "air intake mobil",
        "sistem air intake",
        "filter udara",
        "sensor MAF",
        "sensor IAT",
        "throttle body",
        "intake manifold"
    ],

    tags: [
        "air intake",
        "filter udara",
        "throttle body"
    ],

// =====================================================
// RELASI
// =====================================================

    relatedDiagrams: [
        "alur-intake"
    ],

// =====================================================
// ISI ARTIKEL
// =====================================================

body: `
    <h2 id="ringkasan">Ringkasan</h2>
    <p>
    Sistem Air Intake itu ibarat pintu utama udara ke mesin mobil. Begitu udara masuk, dia nggak langsung sampai ke ruang bakar. Pertama-tama, udara harus melewati filter udara, lalu mampir ke sensor MAF dan sensor IAT, terus lanjut ke throttle body, baru akhirnya masuk ke intake manifold sebelum berakhir di ruang bakar. Setiap komponen tadi punya tugas masing-masing, tapi mereka semua saling terhubung supaya pembakaran di mesin bisa berjalan dengan maksimal. Hasilnya? Tenaga mesin tetap oke, konsumsi bahan bakar irit, dan emisi nggak berlebihan.
	</p>

    <h2 id="pendahuluan">Pendahuluan</h2>

    <p>
    Baik mesin bensin ataupun diesel, semuanya butuh tiga hal utama biar bisa nyala dan menghasilkan tenaga: udara, bahan bakar, dan satu lagi, entah itu api dari busi atau tekanan kompresi. Dari tiga unsur itu, udara jadi yang paling dulu masuk lewat jalur khusus yang kita sebut <em>Air Intake System</em>.
    </p>

    <p>
    Realitanya, banyak orang seringnya cuma ingat ganti oli mesin atau isi bensin, tapi malah lupa soal kualitas udara yang masuk. Padahal, udara yang bersih dan nggak terhambat bikin pembakaran jadi lebih baik. Kalau udara terhalang atau banyak kotoran, mesin bisa ngempos, bensin makin boros, bahkan emisi gas buangnya naik.
    </p>
    
    <p>
    Lewat artikel ini, kita bakal cari tahu perjalanan udara mulai dari luar mobil sampai ke ruang bakar, kenalan satu per satu sama komponen yang dia lewatin, dan paham kenapa merawat sistem air intake itu penting banget buat kesehatan mesin.
	</p>

    <h2 id="apa-itu">Apa Itu Sistem Air Intake?</h2>
    
    <p>
    Sistem air intake adalah kumpulan komponen yang mengalirkan udara dari luar ke ruang bakar mesin. Tugasnya bukan sekadar menyalurkan udara, tapi memastikan udara yang masuk kadar, tekanan, suhu, dan kebersihannya sesuai kebutuhan mesin.
    </p>
    
    <p>
    Di mobil-mobil modern, sistem intake ini juga terhubung ke beragam sensor elektronik. Sensor-sensor ini mengirimkan data ke ECU (Engine Control Unit), supaya ECU bisa mengatur berapa banyak bahan bakar yang harus disemprotkan injektor. Tujuannya, campuran udara dan bensin tetap ideal.
	</p>
    
    <p>
    Makanya, kalau ada satu komponen air intake yang bermasalah, efeknya bisa langsung terasa. Tarikan mesin jadi berat, idle nggak stabil, konsumsi bahan bakar boros, sampai lampu Check Engine tiba-tiba menyala.
	</p>

    <h2 id="penting">Kenapa Sistem Air Intake Penting?</h2>
    
    <p>
    Tugas utama air intake simpel: memastikan mesin dapat udara yang cukup dan bersih. Jumlah udara yang masuk itulah yang bakal menentukan seberapa banyak bensin bisa terbakar sempurna. Kalau data udara akurat, pembakaran di silinder pun makin bagus.
    </p>
    
    <p>
    Sistem ini juga bantu mesin lebih irit bahan bakar, menambah tenaga, meredam emisi gas buang, dan menjadi acuan buat ECU lewat data dari sensor-sensor seperti MAF, MAP, atau IAT.
    </p>
    
    <p>
    Jadi jangan remehkan filter udara, throttle body, atau sensor-sensor di jalur intake. Ada gangguan kecil saja di salah satu bagian, performa mobil bisa langsung menurun drastis.
    </p>

    <h2 id="perjalanan">Perjalanan Setetes Udara</h2>
    <p>
    <em> Bayangkan Anda jadi satu partikel udara yang baru terhirup dari sekitar mobil. Kedengarannya sepele, tapi sebelum Anda benar-benar ikut “meledak” di ruang bakar, harus melewati serangkaian komponen yang tugasnya krusial.</em>
    </p>
    
    <p>
    Perjalanan dimulai dari bagian depan mobil. Begitu mesin hidup, tekanan di saluran intake “memanggil” udara dari luar. Tapi udara itu nggak langsung masuk ke mesin karena masih harus melewati beberapa filter dan sensor. Semua proses ini dilewati supaya mesin hanya menerima udara bersih, segar, dan tepat jumlahnya.
    </p>
    
    <p>
    Setiap bagian punya tugas sendiri. Ada yang menyaring debu, menghitung volume udara, mendeteksi suhu, sampai mengatur seberapa banyak udara yang boleh masuk. Semua proses berlangsung dalam hitungan milidetik—dan diulang ribuan kali tiap menit selama mesin beroperasi.
    </p>
    
    <p>
    Yuk, kita lihat satu per satu jalurnya.

    <h2 id="filter">1. Filter Udara – Gerbang Pertama</h2>

    <figure>
    <img src="/images/articles/roadmaps/001 air intake/R001-filter-udara.webp" alt="Roadmap pembelajaran air intake">
    <figcaption>Gambar 1. Filter Udara</figcaption>
    </figure>

    
    <p>
    Begitu masuk, udara langsung bertemu si <em>Filter Udara</em>. Fungsinya? Sederhana tapi penting—menyaring debu, pasir, serbuk, daun kecil, atau partikel asing lain dari udara luar.    
    <p>
    Kalau partikel itu lolos, mereka bisa bikin dinding silinder, piston, katup, dan bagian dalam mesin cepat aus. Makanya, filter udara jadi garis pertahanan pertama buat mesin.
    </p>
    
    <p>
    Selama filter bersih, udara pun bebas mengalir. Tapi kalau filter terlalu kotor, aliran udara bakal terhambat, mesin jadi loyo, dan bensin pun boros.
    </p>

    <h2 id="maf">2. Sensor MAF – Penghitung Udara</h2>

    <figure>
    <img src="/images/articles/roadmaps/001 air intake/R002-sensor-maf.webp" alt="Roadmap pembelajaran air intake">
    <figcaption>Gambar 2. Sensor MAF</figcaption>
    </figure>
    
    <p>
    Selepas filter udara, di banyak mobil modern, udara akan melewati sensor Mass Air Flow (MAF). Tugasnya menghitung seberapa banyak udara benar-benar masuk ke mesin.
    </p>
    
    <p>
    Data dari sensor MAF ini dikirim ke ECU. Dari situ, ECU bisa mengatur banyaknya bensin yang harus diinjeksikan, supaya pembakarannya ideal.
	</p>
    
    <p>
    Kalau sensor MAF kotor atau rusak, data yang masuk ke ECU jadi ngaco. Efeknya, campuran udara dan bensin malah terlalu kaya atau miskin, dan mesin kehilangan performa.
    </p>
    
    <h2>3. Sensor IAT – Pengukur Suhu Udara</h2>

    <figure>
    <img src="/images/articles/roadmaps/001 air intake/R003-sensor-iat.webp" alt="Roadmap pembelajaran air intake">
    <figcaption>Gambar 3. Sensor IAT</figcaption>
    </figure>
    
    <p>
    Selain volume, suhu udara juga penting buat pembakaran. Di sini, sensor <em>Intake Air Temperature (IAT)</em> berperan.
    </p>
    
    <p>
    Udara dingin itu lebih rapat daripada udara panas. Dengan suhu yang tercatat di sensor IAT, ECU bisa menyesuaikan semprotan bahan bakar dan waktu pengapian. Hasilnya, mesin terus irit dan efisien, mau cuaca panas atau dingin.
    </p>
    
    <p>
    Walau ukurannya kecil, peran sensor ini vital—terutama ketika cuaca berubah atau mobil digunakan di daerah yang ekstrim.
    </p>

    <h2 id="throttle">4. Throttle Body – Gerbang Pengatur Udara</h2>

    <figure>
    <img src="/images/articles/roadmaps/001 air intake/R004-throttle-body.webp" alt="Roadmap pembelajaran air intake">
    <figcaption>Gambar 4. Throttle Body</figcaption>
    </figure>
    
    <p>
    Setelah semua sensor, udara masuk lewat <em>throttle body</em>. Inilah “pintu” utama—mengatur seberapa banyak udara boleh masuk ke mesin.
    </p>
    
    <p>
    Pijak pedal gas, throttle body terbuka lebar; lepas gas atau idle, throttle menutup nyaris rapat, supaya putaran mesin stabil.
    </p>
    
    <p>
    Di mobil-mobil keluaran sekarang, throttle body dikendalikan langsung ECU. Kalau throttle body kotor, sensasinya pun kerasa: mesin suka tersendat saat langsam atau respons gas jadi telat.
	</p>
    
    <p>
    Detail soal throttle body nanti akan dibahas di artikel khusus AutoLogika.ID.
    </p>
    
    <h2 id="manifold">5. Intake Manifold – Pembagi Udara</h2>
    
    <figure>
    <img src="/images/articles/roadmaps/001 air intake/R005-intake-manifold.webp" alt="Roadmap pembelajaran air intake">
    <figcaption>Gambar 5. Intake Manifold</figcaption>
    </figure>

    <p>
    Setelah throttle body, giliran intake manifold yang bekerja. Tugasnya membagi udara secara merata ke tiap silinder mesin.
    </p>
    
    <p>
    Distribusi yang rata bikin tiap silinder menghasilkan tenaga sama kuat, mesin pun jadi lebih halus dan efisien.
    </p>
    
    <p>
    Bentuk intake manifold juga didesain khusus, biar aliran udara tetap lancar di semua putaran mesin.
    </p>

    <h2 id="ecu">Bagaimana ECU Memanfaatkan Semua Data Ini?</h2>
    
    <p>
    Sepanjang udara berjalan di sistem intake, ECU sibuk mengumpulkan dan mengolah data dari beragam sensor. Data inilah yang dipakai buat menentukan seberapa banyak bahan bakar harus disemprotkan, kapan pengapian terjadi, dan strategi kerja mesin lainnya.
    </p>
    
    <p>
    Semakin akurat data ke ECU, makin optimal juga proses pembakarannya. Sebaliknya, kalau ada data sensor yang meleset, performa mesin langsung drop—meskipun komponen mekanis lainnya masih oke.
    </p>
    
    <p>
    Karena itu, sensor-sensor di sistem air intake punya peran sepenting komponen mekanis.
    </p>

    <h2 id="gangguan">Gangguan yang Sering Terjadi</h2>
    
    <p>
    Meski kelihatannya simpel, sistem air intake suka bikin masalah kalau sudah tua atau jarang dirawat.
    </p>
    
    <ul>
    <li>Filter udara tersumbat debu.</li>
    <li>Sensor MAF kotor.</li>
    <li>Sensor IAT mengalami kerusakan.</li>
    <li>Throttle body dipenuhi karbon.</li>
    <li>Selang intake bocor.</li>
    <li>Klem saluran udara longgar.</li>
    </ul>
    
    <p>
    Efeknya? Tarikan mesin berat, konsumsi bensin boros, idle nggak stabil, sampai lampu Check Engine nyala tiba-tiba.
</p>

    <h2 id="kesimpulan">Kesimpulan</h2>
    
    <p>
    Sistem air intake termasuk jantung utama di kendaraan modern. Tugasnya lebih dari sekadar mengalirkan udara—sistem ini memastikan udara yang masuk jumlahnya pas, suhunya oke, dan bersih.
    </p>
    
    <p>
    Masing-masing komponen saling berkaitan, jadi kerusakan kecil pun bisa merusak performa mesin secara keseluruhan.
    </p>
    
    <p>
    Di artikel-artikel berikutnya, AutoLogika bakal mengupas satu per satu komponen ini. Anda jadi lebih paham cara kerja, gejala kerusakan, dan tips merawatnya dengan gampang.
    </p>
   
    `,

    
// =====================================================
// KNOWLEDGE BOX
// =====================================================

    knowledgeBox:{
        type:"fact",
        title:"Tahukah Anda?",
        content:"Udara dingin memiliki massa jenis lebih tinggi dibanding udara panas sehingga mengandung lebih banyak oksigen."
    },

};
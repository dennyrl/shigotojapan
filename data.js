/* ==========================================================================
   Shigoto Japan — Sample Data (Kamus, Email Templates, FAQ, Loker Jepang)
   ========================================================================== */

const INDUSTRIES = [
  { id: 'all', name: 'Semua', jp: '全分野' },
  { id: 'manufacturing', name: 'Manufacturing', jp: '製造' },
  { id: 'it', name: 'Information Technology', jp: 'IT関係' },
  { id: 'healthcare', name: 'Healthcare', jp: '介護' },
  { id: 'kumiai', name: 'Kumiai', jp: '組合' },
  { id: 'tourism', name: 'Tourism', jp: '観光' },
  { id: 'finance', name: 'Finance', jp: '経理' },
  { id: 'fnb', name: 'Food & Beverage', jp: '飲食業' },
  { id: 'other', name: 'Lainnya', jp: 'など' }
];

const DICTIONARY_TERMS = [
  // Manufacturing
  {
    id: 'mfg-1',
    industry: 'manufacturing',
    industryLabel: 'Manufacturing',
    kanji: '納期',
    kana: 'のうき',
    romaji: 'nōki',
    meaning: 'Batas waktu pengiriman / delivery date',
    summary: 'Tanggal kesepakatan barang atau komponen harus tiba di gudang pelanggan atau lini produksi.',
    context: 'Sering dipakai di divisi PPIC, Purchasing, dan Sales saat menindaklanjuti supplier yang terlambat.',
    exampleJp: 'この部品の納期は来週の月曜日までにお願いします。',
    exampleRo: 'Kono buhin no nōki wa raishū no getsuyōbi made ni onegai shimasu.',
    exampleId: 'Mohon agar batas waktu pengiriman komponen ini paling lambat Senin minggu depan.'
  },
  {
    id: 'mfg-2',
    industry: 'manufacturing',
    industryLabel: 'Manufacturing',
    kanji: '歩留まり',
    kana: 'ぶどまり',
    romaji: 'budomari',
    meaning: 'Rasio hasil baik / yield rate',
    summary: 'Persentase produk lolos inspeksi kualitas dibandingkan total bahan baku yang masuk produksi.',
    context: 'Metrik wajib dalam laporan harian divisi Quality Control dan Production.',
    exampleJp: '今月のラインAの歩留まりは98.5%に改善しました。',
    exampleRo: 'Kongetsu no rain A no budomari wa 98.5% ni kaizen shimashita.',
    exampleId: 'Yield rate jalur produksi A bulan ini membaik menjadi 98,5%.'
  },
  {
    id: 'mfg-3',
    industry: 'manufacturing',
    industryLabel: 'Manufacturing',
    kanji: '発注書',
    kana: 'はっちゅうしょ',
    romaji: 'hacchūsho',
    meaning: 'Purchase Order (PO) / surat pemesanan',
    summary: 'Dokumen resmi pembelian barang atau jasa yang dikirim ke supplier.',
    context: 'Dipasangkan dengan 見積書 (mitsumorisho / quotation) dan 納品書 (nōhinsho / surat jalan).',
    exampleJp: '承認後、すぐに発注書をサプライヤーへ送付してください。',
    exampleRo: 'Shōningo, sugu ni hacchūsho o sapuraiyā e sōfu shite kudasai.',
    exampleId: 'Setelah disetujui, mohon segera kirimkan PO ke pihak supplier.'
  },
  {
    id: 'mfg-4',
    industry: 'manufacturing',
    industryLabel: 'Manufacturing',
    kanji: '不良品',
    kana: 'ふりょうひん',
    romaji: 'furyōhin',
    meaning: 'Produk cacat / NG (No Good)',
    summary: 'Barang hasil produksi yang tidak memenuhi standar kualitas atau spesifikasi.',
    context: 'Di pabrik Jepang di Indonesia sering juga disebut langsung dengan istilah "NG".',
    exampleJp: '塗装工程で不良品が3件見つかりました。',
    exampleRo: 'Tosō kōtei de furyōhin ga 3-ken mitsukarimashita.',
    exampleId: 'Ditemukan 3 produk cacat pada proses pengecatan.'
  },

  // IT
  {
    id: 'it-1',
    industry: 'it',
    industryLabel: 'IT',
    kanji: '要件定義',
    kana: 'ようけんていぎ',
    romaji: 'yōken teigi',
    meaning: 'Requirement definition / pendefinisian kebutuhan',
    summary: 'Tahap awal pengembangan sistem untuk merumuskan fitur, alur, dan batasan proyek bersama klien.',
    context: 'Kunci bagi IT Project Manager dan Bridge SE (BrSE) saat rapat dengan klien Jepang.',
    exampleJp: '今週中に画面遷移と要件定義を確定させましょう。',
    exampleRo: 'Konshūchū ni gamen sen’i to yōken teigi o kakutei sasemashō.',
    exampleId: 'Mari kita finalisasi alur perpindahan layar dan requirement minggu ini.'
  },
  {
    id: 'it-2',
    industry: 'it',
    industryLabel: 'IT',
    kanji: '仕様変更',
    kana: 'しようへんこう',
    romaji: 'shiyō henkō',
    meaning: 'Perubahan spesifikasi (change request)',
    summary: 'Revisi terhadap desain, perilaku aplikasi, atau aturan bisnis di tengah fase pengerjaan.',
    context: 'Perlu dicatat dampaknya ke jadwal (スケジュール) dan estimasi jam kerja (工数 / kōsū).',
    exampleJp: 'クライアントから仕様変更の依頼がありました。',
    exampleRo: 'Kuraianto kara shiyō henkō no irai ga arimashita.',
    exampleId: 'Ada permintaan perubahan spesifikasi dari pihak klien.'
  },
  {
    id: 'it-3',
    industry: 'it',
    industryLabel: 'IT',
    kanji: '工数',
    kana: 'こうすう',
    romaji: 'kōsū',
    meaning: 'Effort / estimasi jam kerja (man-days)',
    summary: 'Total waktu atau tenaga yang diperlukan untuk menyelesaikan satu fitur atau proyek.',
    context: 'Biasanya dihitung dalam satuan 人日 (nin-nichi / man-day) atau 人月 (nin-getsu / man-month).',
    exampleJp: 'Figmaの修正にはどのくらいの工数がかかりますか。',
    exampleRo: 'Figma no shūsei ni wa dono kurai no kōsū ga kakarimasu ka.',
    exampleId: 'Kira-kira berapa man-day yang dibutuhkan untuk revisi desain di Figma?'
  },

  // Healthcare
  {
    id: 'hc-1',
    industry: 'healthcare',
    industryLabel: 'Healthcare',
    kanji: '申し送り',
    kana: 'もうしおくり',
    romaji: 'mōshiokuri',
    meaning: 'Serah terima informasi antar shift (handover)',
    summary: 'Penyampaian kondisi pasien, jadwal obat, atau kejadian penting kepada tim shift berikutnya.',
    context: 'Wajib dilakukan dengan akurat setiap pergantian shift di rumah sakit atau fasilitas Kaigo.',
    exampleJp: '夜勤スタッフへの申し送りを忘れないでください。',
    exampleRo: 'Yakin sutaffu e no mōshiokuri o wasurenaide kudasai.',
    exampleId: 'Jangan lupa melakukan serah terima informasi ke staf shift malam.'
  },
  {
    id: 'hc-2',
    industry: 'healthcare',
    industryLabel: 'Healthcare',
    kanji: 'バイタル測定',
    kana: 'ばいたるそくてい',
    romaji: 'baitaru sokutei',
    meaning: 'Pengukuran tanda vital (suhu, tensi, nadi)',
    summary: 'Pemeriksaan rutin suhu tubuh, tekanan darah, denyut nadi, dan saturasi oksigen (SpO2).',
    context: 'Aktivitas harian utama bagi Tokutei Ginou Kaigo dan perawat.',
    exampleJp: '朝食前に全員のバイタル測定を行います。',
    exampleRo: 'Chōshoku mae ni zen’in no baitaru sokutei o okonaimasu.',
    exampleId: 'Pengukuran tanda vital seluruh penghuni dilakukan sebelum sarapan.'
  },
  {
    id: 'hc-3',
    industry: 'healthcare',
    industryLabel: 'Healthcare',
    kanji: '移乗介助',
    kana: 'いじょうかいじょ',
    romaji: 'ijō kaijo',
    meaning: 'Bantuan berpindah posisi (mis. ranjang ke kursi roda)',
    summary: 'Teknik pendampingan lansia/pasien untuk berpindah tempat secara aman tanpa mencederai punggung.',
    context: 'Sering muncul pada instruksi harian dan ujian praktik Kaigo.',
    exampleJp: '車椅子への移乗介助は二人で行います。',
    exampleRo: 'Kurumaisu e no ijō kaijo wa futari de okonaimasu.',
    exampleId: 'Bantuan perpindahan ke kursi roda dilakukan oleh dua orang.'
  },

  // Kumiai
  {
    id: 'km-1',
    industry: 'kumiai',
    industryLabel: 'Kumiai',
    kanji: '監理団体',
    kana: 'かんりだんたい',
    romaji: 'kanri dantai',
    meaning: 'Asosiasi pengawas (supervising organization)',
    summary: 'Organisasi nirlaba/koperasi di Jepang yang mengawasi penerimaan dan kesejahteraan peserta magang teknis.',
    context: 'Sering disebut langsung sebagai "kumiai" oleh pekerja Indonesia di Jepang.',
    exampleJp: '困ったことがあれば、まず監理団体の担当者に相談してください。',
    exampleRo: 'Komatta koto ga areba, mazu kanri dantai no tantōsha ni sōdan shite kudasai.',
    exampleId: 'Jika ada kendala, silakan berkonsultasi terlebih dahulu ke penanggung jawab kumiai.'
  },
  {
    id: 'km-2',
    industry: 'kumiai',
    industryLabel: 'Kumiai',
    kanji: '在留資格',
    kana: 'ざいりゅうしかく',
    romaji: 'zairyū shikaku',
    meaning: 'Status izin tinggal / kategori visa',
    summary: 'Klasifikasi hukum yang menentukan jenis pekerjaan dan masa tinggal warga asing di Jepang.',
    context: 'Contoh umum: 特定技能 (Tokutei Ginou), 技術・人文知識・国際業務 (Engineer/Specialist).',
    exampleJp: '在留資格の更新手続きは3か月前から開始できます。',
    exampleRo: 'Zairyū shikaku no kōshin tetsuzuki wa 3-kagetsu mae kara kaishi dekimasu.',
    exampleId: 'Proses perpanjangan izin tinggal dapat dimulai 3 bulan sebelum masa berlaku habis.'
  },

  // Tourism
  {
    id: 'tr-1',
    industry: 'tourism',
    industryLabel: 'Tourism',
    kanji: 'お出迎え',
    kana: 'おでむかえ',
    romaji: 'odemukae',
    meaning: 'Penyambutan tamu dengan hormat',
    summary: 'Proses menyambut kedatangan tamu di bandara, lobi hotel, atau restoran.',
    context: 'Lawan katanya adalah お見送り (omiokuri / mengantar kepulangan tamu).',
    exampleJp: '14時到着のツアー客をお出迎えに行きます。',
    exampleRo: 'Jūyoji tōchaku no tsuā kyaku o odemukae ni ikimasu.',
    exampleId: 'Saya pergi menyambut tamu rombongan tur yang tiba pukul 14.00.'
  },
  {
    id: 'tr-2',
    industry: 'tourism',
    industryLabel: 'Tourism',
    kanji: '旅程表',
    kana: 'りょていひょう',
    romaji: 'ryoteihyō',
    meaning: 'Itinerary / jadwal perjalanan',
    summary: 'Dokumen rincian rute, jam kunjungan, akomodasi, dan makan selama perjalanan wisata.',
    context: 'Wajib dikuasai pemandu wisata (tour guide) dan staf biro perjalanan.',
    exampleJp: '天候により旅程表の一部を変更する場合があります。',
    exampleRo: 'Tenkō ni yori ryoteihyō no ichibu o henkō suru baai ga arimasu.',
    exampleId: 'Sebagian jadwal perjalanan dapat berubah tergantung kondisi cuaca.'
  },

  // Finance
  {
    id: 'fn-1',
    industry: 'finance',
    industryLabel: 'Finance',
    kanji: '棚卸し',
    kana: 'たなおろし',
    romaji: 'tanaoroshi',
    meaning: 'Stock opname / stock taking',
    summary: 'Proses penghitungan fisik stok barang di gudang untuk dicocokkan dengan catatan pembukuan.',
    context: 'Umumnya dilakukan per kuartal, semester, atau akhir tahun fiskal Jepang (Maret).',
    exampleJp: '今月末は決算前の棚卸しを実施します。',
    exampleRo: 'Kongetsumatsu wa kessan mae no tanaoroshi o jisshi shimasu.',
    exampleId: 'Akhir bulan ini kita akan melakukan stock opname sebelum tutup buku.'
  },
  {
    id: 'fn-2',
    industry: 'finance',
    industryLabel: 'Finance',
    kanji: '源泉徴収票',
    kana: 'げんせんちょうしゅうひょう',
    romaji: 'gensen chōshūhyō',
    meaning: 'Bukti potong pajak tahunan (slip pajak)',
    summary: 'Dokumen resmi rincian penghasilan tahunan dan pajak yang sudah dipotong perusahaan.',
    context: 'Penting saat pindah kerja (転職), pengurusan visa, atau pelaporan pajak pribadi.',
    exampleJp: '確定申告のために源泉徴収票を保管しておいてください。',
    exampleRo: 'Kakutei shinkoku no tame ni gensen chōshūhyō o hokan shite oite kudasai.',
    exampleId: 'Harap simpan bukti potong pajak tahunan untuk keperluan pelaporan pajak.'
  },
  {
    id: 'fn-3',
    industry: 'finance',
    industryLabel: 'Finance',
    kanji: '請求書',
    kana: 'せいきゅうしょ',
    romaji: 'seikyūsho',
    meaning: 'Invoice / tagihan pembayaran',
    summary: 'Dokumen penagihan resmi kepada klien atau dari vendor setelah barang/jasa diterima.',
    context: 'Biasanya diikuti tanggal jatuh tempo pembayaran (支払期限 / shiharai kigen).',
    exampleJp: '請求書の振込先情報をもう一度ご確認ください。',
    exampleRo: 'Seikyūsho no furikomisaki jōhō o mōichido gokakunin kudasai.',
    exampleId: 'Mohon periksa kembali informasi rekening tujuan transfer pada invoice.'
  },

  // F&B
  {
    id: 'fb-1',
    industry: 'fnb',
    industryLabel: 'F&B',
    kanji: '仕込み',
    kana: 'しこみ',
    romaji: 'shikomi',
    meaning: 'Persiapan bahan masakan sebelum jam buka',
    summary: 'Proses memotong, meracik bumbu, dan menyiapkan bahan baku dapur sebelum restoran menerima tamu.',
    context: 'Istilah harian wajib di dapur restoran, kafe, maupun kantin pabrik Jepang.',
    exampleJp: '開店1時間前までにランチの仕込みを終えます。',
    exampleRo: 'Kaiten ichijikan mae made ni ranchi no shikomi o oemasu.',
    exampleId: 'Persiapan bahan makan siang diselesaikan 1 jam sebelum toko buka.'
  },
  {
    id: 'fb-2',
    industry: 'fnb',
    industryLabel: 'F&B',
    kanji: '異物混入',
    kana: 'いぶつこんにゅう',
    romaji: 'ibutsu konnyū',
    meaning: 'Kontaminasi benda asing pada makanan',
    summary: 'Insiden masuknya rambut, plastik, atau benda non-pangan ke dalam produk makanan.',
    context: 'Standar higiene Jepang sangat ketat terhadap pencegahan 異物混入.',
    exampleJp: '異物混入を防ぐため、衛生管理を徹底してください。',
    exampleRo: 'Ibutsu konnyū o fusegu tame, eisei kanri o tettei shite kudasai.',
    exampleId: 'Harap jalankan manajemen kebersihan secara ketat untuk mencegah benda asing.'
  },

  // Other
  {
    id: 'ot-1',
    industry: 'other',
    industryLabel: 'Lainnya',
    kanji: '報連相',
    kana: 'ほうれんそう',
    romaji: 'hō-ren-sō',
    meaning: 'Lapor (報告), Hubungi (連絡), Konsultasi (相談)',
    summary: 'Prinsip komunikasi dasar di hampir seluruh perusahaan Jepang agar masalah terdeteksi sejak dini.',
    context: 'Atasan Jepang umumnya lebih menghargai laporan cepat meski kabar buruk daripada diam.',
    exampleJp: 'トラブルが起きた際は、すぐに報連相を徹底しましょう。',
    exampleRo: 'Toraburu ga okita sai wa, sugu ni hōrensō o tettei shimashō.',
    exampleId: 'Saat terjadi masalah, mari segera jalankan pelaporan, komunikasi, dan konsultasi.'
  },
  {
    id: 'ot-2',
    industry: 'other',
    industryLabel: 'Lainnya',
    kanji: '議事録',
    kana: 'ぎじろく',
    romaji: 'gijiroku',
    meaning: 'Notulen rapat / meeting minutes (MoM)',
    summary: 'Ringkasan keputusan rapat, penanggung jawab (PIC), dan tenggat tindak lanjut.',
    context: 'Biasanya dibagikan maksimal 24 jam setelah rapat selesai.',
    exampleJp: '本日の会議の議事録を共有いたします。',
    exampleRo: 'Honjitsu no kaigi no gijiroku o kyōyū itashimasu.',
    exampleId: 'Saya bagikan notulen rapat hari ini.'
  }
];

const EMAIL_TEMPLATES = {
  confirm: {
    subject: '【ご確認のお願い】来週のオンラインミーティング日程について',
    body: `山田様

いつもお世話になっております。
[Nama Perusahaan Anda]の[Nama Anda]です。

来週予定しておりますオンラインミーティングにつきまして、
下記の日程で問題ないかご確認いただけますでしょうか。

■ 日時：1月15日（木）10:00〜11:00（日本時間）
■ 形式：Google Meet（リンクは前日にお送りします）
■ 議題：新製品の納期および仕様確認

ご都合が合わない場合は、候補日を2〜3点お知らせいただけますと幸いです。
お忙しいところ恐れ入りますが、よろしくお願いいたします。`,
    note: 'Catatan konteks: Gunakan selalu 時間 (日本時間 / インドネシア時間) saat mengatur jadwal lintas Jepang–Indonesia agar tidak terjadi salah paham selisih 2 jam.'
  },
  delay: {
    subject: '【お詫び】月次レポート提出遅延のご連絡',
    body: `佐藤部長

お疲れ様です。[Nama Anda]です。

本日17時までに提出予定でした月次レポートにつきまして、
一部データの確認に時間を要しており、提出が遅れております。
大変申し訳ございません。

現在、関連部署と最終確認を進めており、
明日1月16日（金）11:00までにご提出いたします。

ご迷惑をおかけし誠に恐縮ですが、
今しばらくお待ちいただけますと幸いです。`,
    note: 'Catatan konteks: Prinsip 報連相 — laporkan keterlambatan sebelum tenggat waktu habis, sampaikan alasan singkat, dan berikan kepastian jam pengiriman baru.'
  },
  leave: {
    subject: '有給休暇申請のご連絡（2月10日）',
    body: `田中課長

お疲れ様です。[Nama Anda]です。

私用のため、下記の通り有給休暇を取得させていただきたく、ご連絡いたしました。

■ 取得日：2027年2月10日（水）
■ 引き継ぎ：当日の定例報告は、[Nama Rekan]さんにお願いしております。

緊急のご連絡は携帯電話・メールにて対応可能です。
ご承認のほど、よろしくお願いいたします。`,
    note: 'Catatan konteks: Dalam budaya kerja Jepang, selalu sertakan informasi serah terima tugas (引き継ぎ) agar atasan yakin operasional tetap berjalan.'
  }
};

const FAQ_ITEMS = [
  {
    q: 'Apakah buku ini gratis?',
    a: 'Buku ini terdapat 2 versi. Ada yang gratis (Sample) dengan materi terbatas 50 kosakata terminologi manufacturing dan dokumen persiapan mencari kerja, serta versi Premium (berbayar sekali bayar) yang materinya lengkap dan terus diupdate selamanya secara berkala.'
  },
  {
    q: 'Apakah saya bisa belajar bahasa Jepang dasar dengan buku ini?',
    a: 'Handbook ini tidak berfokus mengajarkan huruf hiragana/katakana atau tata bahasa dasar JLPT N5. Fokus utamanya adalah kosakata teknis praktis di dunia kerja, persiapan interview, etika, dan email bisnis bagi kamu yang sedang bersiap masuk atau sudah bekerja di perusahaan Jepang.'
  },
  {
    q: 'Kapan materi dan kamus selesai diupdate?',
    a: 'Database kosakata dan materi di Shigoto Japan bersifat hidup dan terus diperbarui secara berkala sesuai dinamika industri dan masukan dari para kontributor maupun pengguna Premium.'
  },
  {
    q: 'Apakah saya bisa request materi?',
    a: 'Bisa. Pengguna akses Premium dan Pelajar dapat mengajukan permintaan penambahan kosakata dari divisi atau industri tertentu agar kami prioritaskan pada pembaruan berikutnya.'
  },
  {
    q: 'Apakah ada mentor yang akan mengajari materi secara langsung sesuai yang terdapat di buku?',
    a: 'Saat ini pembelajaran dilakukan secara mandiri melalui handbook digital. Layanan 1 on 1 Mentoring sedang disiapkan dan akan hadir sebagai fitur tambahan (Coming Soon).'
  },
  {
    q: 'Apakah saya bisa bertanya lebih lanjut terkait materi yang tertulis pada buku?',
    a: 'Ya, jika ada penjelasan atau konteks yang kurang jelas, kamu dapat menghubungi admin untuk diteruskan kepada kontributor terkait agar dibantu klarifikasinya.'
  },
  {
    q: 'Apa format yang digunakan untuk buku ini?',
    a: 'Materi disajikan dalam format digital yang mudah diakses dan dicari kapan saja melalui browser di laptop maupun ponsel sehingga lebih efisien daripada file statis biasa.'
  },
  {
    q: 'Apakah saya bisa refund pembelian saya?',
    a: 'Karena produk bersifat akses digital yang langsung terbuka setelah pembelian, pembayaran tidak dapat dikembalikan (non-refundable). Kami sangat menyarankan mencoba versi Sample gratis terlebih dahulu sebelum membeli.'
  },
  {
    q: 'Bagaimana jika saya kehilangan akses ke buku yang telah dibeli?',
    a: 'Cukup hubungi admin melalui WhatsApp dengan menyertakan email atau bukti transaksi pembelianmu, dan tim kami akan membantu memulihkan aksesmu.'
  }
];

const JOB_LISTINGS = [
  {
    id: 'job-dym',
    company: 'DYM Medical Clinic',
    title: 'Japanese Interpreter',
    type: 'Full-time',
    model: 'Full WFO',
    location: 'Jakarta',
    jlpt: 'N2',
    salary: 'Kompetitif (Negotiable)',
    posted: '15 Jun 2025',
    badge: 'Arsip Referensi',
    responsibilities: [
      'Translate documents and conversations to/from Japanese.',
      'Assist with internal operational management.',
      'Handle general translation-related tasks (e.g., receptionist duties and administrative support).',
      'Handle inquiries of reservations and follow up patients via telephone, LINE, WhatsApp, and Email.',
      'Take care of Japanese Outpatient and Japanese MCU patients.'
    ],
    requirements: [
      'Kemampuan bahasa Jepang setara JLPT N2 atau lancar komunikasi bisnis lisan & tulisan.',
      'Ramah, teliti, dan mampu berkoordinasi dengan pasien maupun tim medis.',
      'Pengalaman sebagai interpreter di bidang kesehatan/hospitality menjadi nilai tambah.'
    ],
    benefits: [
      'Lingkungan kerja klinik Jepang internasional yang profesional.',
      'Asuransi kesehatan & tunjangan sesuai kebijakan perusahaan.',
      'Kesempatan mengasah terminologi medis & pelayanan Jepang.'
    ]
  },
  {
    id: 'job-fpt',
    company: 'FPT Software Indonesia',
    title: 'IT Project Manager (Japanese Speaker)',
    type: 'Full-time',
    model: 'Full WFO',
    location: 'South Jakarta, Jakarta',
    jlpt: 'N2',
    salary: 'Kompetitif (Berdasarkan Pengalaman)',
    posted: '15 Jun 2025',
    badge: 'Arsip Referensi',
    responsibilities: [
      'Mengelola jadwal, ruang lingkup, dan komunikasi proyek software dengan klien Jepang.',
      'Menjadi jembatan komunikasi teknis antara tim developer Indonesia dan stakeholder Jepang.',
      'Memantau deliverable, kualitas, serta mitigasi risiko selama siklus proyek berjalan.'
    ],
    requirements: [
      'Minimal JLPT N2 dengan kemampuan bahasa Inggris yang baik menjadi nilai tambah.',
      'Berpengalaman dalam manajemen proyek IT / software development (SDLC).',
      'Siap bekerja secara Full WFO di area Jakarta Selatan.'
    ],
    benefits: [
      'Health & Wellbeing: Asuransi kesehatan swasta (rawat inap, jalan, gigi, kacamata) + BPJS.',
      'Rewards: THR (Annual Bonus) dan Kompensasi PKWT (Contract Bonus).',
      'Pengembangan karir & eksposur langsung dengan klien global.',
      'Laptop fasilitas perusahaan & lingkungan kerja Full WFO di Jakarta Selatan.'
    ]
  },
  {
    id: 'job-mfg-sample',
    company: 'Contoh Loker · Manufaktur Otomotif',
    title: 'Production Control / PPIC Staff (Japanese Speaker)',
    type: 'Full-time',
    model: 'Full WFO',
    location: 'Bekasi / Karawang',
    jlpt: 'N3',
    salary: 'Rp 8.000.000 – Rp 12.000.000',
    posted: 'Contoh Kurasi',
    badge: 'Contoh Format',
    responsibilities: [
      'Membantu koordinasi jadwal produksi dan follow-up 納期 bersama supplier lokal dan Jepang.',
      'Menerjemahkan rapat harian lantai produksi dan laporan bulanan ke manajer Jepang.',
      'Mendukung persiapan dokumen stock opname (棚卸し) bersama tim gudang dan finance.'
    ],
    requirements: [
      'JLPT N3 atau pengalaman bekerja di pabrik Jepang minimal 1 tahun.',
      'Terbiasa mengoperasikan Microsoft Excel dan memahami alur dasar produksi.'
    ],
    benefits: [
      'Tunjangan bahasa Jepang & transportasi.',
      'Makan siang di kantin pabrik dan asuransi kesehatan.'
    ]
  },
  {
    id: 'job-kaigo-sample',
    company: 'Contoh Loker · Fasilitas Lansia Hokkaido',
    title: 'Caregiver (Tokutei Ginou Kaigo)',
    type: 'Full-time (Shift)',
    model: 'On-site (Jepang)',
    location: 'Sapporo / Hakodate, Jepang',
    jlpt: 'N4',
    salary: '¥190.000 – ¥230.000 / bulan',
    posted: 'Contoh Kurasi',
    badge: 'Contoh Format',
    responsibilities: [
      'Melakukan pendampingan aktivitas harian lansia, termasuk bantuan makan dan mobilitas.',
      'Pencatatan kondisi harian, バイタル測定, dan serah terima informasi (申し送り) antar shift.'
    ],
    requirements: [
      'Lulus ujian SSW Kaigo dan kemampuan bahasa Jepang minimal JLPT N4 / JFT-Basic A2.',
      'Memiliki empati, ketelitian, dan kesiapan bekerja sistem shift.'
    ],
    benefits: [
      'Bantuan pengurusan tempat tinggal / asrama.',
      'Asuransi sosial Jepang (Shakai Hoken) & bonus tahunan.'
    ]
  }
];

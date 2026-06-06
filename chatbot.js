// ===== NUTRIVISION CHATBOT (Smart JS, no API) =====
(function() {

  // ===== KNOWLEDGE BASE =====
  // Setiap entry punya: keywords (array), score weight, jawaban
  const KB = [
    // --- SALAM ---
    {
      tags: ['salam'],
      q: ['halo','hai','hello','hi','hey','selamat','pagi','siang','sore','malam','apa kabar','hei'],
      a: '👋 Halo! Aku NutriBot, asisten gizi NutriVision. Aku siap bantu pertanyaanmu seputar nutrisi, menu makan hemat, atau tips fokus belajar. Ada yang mau kamu tanyakan?'
    },
    {
      tags: ['terima kasih'],
      q: ['terima kasih','makasih','thanks','thank you','thx','tq','tx'],
      a: '😊 Sama-sama! Semangat belajar dan jaga pola makannya ya. Kalau ada pertanyaan lain seputar gizi, aku siap bantu!'
    },
    {
      tags: ['identitas'],
      q: ['siapa kamu','kamu apa','apa itu nutribot','nutribot','siapa nutribot','tentang kamu','kamu siapa'],
      a: '🤖 Aku NutriBot! Asisten virtual NutriVision yang fokus soal gizi dan pola makan mahasiswa. Bisa tanya soal nutrisi, menu hemat, tips fokus belajar, atau fitur-fitur di NutriVision.'
    },

    // --- SARAPAN ---
    {
      tags: ['sarapan'],
      q: ['sarapan','breakfast','makan pagi','skip sarapan','tidak sarapan','gak sarapan','belum sarapan','penting sarapan','manfaat sarapan'],
      a: '🌅 Sarapan itu sangat penting! Otak butuh glukosa setelah puasa semalam. Mahasiswa yang sarapan terbukti 20–30% lebih fokus dan berenergi. Menu simpel yang cukup: nasi + telur rebus + teh tawar — harganya di bawah Rp 8.000!'
    },
    {
      tags: ['sarapan','menu pagi'],
      q: ['menu sarapan','ide sarapan','sarapan apa','rekomendasi sarapan','sarapan murah','sarapan sehat','sarapan bergizi','pilihan sarapan'],
      a: '🍳 Menu sarapan hemat & bergizi untuk mahasiswa:\n• Nasi + telur rebus + teh tawar (~Rp 7K)\n• Roti gandum + selai kacang (~Rp 6K)\n• Oatmeal + pisang (~Rp 6K)\n• Bubur ayam sederhana (~Rp 8K)\nKunci: ada karbohidrat + protein supaya energi tahan lama!'
    },

    // --- PROTEIN ---
    {
      tags: ['protein'],
      q: ['protein','sumber protein','makanan protein','tempe','tahu','telur','ikan','daging','kacang','lauk','ayam'],
      a: '💪 Sumber protein murah untuk mahasiswa:\n• Telur ayam (Rp 2K/butir) — paling versatil\n• Tempe (Rp 3K/potong) — protein nabati lengkap\n• Tahu (Rp 2K/potong)\n• Ikan teri/kembung (Rp 5–8K/porsi)\nTarget: 0.8–1g protein per kg berat badan per hari. Jangan skip lauk ya!'
    },
    {
      tags: ['protein','kebutuhan'],
      q: ['berapa protein','kebutuhan protein','protein sehari','cukup protein'],
      a: '📊 Kebutuhan protein harian: 0.8–1g × berat badanmu (kg). Contoh: berat 55kg → butuh sekitar 44–55g protein/hari. Setara dengan 2 telur + 2 potong tempe/tahu + 1 porsi lauk ikan. Mudah dipenuhi tanpa biaya mahal!'
    },

    // --- KARBOHIDRAT ---
    {
      tags: ['karbohidrat'],
      q: ['karbohidrat','karbo','nasi','roti','mie','ubi','singkong','kentang','karbohidrat kompleks','karbohidrat sederhana'],
      a: '🍚 Karbohidrat adalah sumber energi utama otak. Pilih karbohidrat kompleks: nasi, ubi, singkong, atau roti gandum — energinya lebih stabil dan tidak bikin ngantuk cepat. Hindari terlalu banyak nasi putih + gula sekaligus ya!'
    },

    // --- LEMAK ---
    {
      tags: ['lemak'],
      q: ['lemak','fat','minyak','gorengan','lemak sehat','omega','alpukat'],
      a: '🥑 Tidak semua lemak itu jahat! Lemak sehat (omega-3, omega-9) penting untuk fungsi otak. Sumbernya: ikan (tuna, kembung), kacang-kacangan, telur. Yang perlu dibatasi: gorengan berlebihan dan santan kental setiap hari.'
    },

    // --- VITAMIN & MINERAL ---
    {
      tags: ['vitamin','mineral'],
      q: ['vitamin','mineral','vitamin c','vitamin b','zat besi','kalsium','suplemen','multivitamin','anemia','kurang darah'],
      a: '🥬 Mahasiswa sering kekurangan vitamin & zat besi! Solusi murah:\n• Bayam & kangkung (Rp 2–3K) → kaya zat besi\n• Pepaya & pisang (Rp 2–3K) → vitamin C & kalium\n• Tempe & tahu → vitamin B\nCukup 1 porsi sayur + 1 buah per hari sudah sangat membantu. Suplemen hanya perlu kalau asupan makanan benar-benar kurang.'
    },

    // --- SERAT ---
    {
      tags: ['serat'],
      q: ['serat','fiber','sembelit','susah bab','pencernaan','usus','buang air'],
      a: '🌿 Serat penting untuk pencernaan dan menjaga kadar gula darah stabil. Sumber serat murah: sayuran (bayam, kangkung, buncis), buah-buahan, dan kacang-kacangan. Target 25–30g serat/hari. Kalau pencernaan terganggu, tambahkan sayur dan minum air lebih banyak!'
    },

    // --- FOKUS & BELAJAR ---
    {
      tags: ['fokus belajar'],
      q: ['fokus','konsentrasi','belajar','otak','ingatan','memori','susah fokus','tidak fokus','susah konsentrasi','performa belajar','nilai','ujian'],
      a: '🧠 Nutrisi untuk fokus belajar optimal:\n1. Sarapan sebelum jam 9 — aktifkan otak\n2. Protein di pagi hari (telur/tempe) — dopamin & serotonin\n3. Hindari makanan tinggi gula sebelum belajar\n4. Minum air cukup — dehidrasi 1% saja sudah turunkan konsentrasi\n5. Snack pisang atau kacang saat belajar\nMakanan = bahan bakar otak kamu!'
    },

    // --- NGANTUK & LELAH ---
    {
      tags: ['ngantuk'],
      q: ['ngantuk','lelah','capek','lemas','mengantuk','mengantuk saat belajar','sering ngantuk','mudah lelah','tidak berenergi','kurang energi'],
      a: '⚡ Sering ngantuk saat belajar? Penyebab umum:\n1. Skip sarapan → otak kekurangan glukosa\n2. Makan siang terlalu banyak karbo → insulin spike\n3. Dehidrasi → coba minum segelas air dulu!\n4. Kurang tidur (kurang dari 7 jam)\nSolusi cepat: minum air putih + makan pisang + jalan 5 menit. Energi balik!'
    },

    // --- ENERGI ---
    {
      tags: ['energi'],
      q: ['energi','tenaga','stamina','power','semangat','fit','bugar','produktif'],
      a: '🔋 Untuk energi stabil sepanjang hari:\n• Sarapan dengan karbo kompleks + protein\n• Makan siang porsi sedang (jangan terlalu kenyang!)\n• Snack sehat jam 10 dan 15 (pisang, kacang, ubi rebus)\n• Minum air minimal 8 gelas/hari\n• Hindari minuman manis berlebihan — energinya cepat naik lalu turun drastis!'
    },

    // --- BUDGET & HEMAT ---
    {
      tags: ['budget hemat'],
      q: ['budget','hemat','murah','ekonomis','uang','mahasiswa','kost','anak kost','tidak ada uang','modal kecil','minim budget'],
      a: '💰 Tips makan bergizi dengan budget minimal:\n1. Nasi + telur + tempe + sayur = menu terhebat (Rp 8–12K)\n2. Masak sendiri → hemat 40–60%\n3. Beli di warteg/kantin kampus, bukan fast food\n4. Beli bahan di pasar tradisional, bukan supermarket\n5. Pisang & ubi rebus = snack termurah dan paling bergizi\nBudget Rp 25K/hari bisa dapat 3 kali makan bergizi!'
    },
    {
      tags: ['masak sendiri'],
      q: ['masak','masak sendiri','masak di kos','resep','cara masak','menu masak'],
      a: '🍳 Masak sendiri paling hemat! Menu mudah untuk anak kos:\n• Nasi + telur dadar + sayur tumis (15 menit)\n• Sup tahu bayam (20 menit)\n• Tempe goreng orek (10 menit)\nModal Rp 15–20K bisa untuk 2 porsi. Hemat banget dibanding beli!'
    },

    // --- HIDRASI ---
    {
      tags: ['hidrasi'],
      q: ['air','minum','dehidrasi','hydration','haus','kurang minum','air putih','tumbler','8 gelas','target minum'],
      a: '💧 Minum air itu krusial! Dehidrasi ringan (1–2%) sudah cukup menurunkan konsentrasi dan menyebabkan sakit kepala. Target: minimal 8 gelas (2 liter) per hari. Tips: selalu bawa tumbler ke kampus. Air putih gratis di kampus jauh lebih baik dari minuman manis!'
    },

    // --- MINUMAN MANIS ---
    {
      tags: ['gula minuman'],
      q: ['minuman manis','boba','bubble tea','kopi','susu','minuman bergula','es teh','sirup','softdrink','minuman kemasan','energi drink'],
      a: '⚠️ Minuman manis memang enak tapi berbahaya untuk belajar! Gula berlebih → insulin spike → ngantuk dalam 1-2 jam. Kafein dalam kopi boleh tapi jangan lebih dari 2 cangkir/hari dan jangan saat perut kosong. Pilihan terbaik: air putih, teh tawar, atau jus buah tanpa gula.'
    },

    // --- MIE INSTAN ---
    {
      tags: ['mie instan'],
      q: ['mie instan','indomie','mie','mi instan','bakmi','ramen','makan mie'],
      a: '⚠️ Mie instan boleh sesekali tapi jangan setiap hari! Masalahnya: sodium tinggi, nutrisi kurang lengkap, serat hampir nol. Kalau terpaksa makan mie instan, tambahkan: telur, sayuran (bayam/kangkung), dan kurangi setengah bumbu untuk kurangi sodium. Jangan lebih dari 2–3x seminggu ya!'
    },

    // --- KALORI ---
    {
      tags: ['kalori'],
      q: ['kalori','kkal','kebutuhan kalori','berapa kalori','hitung kalori','diet kalori'],
      a: '📊 Kebutuhan kalori mahasiswa aktif:\n• Pria: 2200–2700 kkal/hari\n• Wanita: 1800–2200 kkal/hari\nPembagian ideal: Sarapan 25% • Makan siang 35% • Makan malam 30% • Snack 10%\nJangan sampai di bawah 1500 kkal karena otak butuh minimal itu untuk berfungsi optimal!'
    },

    // --- SNACK ---
    {
      tags: ['snack'],
      q: ['snack','camilan','kudapan','makanan ringan','ngemil','cemilan','jajan'],
      a: '🍎 Snack sehat yang murah dan mengenyangkan:\n• Pisang (Rp 1.5K) → energi cepat + kalium\n• Telur rebus (Rp 2K) → protein tinggi\n• Kacang rebus (Rp 3K) → lemak sehat + protein\n• Ubi rebus (Rp 4K) → serat + energi stabil\n• Pepaya (Rp 3K) → vitamin C\nMakan snack jam 10.00 dan 15.00 supaya tidak lapar berlebihan saat makan besar.'
    },

    // --- MAKAN MALAM ---
    {
      tags: ['makan malam'],
      q: ['makan malam','dinner','malam hari','makan malem','sebelum tidur'],
      a: '🌙 Makan malam yang baik: ringan, tidak berlemak tinggi, dan sebelum jam 9 malam. Pilihan: nasi + sayur bening + tahu/tempe. Hindari mie instan tengah malam — sodium tinggi + langsung tidur itu kombinasi buruk untuk pencernaan dan kualitas tidur.'
    },

    // --- BMI & BERAT BADAN ---
    {
      tags: ['berat badan'],
      q: ['berat badan','bmi','gemuk','kurus','turun berat','naik berat','diet','obesitas','ideal','bb','tb','tinggi badan'],
      a: '⚖️ BMI normal untuk remaja/dewasa muda: 18.5–24.9. Untuk mahasiswa, fokusnya bukan diet ketat, tapi pola makan seimbang dan aktif gerak. Diet terlalu ketat bisa turunkan konsentrasi belajar! Kalau ingin mengatur berat badan, pastikan tetap makan 3x sehari dengan porsi seimbang.'
    },

    // --- TIDUR ---
    {
      tags: ['tidur'],
      q: ['tidur','kurang tidur','insomnia','susah tidur','begadang','sleep','istirahat'],
      a: '😴 Tidur dan nutrisi saling terkait erat! Kurang tidur meningkatkan rasa lapar (hormon ghrelin naik) dan keinginan makan junk food. Tips: hindari kafein setelah jam 3 sore, jangan makan berat 2 jam sebelum tidur. Tidur 7–8 jam = recovery otak dan tubuh yang optimal.'
    },

    // --- OLAHRAGA ---
    {
      tags: ['olahraga'],
      q: ['olahraga','gym','fitness','lari','gerak','aktif','exercise','workout','sport'],
      a: '🏃 Olahraga dan nutrisi adalah kombinasi terbaik! Sebelum olahraga: makan karbo ringan (pisang/roti) 30 menit sebelumnya. Setelah olahraga: konsumsi protein dalam 30 menit (telur, susu, atau tempe) untuk pemulihan otot. Kalau olahraga lebih dari 1 jam, tambah asupan kalori sekitar 200–400 kkal.'
    },

    // --- NUTRISI UMUM ---
    {
      tags: ['nutrisi gizi'],
      q: ['nutrisi','gizi','apa itu gizi','apa itu nutrisi','makronutrisi','mikronutrisi','zat gizi','ilmu gizi'],
      a: '🥗 Nutrisi adalah zat dalam makanan yang dibutuhkan tubuh untuk energi, pertumbuhan, dan fungsi otak.\n\n3 makronutrisi utama:\n• Karbohidrat → sumber energi\n• Protein → membangun sel & otot\n• Lemak → hormon & penyerapan vitamin\n\nMikronutrisi: vitamin & mineral — jumlah kecil tapi dampaknya besar!'
    },

    // --- MENU SEIMBANG ---
    {
      tags: ['gizi seimbang'],
      q: ['gizi seimbang','menu seimbang','makan seimbang','4 sehat','isi piringku','piring sehat','komposisi makan'],
      a: '🍽️ Pedoman "Isi Piringku" untuk 1x makan:\n• ½ piring → sayur & buah\n• ¼ piring → karbohidrat (nasi/ubi/jagung)\n• ¼ piring → protein (lauk hewani/nabati)\nDitambah segelas air putih. Simpel dan bisa dipenuhi dengan budget Rp 10–15K di warteg!'
    },

    // --- REKOMENDASI MENU ---
    {
      tags: ['rekomendasi menu'],
      q: ['rekomendasi','menu','makanan apa','mau makan apa','pilih makanan','saran menu','ide makan','makan apa','lauk apa'],
      a: '🍽️ Untuk rekomendasi menu yang dipersonalisasi sesuai profilmu, buka halaman <strong>Rekomendasi</strong> di menu navigasi! Di sana ada pilihan menu lengkap mulai sarapan, makan siang, malam, dan snack — lengkap dengan info kalori dan budget. Kalau belum isi profil, coba isi dulu di halaman Profil ya!'
    },

    // --- FITUR NUTRIVISION ---
    {
      tags: ['fitur app'],
      q: ['fitur','nutrivision','profil','simulasi','quiz','insight','halaman','menu app','apa saja','cara pakai'],
      a: '📱 Fitur-fitur NutriVision:\n• <strong>Profil</strong> → isi data dirimu untuk rekomendasi personal\n• <strong>Rekomendasi</strong> → pilih menu makan sesuai budget & kebutuhan\n• <strong>Simulasi</strong> → lihat dampak pilihan makanmu terhadap energi & fokus\n• <strong>Quiz</strong> → uji pengetahuan gizimu\n• <strong>Insight</strong> → analisis pola makan & NutriScore-mu\nMulai dari isi Profil dulu ya!'
    },
    {
      tags: ['simulasi'],
      q: ['simulasi','dampak makan','dampak makanan','pengaruh makan','energi simulasi'],
      a: '📈 Halaman Simulasi menunjukkan bagaimana pilihan makananmu memengaruhi energi dan fokus belajar secara visual. Coba bandingkan skenario "Sarapan Lengkap" vs "Skip Sarapan" — bedanya cukup mengejutkan! Buka dari menu navigasi ya.'
    },
    {
      tags: ['quiz'],
      q: ['quiz','kuis','tes','ujian gizi','test pengetahuan','soal gizi'],
      a: '🧪 Uji pengetahuan gizimu di halaman <strong>Quiz</strong>! Ada pertanyaan tentang nutrisi dan hubungannya dengan performa belajar. Skor kamu akan otomatis muncul di halaman Insight sebagai bagian dari NutriScore-mu.'
    },
    {
      tags: ['insight'],
      q: ['insight','analisis','nutriscore','skor gizi','laporan','progress'],
      a: '💡 Halaman Insight menampilkan NutriScore-mu beserta analisis pola makan dan saran personal. Semakin lengkap profilmu dan semakin tinggi skor quiz, semakin akurat insight yang kamu dapat!'
    },

    // --- SAYUR & BUAH ---
    {
      tags: ['sayur buah'],
      q: ['sayur','buah','vegetable','fruit','bayam','kangkung','pisang','pepaya','jeruk','sayuran','buah-buahan'],
      a: '🥦 Sayur dan buah wajib ada setiap hari! Yang murah dan bergizi:\n• Bayam & kangkung (Rp 2–3K) → zat besi, vitamin A\n• Pisang (Rp 1.5–2K/buah) → kalium, energi cepat\n• Pepaya (Rp 3K) → vitamin C, enzim pencernaan\n• Wortel (Rp 3K) → beta-karoten, mata sehat\nCukup 1 porsi sayur + 1 buah per hari sudah sangat berdampak!'
    },

    // --- DIET SPESIFIK ---
    {
      tags: ['vegetarian'],
      q: ['vegetarian','vegan','tidak makan daging','nabati','plant based'],
      a: '🌱 Diet vegetarian bisa sangat sehat untuk mahasiswa! Pastikan protein terpenuhi dari: tempe, tahu, kacang-kacangan, telur (kalau lacto-ovo). Perhatikan juga zat besi (bayam, tempe) dan vitamin B12 yang biasanya ada di produk hewani. Konsultasi ke dokter/ahli gizi jika perlu suplemen B12.'
    },

    // --- PENYAKIT / KONDISI KHUSUS ---
    {
      tags: ['diabetes asam urat'],
      q: ['diabetes','gula darah','asam urat','kolesterol','hipertensi','tekanan darah','penyakit'],
      a: '⚕️ Untuk kondisi kesehatan khusus seperti diabetes, asam urat, atau kolesterol, sebaiknya konsultasikan langsung ke dokter atau ahli gizi ya! Aku bisa bantu soal pola makan umum, tapi saran medis spesifik harus dari tenaga profesional. Jangan tunda periksa ke puskesmas atau klinik kampus!'
    },
  ];

  // ===== SMART MATCHING ENGINE =====
  function getReply(msg) {
    const low = msg.toLowerCase().trim();

    // 1. Cek salam/greeting dulu
    const greetWords = ['halo','hai','hello','hi','hey','selamat pagi','selamat siang','selamat sore','selamat malam'];
    if (greetWords.some(g => low === g || low.startsWith(g + ' '))) {
      return KB[0].a;
    }
    // Terima kasih
    const thanksWords = ['terima kasih','makasih','thanks','thank you','thx','tq'];
    if (thanksWords.some(t => low.includes(t))) return KB[1].a;
    // Identitas bot
    if (['siapa kamu','kamu siapa','apa kamu','siapa nutribot','tentang kamu'].some(t => low.includes(t))) return KB[2].a;

    // 2. Score each KB entry
    const scored = KB.map(entry => {
      let score = 0;
      entry.q.forEach(keyword => {
        if (low.includes(keyword)) {
          // Longer keyword match = higher weight
          score += keyword.split(' ').length * 2;
          // Exact match bonus
          if (low === keyword) score += 5;
          // Start match bonus
          if (low.startsWith(keyword)) score += 2;
        }
      });
      return { entry, score };
    });

    // Sort by score descending
    scored.sort((a, b) => b.score - a.score);
    const best = scored[0];

    // 3. Threshold: if best score >= 2, return that answer
    if (best.score >= 2) {
      return best.entry.a;
    }

    // 4. Fuzzy fallback: cek kata-kata individual
    const words = low.split(/\s+/);
    const singleScored = KB.map(entry => {
      let score = 0;
      words.forEach(word => {
        if (word.length > 3) { // ignore short words
          entry.q.forEach(keyword => {
            if (keyword.includes(word) || word.includes(keyword.split(' ')[0])) {
              score += 1;
            }
          });
        }
      });
      return { entry, score };
    });
    singleScored.sort((a, b) => b.score - a.score);

    if (singleScored[0].score >= 2) {
      return singleScored[0].entry.a;
    }

    // 5. Tidak relevan sama sekali → fallback sopan
    return '😊 Maaf, aku kurang memahami pertanyaan itu. Aku hanya bisa membantu seputar <strong>gizi, nutrisi, pola makan, dan kesehatan mahasiswa</strong>. Coba tanyakan hal seperti:\n• "Makanan apa yang bikin fokus belajar?"\n• "Menu sarapan murah dan bergizi"\n• "Tips makan hemat anak kos"\n• "Kenapa sering ngantuk saat belajar?"';
  }

  // ===== UI =====
  function createChatbot() {
    const html = `
<div id="nv-chatbot">
  <button id="nv-chat-toggle" onclick="nvToggleChat()" aria-label="Buka chatbot">
    <span id="nv-chat-icon">💬</span>
  </button>
  <div id="nv-chat-window">
    <div id="nv-chat-header">
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;">🥗</div>
        <div>
          <div style="font-weight:700;font-size:0.9rem;">NutriBot</div>
          <div style="font-size:0.72rem;opacity:0.8;">Asisten Gizi NutriVision</div>
        </div>
      </div>
      <button onclick="nvToggleChat()" style="background:none;border:none;color:white;font-size:1.2rem;cursor:pointer;padding:4px;line-height:1;">✕</button>
    </div>
    <div id="nv-chat-info">
      <div style="font-size:0.8rem;color:#3d5247;background:#d8f3dc;border-radius:12px;padding:10px 14px;margin-bottom:8px;line-height:1.5;">
        <strong>👋 Hei! Aku NutriBot.</strong><br>
        Tanya aku tentang:<br>
        • Tips nutrisi & gizi harian<br>
        • Menu makan hemat budget<br>
        • Cara meningkatkan fokus belajar<br>
        • Pentingnya sarapan & hidrasi
      </div>
    </div>
    <div id="nv-chat-messages"></div>
    <div id="nv-chat-suggestions">
      <button onclick="nvSendSuggestion('Tips fokus belajar 🧠')">Fokus belajar 🧠</button>
      <button onclick="nvSendSuggestion('Menu sarapan murah')">Sarapan murah 🌅</button>
      <button onclick="nvSendSuggestion('Kenapa sering ngantuk?')">Sering ngantuk ⚡</button>
      <button onclick="nvSendSuggestion('Budget makan hemat anak kos')">Hemat budget 💰</button>
    </div>
    <div id="nv-chat-input-row">
      <input id="nv-chat-input" type="text" placeholder="Ketik pertanyaan gizimu..." onkeydown="if(event.key==='Enter')nvSendMsg()" maxlength="300"/>
      <button onclick="nvSendMsg()" id="nv-chat-send">➤</button>
    </div>
  </div>
</div>
<style>
#nv-chatbot{position:fixed;bottom:24px;right:24px;z-index:9999;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;}
#nv-chat-toggle{width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#1a3d2b,#40916c);border:none;cursor:pointer;box-shadow:0 8px 24px rgba(26,61,43,0.35);display:flex;align-items:center;justify-content:center;font-size:1.5rem;transition:all 0.3s cubic-bezier(0.4,0,0.2,1);position:relative;}
#nv-chat-toggle:hover{transform:scale(1.08);box-shadow:0 12px 32px rgba(26,61,43,0.45);}
#nv-chat-toggle::after{content:'Tanya NutriBot!';position:absolute;right:68px;top:50%;transform:translateY(-50%);background:#1a3d2b;color:#fff;font-size:0.75rem;font-weight:600;white-space:nowrap;padding:6px 12px;border-radius:20px;opacity:0;transition:opacity 0.2s;pointer-events:none;}
#nv-chat-toggle:hover::after{opacity:1;}
#nv-chat-window{display:none;flex-direction:column;position:absolute;bottom:72px;right:0;width:340px;max-height:520px;background:#fff;border-radius:20px;box-shadow:0 20px 60px rgba(26,61,43,0.2);border:1px solid rgba(64,145,108,0.15);overflow:hidden;}
#nv-chat-window.open{display:flex;animation:nvSlideUp 0.25s cubic-bezier(0.4,0,0.2,1);}
@keyframes nvSlideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
#nv-chat-header{background:linear-gradient(135deg,#1a3d2b,#2d6a4f);color:#fff;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;}
#nv-chat-info{padding:12px 12px 4px;flex-shrink:0;}
#nv-chat-messages{flex:1;overflow-y:auto;padding:4px 12px 8px;display:flex;flex-direction:column;gap:8px;scroll-behavior:smooth;}
#nv-chat-messages::-webkit-scrollbar{width:4px;}
#nv-chat-messages::-webkit-scrollbar-thumb{background:#b7e4c7;border-radius:4px;}
.nv-msg{max-width:85%;padding:9px 13px;border-radius:14px;font-size:0.84rem;line-height:1.55;word-wrap:break-word;}
.nv-msg-user{background:#1a3d2b;color:#fff;border-radius:14px 14px 4px 14px;align-self:flex-end;}
.nv-msg-bot{background:#f0faf4;color:#1c2b22;border-radius:14px 14px 14px 4px;align-self:flex-start;border:1px solid #d8f3dc;}
.nv-msg-typing{background:#f0faf4;border:1px solid #d8f3dc;align-self:flex-start;border-radius:14px 14px 14px 4px;padding:10px 16px;}
.nv-dot-flashing{display:flex;gap:4px;}
.nv-dot-flashing span{width:7px;height:7px;border-radius:50%;background:#40916c;animation:nvDot 1.2s infinite ease-in-out;}
.nv-dot-flashing span:nth-child(2){animation-delay:0.2s;}
.nv-dot-flashing span:nth-child(3){animation-delay:0.4s;}
@keyframes nvDot{0%,80%,100%{transform:scale(0.6);opacity:0.4}40%{transform:scale(1);opacity:1}}
#nv-chat-suggestions{padding:6px 12px;display:flex;gap:6px;flex-wrap:wrap;border-top:1px solid #f0f5f2;flex-shrink:0;}
#nv-chat-suggestions button{background:#d8f3dc;color:#1a3d2b;border:none;border-radius:20px;font-size:0.72rem;font-weight:600;padding:5px 10px;cursor:pointer;transition:background 0.2s;font-family:inherit;}
#nv-chat-suggestions button:hover{background:#b7e4c7;}
#nv-chat-input-row{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #f0f5f2;flex-shrink:0;}
#nv-chat-input{flex:1;border:1.5px solid #d8f3dc;border-radius:20px;padding:8px 14px;font-family:inherit;font-size:0.84rem;outline:none;color:#1c2b22;background:#fafffe;transition:border-color 0.2s;}
#nv-chat-input:focus{border-color:#40916c;}
#nv-chat-send{width:38px;height:38px;border-radius:50%;background:#1a3d2b;color:#fff;border:none;cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center;transition:background 0.2s;flex-shrink:0;}
#nv-chat-send:hover{background:#2d6a4f;}
@media(max-width:480px){#nv-chat-window{width:calc(100vw - 32px);right:-4px;}#nv-chatbot{bottom:16px;right:16px;}}
</style>`;
    document.body.insertAdjacentHTML('beforeend', html);
    addBotMsg('Halo! 👋 Aku <strong>NutriBot</strong>, asisten gizi NutriVision. Ada yang ingin kamu tanyakan tentang nutrisi, menu makan, atau tips fokus belajar?');
  }

  function nvToggleChat() {
    const win = document.getElementById('nv-chat-window');
    win.classList.toggle('open');
    document.getElementById('nv-chat-icon').textContent = win.classList.contains('open') ? '✕' : '💬';
    if (win.classList.contains('open')) setTimeout(() => document.getElementById('nv-chat-input').focus(), 100);
  }

  function addBotMsg(text) {
    const msgs = document.getElementById('nv-chat-messages');
    const div = document.createElement('div');
    div.className = 'nv-msg nv-msg-bot';
    div.innerHTML = text.replace(/\n/g, '<br>');
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function addUserMsg(text) {
    const msgs = document.getElementById('nv-chat-messages');
    const div = document.createElement('div');
    div.className = 'nv-msg nv-msg-user';
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function nvSendMsg() {
    const inp = document.getElementById('nv-chat-input');
    const msg = inp.value.trim();
    if (!msg) return;
    inp.value = '';
    addUserMsg(msg);
    document.getElementById('nv-chat-info').style.display = 'none';

    const msgs = document.getElementById('nv-chat-messages');
    const typing = document.createElement('div');
    typing.className = 'nv-msg nv-msg-typing';
    typing.id = 'nv-typing';
    typing.innerHTML = '<div class="nv-dot-flashing"><span></span><span></span><span></span></div>';
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;

    setTimeout(() => {
      const t = document.getElementById('nv-typing');
      if (t) t.remove();
      addBotMsg(getReply(msg));
    }, 600 + Math.random() * 400);
  }

  function nvSendSuggestion(text) {
    document.getElementById('nv-chat-input').value = text;
    nvSendMsg();
  }

  window.nvToggleChat = nvToggleChat;
  window.nvSendMsg = nvSendMsg;
  window.nvSendSuggestion = nvSendSuggestion;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createChatbot);
  } else {
    createChatbot();
  }
})();

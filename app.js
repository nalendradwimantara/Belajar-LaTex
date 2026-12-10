const lessons = [
  {category:"Pengenalan KaTeX",icon:"⌘",items:[
    ["Apa itu KaTeX?","KaTeX adalah pustaka JavaScript untuk merender notasi matematika di halaman web. KaTeX bukan compiler dokumen LaTeX lengkap.","KaTeX merender ekspresi matematika langsung di browser. Pada proyek ini, semua contoh dijalankan melalui mesin KaTeX."],
    ["Inline math","Gunakan satu tanda dolar di awal dan akhir rumus untuk menulis matematika di dalam kalimat, misalnya $a^2+b^2=c^2$.","Teks dengan rumus $a^2+b^2=c^2$ dapat berada dalam satu baris."],
    ["Display math","Gunakan dua tanda dolar di awal dan akhir rumus untuk menampilkan rumus pada baris tersendiri: $...$.","Contoh: $\\frac{a+b}{c+d}$ akan ditampilkan terpisah dan berada di tengah."],
    ["Perintah dan argumen","Sebagian besar perintah dimulai dengan backslash. Argumen diletakkan di dalam kurung kurawal.","Perintah \\frac memiliki dua argumen: pembilang dan penyebut."],
    ["Kelompok kurung kurawal","Kurung kurawal mengelompokkan bagian yang menjadi satu argumen.","Gunakan x^{10} untuk pangkat sepuluh, bukan x^10 jika pangkatnya lebih dari satu karakter."],
    ["Spasi dalam rumus","Spasi biasa dalam mode matematika umumnya tidak mengatur jarak seperti teks. Gunakan perintah jarak matematika jika diperlukan.","Perintah jarak yang umum antara lain \\, untuk jarak tipis dan \\quad untuk jarak lebih lebar."]
  ]},
  {category:"Math — Notasi Matematika",icon:"∑",items:[
    ["Pangkat","Gunakan tanda ^ untuk menulis pangkat. Bungkus pangkat lebih dari satu karakter dengan kurung kurawal.","x^2 + y^{n+1}"],
    ["Indeks bawah","Gunakan _ untuk menulis indeks. Kelompokkan indeks majemuk dengan kurung kurawal.","a_1 + a_{ij}"],
    ["Pecahan","Perintah \\frac{pembilang}{penyebut} membuat pecahan bertingkat.","\\frac{a+b}{c+d}"],
    ["Akar kuadrat","Gunakan \\sqrt{...} untuk akar kuadrat.","\\sqrt{x^2+y^2}"],
    ["Akar pangkat n","Tambahkan indeks opsional di dalam kurung siku.","\\sqrt[3]{x^3+y^3}"],
    ["Pecahan bertingkat","Pecahan dapat ditempatkan di dalam pembilang atau penyebut pecahan lain.","\\frac{1}{1+\\frac{1}{x}}"],
    ["Titik-titik","Gunakan \\ldots, \\cdots, \\vdots, atau \\ddots sesuai arah dan konteks.","a_1, a_2, \\ldots, a_n"],
    ["Nilai mutlak","Gunakan \\lvert dan \\rvert atau pembatas otomatis.","\\lvert x-2\\rvert"],
    ["Fungsi trigonometri","Nama fungsi ditulis dengan perintah seperti \\sin, \\cos, dan \\tan.","\\sin^2 x + \\cos^2 x = 1"],
    ["Logaritma","Gunakan \\log, \\ln, atau \\lg. Basis dapat ditulis sebagai indeks.","\\log_2 8 = 3"],
    ["Limit","Gunakan \\lim dengan indeks untuk mendekati nilai tertentu.","\\lim_{x\\to 0}\\frac{\\sin x}{x}=1"],
    ["Turunan","Turunan biasa dapat ditulis menggunakan pecahan atau notasi prima.","f'(x), \\quad \\frac{dy}{dx}"],
    ["Turunan parsial","Gunakan \\partial untuk notasi turunan parsial.","\\frac{\\partial f}{\\partial x}"],
    ["Integral","Gunakan \\int dan tambahkan batas bawah serta batas atas sebagai indeks.","\\int_0^1 x^2\\,dx"],
    ["Integral ganda","Gunakan \\iint atau \\iiint untuk integral lipat.","\\iint_D f(x,y)\\,dA"],
    ["Integral kontur","Gunakan \\oint untuk integral pada lintasan tertutup.","\\oint_C F\\cdot dr"],
    ["Notasi sigma","Gunakan \\sum dengan indeks bawah dan batas atas.","\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}"],
    ["Notasi produk","Gunakan \\prod untuk perkalian berulang.","\\prod_{i=1}^{n} a_i"],
    ["Kombinasi","Gunakan \\binom{n}{r} untuk notasi kombinasi.","\\binom{n}{r}=\\frac{n!}{r!(n-r)!}"],
    ["Faktorial","Gunakan tanda seru setelah bilangan atau variabel.","n! = n(n-1)\\cdots 1"],
    ["Fungsi potongan","Gunakan lingkungan cases untuk fungsi dengan beberapa kondisi.","f(x)=\\begin{cases}x^2,&x\\geq 0\\\\-x,&x<0\\end{cases}"],
    ["Persamaan beberapa baris","Gunakan aligned untuk menyelaraskan beberapa baris persamaan pada tanda tertentu.","\\begin{aligned}a+b&=c\\\\x+y&=z\\end{aligned}"],
    ["Persamaan terkumpul","Gunakan gathered untuk mengelompokkan beberapa baris di tengah.","\\begin{gathered}a+b=c\\\\x+y=z\\end{gathered}"]
  ]},
  {category:"Text — Pemformatan Teks",icon:"T",items:[
    ["Teks di dalam rumus","Gunakan \\text{...} untuk menyisipkan teks biasa di mode matematika.","\\text{Jika } x>0,\\text{ maka } x^2>0."],
    ["Teks tebal","Gunakan \\mathbf untuk huruf matematika tebal. Untuk teks biasa di rumus, gunakan \\text{...} dengan format yang didukung KaTeX.","\\mathbf{A}x=\\mathbf{b}"],
    ["Huruf kaligrafi","Gunakan \\mathcal untuk huruf kapital bergaya kaligrafi.","\\mathcal{L},\\quad \\mathcal{F}"],
    ["Huruf blackboard bold","Gunakan \\mathbb untuk simbol himpunan bilangan.","\\mathbb{R},\\quad \\mathbb{N},\\quad \\mathbb{Z}"],
    ["Huruf fraktur","Gunakan \\mathfrak untuk bentuk huruf fraktur.","\\mathfrak{g},\\quad \\mathfrak{h}"],
    ["Roman dan operator","Gunakan \\mathrm untuk huruf tegak di dalam rumus.","\\mathrm{d}x,\\quad \\mathrm{Re}(z)"],
    ["Warna teks","KaTeX mendukung \\textcolor dengan nama warna atau nilai warna yang valid.","\\textcolor{blue}{Teks biru}"],
    ["Ukuran dalam rumus","Gunakan perintah ukuran seperti \\displaystyle untuk mengubah tampilan ekspresi matematika.","\\displaystyle \\sum_{i=1}^{n} i"]
  ]},
  {category:"Symbols — Simbol",icon:"Ω",items:[
    ["Huruf Yunani kecil","Contoh huruf Yunani kecil yang sering digunakan.","\\alpha,\\ \\beta,\\ \\gamma,\\ \\delta,\\ \\theta,\\ \\lambda,\\ \\mu,\\ \\pi"],
    ["Huruf Yunani kapital","Beberapa huruf Yunani kapital memiliki perintah khusus.","\\Gamma,\\ \\Delta,\\ \\Theta,\\ \\Lambda,\\ \\Pi,\\ \\Sigma,\\ \\Omega"],
    ["Operator aritmetika","Simbol operasi dasar dan operasi tambahan.","\\pm,\\ \\mp,\\ \\times,\\ \\div,\\ \\cdot"],
    ["Relasi dan perbandingan","Simbol kesamaan, ketidaksamaan, dan pendekatan.","\\neq,\\ \\leq,\\ \\geq,\\ \\approx,\\ \\equiv"],
    ["Simbol himpunan","Simbol keanggotaan dan hubungan antarhimpunan.","\\in,\\ \\notin,\\ \\subset,\\ \\subseteq,\\ \\cup,\\ \\cap"],
    ["Logika matematika","Simbol negasi, konjungsi, disjungsi, dan implikasi.","\\neg,\\ \\land,\\ \\lor,\\ \\Rightarrow,\\ \\Leftrightarrow"],
    ["Panah","Berbagai arah panah untuk relasi dan pemetaan.","\\to,\\ \\leftarrow,\\ \\Rightarrow,\\ \\leftrightarrow"],
    ["Simbol kalkulus","Simbol khusus dalam kalkulus dan analisis.","\\infty,\\ \\partial,\\ \\nabla,\\ \\emptyset"],
    ["Simbol geometri","Simbol sudut, tegak lurus, dan sejajar.","\\angle ABC,\\quad l\\perp m,\\quad a\\parallel b"],
    ["Simbol lainnya","Beberapa simbol umum untuk notasi matematika.","\\forall,\\ \\exists,\\ \\therefore,\\ \\because"]
  ]},
  {category:"Brackets — Kurung",icon:"⟨⟩",items:[
    ["Kurung biasa","Gunakan tanda kurung langsung untuk mengelompokkan ekspresi.","(a+b)(c+d)"],
    ["Kurung siku","Kurung siku dapat ditulis langsung dalam mode matematika.","[x^2+1]"],
    ["Kurung kurawal","Kurung kurawal literal perlu diawali backslash.","\\{x\\in\\mathbb{R}\\mid x>0\\}"],
    ["Ukuran otomatis","Gunakan \\left dan \\right agar ukuran pembatas mengikuti isi.","\\left(\\frac{a}{b}\\right)"],
    ["Nilai mutlak otomatis","Gunakan pembatas kiri dan kanan untuk ekspresi tinggi.","\\left|\\frac{x+1}{x-1}\\right|"],
    ["Floor dan ceiling","Gunakan \\lfloor, \\rfloor, \\lceil, dan \\rceil.","\\lfloor x\\rfloor,\\quad \\lceil x\\rceil"],
    ["Pembatas satu sisi","Gunakan titik untuk menyembunyikan salah satu pembatas.","\\left.\\frac{df}{dx}\\right|_{x=0}"]
  ]},
  {category:"Matrices — Matriks dan Vektor",icon:"▦",items:[
    ["Matriks dasar","Gunakan lingkungan matrix dengan pemisah kolom & dan baris \\\\.","\\begin{matrix}a&b\\\\c&d\\end{matrix}"],
    ["Matriks tanda kurung","Gunakan pmatrix untuk matriks dengan tanda kurung biasa.","\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}"],
    ["Matriks kurung siku","Gunakan bmatrix untuk matriks dengan kurung siku.","\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}"],
    ["Determinan","Gunakan vmatrix untuk notasi determinan.","\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}"],
    ["Matriks norma","Gunakan Vmatrix untuk pembatas norma ganda.","\\begin{Vmatrix}x\\\\y\\end{Vmatrix}"],
    ["Matriks kecil","Gunakan smallmatrix untuk matriks ringkas di dalam rumus.","\\left(\\begin{smallmatrix}a&b\\\\c&d\\end{smallmatrix}\\right)"],
    ["Vektor kolom","Vektor dapat ditulis sebagai matriks satu kolom.","\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}"],
    ["Vektor baris","Vektor baris menggunakan satu baris dan beberapa kolom.","\\begin{pmatrix}x_1&x_2&x_3\\end{pmatrix}"]
  ]},
  {category:"Tables — Tabel Matematika",icon:"▤",items:[
    ["Array dasar","Lingkungan array membuat susunan baris dan kolom di mode matematika. Deklarasi kolom memakai l, c, atau r.","\\begin{array}{c|c}a&b\\\\\\hline c&d\\end{array}"],
    ["Perataan kolom","Gunakan l untuk rata kiri, c untuk tengah, dan r untuk kanan.","\\begin{array}{lcr}a&b&c\\\\1&2&3\\end{array}"],
    ["Pemisah kolom","Tanda & memisahkan isi kolom.","\\begin{array}{ccc}x&y&z\\end{array}"],
    ["Pemisah baris","Gunakan \\\\ untuk memulai baris baru.","\\begin{array}{c}a\\\\b\\\\c\\end{array}"],
    ["Garis horizontal","Gunakan \\hline untuk menambahkan garis horizontal pada array.","\\begin{array}{c|c}\\hline a&b\\\\\\hline c&d\\\\\\hline\\end{array}"],
    ["Menggabungkan kolom","Gunakan \\multicolumn untuk mengatur satu sel melintasi beberapa kolom.","\\begin{array}{ccc}\\multicolumn{2}{c}{Gabungan}&C\\\\A&B&C\\end{array}"],
    ["Tabel nilai fungsi","Array dapat digunakan untuk menyajikan pasangan nilai matematika.","\\begin{array}{c|c}x&f(x)\\\\\\hline 1&1\\\\2&4\\\\3&9\\end{array}"],
    ["Catatan array dan tabular","Array merupakan lingkungan matematika yang didukung KaTeX. tabular adalah lingkungan tabel dokumen LaTeX dan bukan pengganti array di KaTeX.","Gunakan array untuk tabel matematika pada editor ini."]
  ]},
  {category:"Environments — Lingkungan",icon:"{}" ,items:[
    ["aligned","Menyusun beberapa baris rumus dan menyelaraskannya pada tanda &.","\\begin{aligned}x+y&=5\\\\2x-y&=1\\end{aligned}"],
    ["gathered","Mengelompokkan beberapa baris rumus dengan perataan tengah.","\\begin{gathered}a+b=c\\\\x+y=z\\end{gathered}"],
    ["cases","Menampilkan fungsi atau kondisi bercabang dengan kurung kurawal kiri.","f(x)=\\begin{cases}x,&x>0\\\\0,&x=0\\end{cases}"],
    ["matrix","Membuat matriks tanpa pembatas luar.","\\begin{matrix}1&2\\\\3&4\\end{matrix}"],
    ["array","Membuat susunan kolom dengan aturan perataan.","\\begin{array}{cc}a&b\\\\c&d\\end{array}"],
    ["split","Gunakan split dalam konteks persamaan bertingkat yang didukung KaTeX.","\\begin{split}a+b&=c\\\\x+y&=z\\end{split}"]
  ]},
  {category:"Advanced Math — Lanjutan",icon:"∫",items:[
    ["Notasi probabilitas","Gunakan P untuk peluang dan notasi kejadian.","P(A),\\quad P(A\\mid B)"],
    ["Nilai harapan","Gunakan operator E untuk nilai harapan.","\\mathbb{E}[X]"],
    ["Varians","Varians dapat ditulis menggunakan operator Var.","\\operatorname{Var}(X)=\\mathbb{E}[X^2]-\\mathbb{E}[X]^2"],
    ["Rata-rata","Notasi rata-rata sampel sering menggunakan x dengan garis atas.","\\bar{x}=\\frac{1}{n}\\sum_{i=1}^{n}x_i"],
    ["Matriks kovarians","Matriks kovarians dapat disusun menggunakan pmatrix.","\\Sigma=\\begin{pmatrix}\\sigma_{11}&\\sigma_{12}\\\\\\sigma_{21}&\\sigma_{22}\\end{pmatrix}"],
    ["Notasi himpunan","Gabungkan simbol himpunan, kondisi, dan pembatas.","A=\\{x\\in\\mathbb{R}\\mid x^2<4\\}"],
    ["Notasi barisan","Gunakan indeks dan limit untuk menyatakan barisan.","a_n=\\frac{1}{n},\\quad \\lim_{n\\to\\infty}a_n=0"],
    ["Deret tak hingga","Gunakan sigma dan limit untuk notasi deret.","\\sum_{n=1}^{\\infty}\\frac{1}{n^2}"],
    ["Persamaan diferensial","Notasi turunan dapat digunakan untuk menulis persamaan diferensial.","\\frac{dy}{dx}+2y=0"],
    ["Operator matematika","Gunakan \\operatorname untuk membuat nama operator tegak.","\\operatorname{rank}(A),\\quad \\operatorname{tr}(A)"]
  ]},
  {category:"Examples — Contoh Penerapan",icon:"✦",items:[
    ["Rumus kuadrat","Contoh rumus untuk mencari akar persamaan kuadrat.","x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}"],
    ["Teorema Pythagoras","Hubungan sisi-sisi pada segitiga siku-siku.","a^2+b^2=c^2"],
    ["Luas lingkaran","Rumus luas lingkaran dengan jari-jari r.","L=\\pi r^2"],
    ["Rata-rata aritmetika","Jumlah seluruh data dibagi banyaknya data.","\\bar{x}=\\frac{x_1+x_2+\\cdots+x_n}{n}"],
    ["Peluang sederhana","Peluang kejadian A merupakan perbandingan hasil yang diinginkan dan seluruh hasil yang mungkin pada kondisi setara.","P(A)=\\frac{n(A)}{n(S)}"],
    ["Turunan fungsi kuadrat","Turunan fungsi kuadrat sederhana.","f(x)=x^2+3x,\\quad f'(x)=2x+3"],
    ["Integral polinomial","Contoh integral tak tentu.","\\int (3x^2+2x)\\,dx=x^3+x^2+C"],
    ["Sistem persamaan linear","Dua persamaan dapat disusun menggunakan aligned.","\\begin{aligned}2x+y&=7\\\\x-y&=2\\end{aligned}"],
    ["Determinan matriks 2x2","Rumus determinan matriks berordo dua.","\\det(A)=ad-bc"],
    ["Identitas trigonometri","Identitas dasar trigonometri.","\\sin^2\\theta+\\cos^2\\theta=1"]
  ]}
];

const input = document.getElementById("latex-input");
input.value = "$\n\\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\n$";
const preview = document.getElementById("preview");
const errorBox = document.getElementById("render-error");
const count = document.getElementById("editor-count");
const status = document.getElementById("render-status");
const moduleList = document.getElementById("module-list");
const detail = document.getElementById("lesson-detail");
const search = document.getElementById("search-input");
const summary = document.getElementById("search-summary");
let activeLesson = null;
let renderTimer = null;

function renderPreview() {
  const source = input.value;
  count.textContent = source.length + " karakter";
  errorBox.hidden = true;
  preview.innerHTML = "";
  try {
    if (!source.trim()) {
      preview.innerHTML = '<div class="placeholder">Tulis sintaks KaTeX untuk melihat hasilnya.</div>';
    } else if (source.includes("$")) {
      preview.textContent = source;
      renderMathInElement(preview, {
        delimiters: [
          {left: "$$", right: "$$", display: true},
          {left: "$", right: "$", display: false}
        ],
        throwOnError: true,
        strict: "warn",
        trust: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      });
    } else {
      katex.render(source, preview, {throwOnError:true, strict:"warn", trust:false, displayMode:true});
    }
    status.innerHTML = '<span class="status-dot"></span> Siap dirender';
  } catch (error) {
    preview.innerHTML = '<div class="placeholder">Periksa kembali sintaks pada editor.</div>';
    errorBox.hidden = false;
    errorBox.textContent = "Sintaks belum dapat dirender: " + error.message;
    status.innerHTML = '<span class="status-dot" style="background:#c34252"></span> Perlu diperiksa';
  }
}
function scheduleRender() {
  clearTimeout(renderTimer);
  renderTimer = setTimeout(renderPreview, 120);
}
input.addEventListener("input", scheduleRender);
input.addEventListener("keydown", function(event) {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = input.selectionStart;
    const end = input.selectionEnd;
    input.setRangeText("  ", start, end, "end");
    scheduleRender();
  }
});
document.getElementById("reset-button").addEventListener("click", function() {
  input.value = "$$\n\\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\n$$";
  scheduleRender();
});
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function(char) {
    return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char];
  });
}
function allLessons() {
  return lessons.flatMap(function(group) {
    return group.items.map(function(item, index) {
      return {category:group.category, categoryIcon:group.icon, title:item[0], description:item[1], sample:item[2], key:group.category+"::"+index};
    });
  });
}
function renderCategories(query) {
  const q = query.trim().toLocaleLowerCase("id");
  const matches = [];
  moduleList.innerHTML = "";
  lessons.forEach(function(group, groupIndex) {
    const items = group.items.map(function(item, index) {
      return {title:item[0], description:item[1], sample:item[2], index:index, key:group.category+"::"+index};
    }).filter(function(item) {
      return !q || (group.category+" "+item.title+" "+item.description+" "+item.sample).toLocaleLowerCase("id").includes(q);
    });
    if (!items.length) return;
    matches.push.apply(matches, items);
    const section = document.createElement("details");
    section.className = "category";
    section.open = Boolean(q) || groupIndex === 0;
    const summaryEl = document.createElement("summary");
    summaryEl.innerHTML = '<span class="category-icon">'+escapeHTML(group.icon)+'</span><span>'+escapeHTML(group.category)+'</span><span class="category-count">'+items.length+' materi</span>';
    const links = document.createElement("div");
    links.className = "lesson-links";
    items.forEach(function(item) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "lesson-link";
      button.textContent = item.title;
      button.addEventListener("click", function() {
        showLesson({title:item.title, description:item.description, sample:item.sample, key:item.key}, group.category);
      });
      links.appendChild(button);
    });
    section.appendChild(summaryEl);
    section.appendChild(links);
    moduleList.appendChild(section);
  });
  summary.textContent = q ? matches.length+" materi ditemukan." : "Tersedia "+allLessons().length+" materi dalam "+lessons.length+" kategori.";
  if (!matches.length) moduleList.innerHTML = '<div class="no-results">Materi tidak ditemukan. Coba kata kunci lain, misalnya “pecahan”, “matrix”, atau “integral”.</div>';
  moduleList.hidden = false;
  detail.hidden = true;
  detail.classList.remove("active");
}
function showLesson(item, category) {
  activeLesson = item.key;
  const sampleText = item.sample.includes("$") ? item.sample : "$$\n" + item.sample + "\n$$";
  const previewNode = document.createElement("div");
  previewNode.className = "example-render";
  previewNode.textContent = sampleText;
  try {
    renderMathInElement(previewNode, {
      delimiters: [
        {left: "$$", right: "$$", display: true},
        {left: "$", right: "$", display: false}
      ],
      throwOnError: true, strict: "warn", trust: false,
      ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
    });
  } catch (error) {
    previewNode.innerHTML = '<span class="placeholder">Contoh belum dapat dirender: '+escapeHTML(error.message)+'</span>';
  }
  detail.innerHTML =
    '<div class="detail-toolbar"><button class="back-button" type="button">← Semua materi</button><span class="lesson-kicker">'+escapeHTML(category)+'</span></div>'+
    '<h3 class="detail-title">'+escapeHTML(item.title)+'</h3>'+
    '<p class="lesson-description">'+escapeHTML(item.description)+'</p>'+
    '<section class="lesson-section"><h4>Contoh sintaks KaTeX</h4><div class="code-sample"><button class="copy-button" type="button">Salin</button><code>'+escapeHTML(sampleText)+'</code></div></section>'+
    '<section class="lesson-section"><h4>Hasil render</h4></section>'+
    '<div class="lesson-note">Gunakan <b>$...$</b> untuk rumus di dalam kalimat dan <b>$$...$$</b> untuk rumus pada baris tersendiri. Contoh ini dirender menggunakan KaTeX. KaTeX bukan compiler dokumen LaTeX lengkap.</div>'+
    '<button class="button button-primary try-button" type="button">Coba di Editor →</button>';
  detail.querySelector(".lesson-section:nth-of-type(2)").appendChild(previewNode);
  moduleList.hidden = true;
  detail.hidden = false;
  detail.classList.add("active");
  detail.scrollTop = 0;
  detail.querySelector(".back-button").addEventListener("click", function() {
    activeLesson = null;
    renderCategories(search.value);
  });
  detail.querySelector(".copy-button").addEventListener("click", async function() {
    try { await navigator.clipboard.writeText(sampleText); this.textContent = "Tersalin"; }
    catch(error) { this.textContent = "Salin manual"; }
  });
  detail.querySelector(".try-button").addEventListener("click", function() {
    input.value = sampleText;
    scheduleRender();
    input.focus();
  });
}
search.addEventListener("input", function() { activeLesson = null; renderCategories(search.value); });
search.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    const first = allLessons().find(function(item) {
      const q = search.value.toLocaleLowerCase("id");
      return (item.category+" "+item.title+" "+item.description+" "+item.sample).toLocaleLowerCase("id").includes(q);
    });
    if (first) showLesson(first, first.category);
  }
});
document.addEventListener("keydown", function(event) {
  if (event.key === "/" && document.activeElement !== input && document.activeElement !== search) {
    event.preventDefault();
    search.focus();
  }
});
renderCategories("");
renderPreview();